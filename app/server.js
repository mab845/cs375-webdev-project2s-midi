//let axios = require("axios");
let express = require("express");
let { Pool } = require("pg");
let env = require("../env.json");
let uuid = require("uuid");
let app = express();
let port = process.env.PORT || 4000;
let hostname = "localhost";

let path = require ("path");


let pool = new Pool(env);
pool.connect().then(() => {
  console.log("Connected to database");
});

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

//create new song in SQL table
app.post("/song", async (req, res, next) =>{
  let id;
  //let id = uuid.v7().toString().replaceAll("-", "");
  //let user_id = null; //add code for detecting user later

  let idExists = true;

  //check if the generated ID exists in the database
  try{
    while(idExists){
      //uuid can be whatever version, v7 just seems most recent
      id = uuid.v7().toString().replaceAll("-", "");

      await pool.query(
        `SELECT * FROM songs 
        WHERE song_id = $1;`,
        [id]
      )
      .then((result) => {
        // row was successfully inserted into table
        //console.log("Inserted:" + result.rows);
        //console.log("id: ", id, "\nrows: ", result.rows, " | rowCount: ", result.rowCount);
        if(result.rowCount === 0){
          //console.log("ID free!");
          idExists = false;
        }
      })
      .catch((error) => {
        // something went wrong when inserting the row
        console.log(error);
        return res.status(500).json({error: error});
      });

      if(!idExists){
        break;
      }
    }
  } catch (error){
    next(error);
    return res.status(500).json({error: error});
  }

  let newSongNotes = JSON.stringify({});

  if(req.query.songid !== undefined && req.query.songid !== null){
    let sourceSongID = req.query.songid;

    console.log(sourceSongID);

    await pool.query(
        `SELECT notes FROM published_songs
        WHERE song_id = $1;`,
        [sourceSongID]
      )
      .then((result) => {
        console.log(result.rows[0].notes);
        newSongNotes = JSON.stringify(result.rows[0].notes)
      })
      .catch((error) => {
        // something went wrong when inserting the row
        console.log(error);
        return res.status(500).json({error: error});
      });
  }

  pool.query(
    `INSERT INTO songs(song_id, notes) 
    VALUES($1, $2)
    RETURNING *`,
    [id, newSongNotes]
  )
  .then((result) => {
    // row was successfully inserted into table
    //console.log("Inserted:" + result.rows);
    return res.json({redirURL: "/song/" + id});
  })
  .catch((error) => {
    // something went wrong when inserting the row
    console.log(error);
    return res.status(500).json({error: error});
  });

  //return res.redirect("/song/" + id);
});

//update notes for songid entry in DB
app.put("/song/:songid", (req, res)=>{
  let songId = req.params.songid;
  let clientNotes = JSON.stringify(req.body);
  
  pool.query(
    `UPDATE songs
    SET notes = $1
    WHERE song_id = $2;`,
    [clientNotes, songId]
  )
  .then((result) => {
    // row was successfully inserted into table
    //console.log("Successfully got result from query:\n" + result.rows);
    return res.json({});
  })
  .catch((error) => {
    // something went wrong when inserting the row
    console.log(error);
    return res.status(500).json({error: error});
  });
});

//route to song.html from custom route
app.get("/song/:songid", (req, res) =>{
  return res.sendFile("song.html", {root: path.join(__dirname, 'public')});
});

//load notes for song at songid
app.get("/load/:songid", (req, res) =>{
  let songId = req.params.songid;

  pool.query(
    `SELECT notes FROM songs
    WHERE song_id = $1;`,
    [songId]
  )
  .then((result) => {
    // row was successfully inserted into table
    //console.log("Successfully got result from query:\n" + result.rows);
    let notes = result.rows[0].notes;
    return res.json({notes: notes});
  })
  .catch((error) => {
    // something went wrong when inserting the row
    console.log(error);
    return res.status(500).json({error: error});
  });
});

//get all published songs in database for popup
app.get("/published-songs", (req, res) => {
  pool.query(
    `SELECT song_id, s_name, p_date FROM published_songs
     ORDER BY p_date DESC;`
  )
  .then((result) => {
    return res.json({songs: result.rows});
  })
  .catch((error) => {
    console.log(error);
    return res.status(500).json({error: error});
  });
});

//updates a song's status to published
app.put("/song/:songid/publish", async (req, res, next) => {
  //let songId = req.params.songid;
  let id;

  let idExists = true;

  //check if the generated ID exists in the database
  try{
    while(idExists){
      //uuid can be whatever version, v7 just seems most recent
      id = uuid.v7().toString().replaceAll("-", "");

      await pool.query(
        `SELECT * FROM published_songs 
        WHERE song_id = $1;`,
        [id]
      )
      .then((result) => {
        //console.log("id: ", id, "\nrows: ", result.rows, " | rowCount: ", result.rowCount);
        if(result.rowCount === 0){
          //console.log("ID free!");
          idExists = false;
        }
      })
      .catch((error) => {
        // something went wrong
        console.log(error);
        return res.status(500).json({error: error});
      });

      if(!idExists){
        break;
      }
    }
  } catch (error){
    next(error);
    return res.status(500).json({error: error});
  }

  let notes = JSON.stringify(req.body.notes);
  let name = req.body.name;

  let time = new Date(Date.now()).toISOString().replace('T',' ').replace('Z','');
  console.log(time);

  pool.query(
    `INSERT INTO published_songs(song_id, notes, s_name, p_date) 
    VALUES($1, $2, $3, $4)
    RETURNING *`,
    [id, notes, name, time]
  )
  .then((result) => {
    return res.json({});
  })
  .catch((error) => {
    console.log(error);
    return res.status(500).json({error: error});
  });
});

//path to view a published song
app.get("/share/:songid", (req, res) =>{
  return res.sendFile("publishedSong.html", {root: path.join(__dirname, 'public')});
});

//load notes of a published song
app.get("/share/load/:songid", (req, res) =>{
    let songId = req.params.songid;

  pool.query(
    `SELECT notes FROM published_songs
    WHERE song_id = $1;`,
    [songId]
  )
  .then((result) => {
    // row was successfully inserted into table
    //console.log("Successfully got result from query:\n" + result.rows);
    let notes = result.rows[0].notes;
    return res.json({notes: notes});
  })
  .catch((error) => {
    // something went wrong when inserting the row
    console.log(error);
    return res.status(500).json({error: error});
  });
});

//path for default song.html, redirect to song/[songid]?
//users aren't supposed to take this path
app.get("/song.html", (req, res) =>{
  //console.log("at page");
  res.send();
});

app.get("/", (req, res) =>{
  //console.log("at page");
  return res.sendFile("index.html", {root: path.join(__dirname, 'public')});
});

app.listen(port, () => {
  console.log(`Listening at: http://${hostname}:${port}`);
});

/* SONGS TABLE ARCHITECTURE

CREATE TABLE songs (
song_id CHAR(32) NOT NULL, - generated UUID, cannot be null
notes JSONB NOT NULL, - notes in song, cannot be null (but can be empty, where empty = {notes: []})
user_id INT, - user ID number, corresponds to userID in users table (not final, might change later)
p_status INT NOT NULL DEFAULT 0, - publish status, 0 = private (default), 1 = unlisted, 2 = public
s_name TEXT - song name, only set when publishing a song, maybe change to varchar for character limit?
);

CREATE TABLE songs (
song_id CHAR(32) NOT NULL,
notes JSONB NOT NULL,
user_id INT,
p_status INT NOT NULL DEFAULT 0,
s_name TEXT
);

*/

/* USER TABLE ARCHITECTURE

!!! not actually in DB yet!!!

CREATE TABLE users (
    userID SERIAL PRIMARY KEY, - userid, unique, allows for multiple people w/ same username/ability to change username
    username VARCHAR(32), //username, self-explanatory
    password VARCHAR(32), //pw, see authentication reading to see if this is right
    linked_songs CHAR(32)[] // idk how to store these yet - array of song IDs
);
*/

//send default song html + load song somehow
  //load /song html, send json of notes in requested song id?
  //clientside - use window.location.pathname?
  //sequence of events
  //1 - client requests new song/goes to songid page
  //2 - client loads that page
  //3 - loaded page has song making UI, calls LoadSong(); 
  //3.1-LoadSong() only called when visiting URL directly, when click create song on landing page, don't need to load?
  //3.2-Popup occurs, stops user from editing song while loading notes
  //    --does this even matter?
  //4 - server receives song ID, searches song database for that ID
  //5 - server gives notes to client
  //6 - client loads the notes onto the current timeline
  //7 - done! (?)

/*
pool
  .query(
    `INSERT INTO songs(song_id, notes, user_id, p_status, s_name) 
    VALUES($1, $2, $3, $4, $5)
    RETURNING *`,
    [songID, notes, userID, 0, null],
  )
  .then((result) => {
    // row was successfully inserted into table
    console.log("Inserted:\n" + result.rows);
    res.json({});
  })
  .catch((error) => {
    // something went wrong when inserting the row
    console.log(error);
    res.status = 500;
    res.json({});
  });
*/