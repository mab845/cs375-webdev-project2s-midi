//let axios = require("axios");
let express = require("express");
let { Pool } = require("pg");
let env = require("../env.json");
let app = express();
//change this from localhost to something else later
let port = 3000;
let hostname = "localhost";

//app.use(express.json());
app.use(express.static("public"));

let pool = new Pool(env);
pool.connect().then(() => {
  console.log("Connected to database");
});

//use post to save current song to server-side?
//try using a json containing the transport?
app.post("/savesong", (req, res) =>{
  let body = req.body;
  console.log(body);
  return res.status(200).json({});
});



app.listen(port, hostname, () => {
  console.log(`Listening at: http://${hostname}:${port}`);
});
