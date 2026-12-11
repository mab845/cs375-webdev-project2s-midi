//https://tonejs.github.io/
//https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API

/* Useful Tone.js references
https://tonejs.github.io/docs/14.7.30/Timeline

https://medium.com/@ericroth/an-introduction-to-tone-js-f895e6ebd08
https://medium.com/@davidjdownie/an-overview-of-tone-js-framework-48802f5dddd4
https://medium.com/@lukepura/basics-of-making-music-with-tone-js-5b294a92b240

https://github.com/Tonejs/Tone.js/wiki/Events/ca626aa7f0b9ab82ae76a6e492696af4b90eb5b1
https://tonejs.github.io/
https://github.com/Tonejs/Tone.js/wiki/Performance
https://tonejs.github.io/docs/r11/Timeline
https://www.youtube.com/watch?v=ZLCbw-tilbQ
*/

//temp piano code
//probably remove/replace next week
//e.g. if seek timeline implemented, get current seek time and note pressed and make note there?

instruments = [
    {name: "Synth", instrumentID: "synthInstrument", color: "#858585"},
    {name: "DuoSynth", instrumentID: "duoInstrument", color: "#FF6363"},
    {name: "FMSynth", instrumentID: "fmInstrument", color: "#FF7D40"},
    {name: "MetalSynth", instrumentID: "metalInstrument", color: "#FFE940"},
    {name: "AMSynth", instrumentID: "amSynth", color: "#255709"},
    {name: "PluckSynth", instrumentID: "pluckInstrument", color: "#7094FF"},
    {name: "PolySynth", instrumentID: "polyInstrument", color: "#A770FF"},
    {name: "MembraneSynth", instrumentID: "membraneInstrument", color: "#FF70F1"}
]

//default instrument
let currentInstrumentName = "Synth";
let currentInstrument;
let currentColor = instruments[0].color;
let track = {};
changeInstrument(instruments[0]);

//time var
let totalTime = 10; //seconds

let playingNotes = new Set();

let cButton = document.getElementById("CNote");
let cSharpButton = document.getElementById("CSNote");
let dButton = document.getElementById("DNote");
let dSharpButton = document.getElementById("DSNote");
let eButton = document.getElementById("ENote");

let fButton = document.getElementById("FNote");
let fSharpButton = document.getElementById("FSNote");
let gButton = document.getElementById("GNote");
let gSharpButton = document.getElementById("GSNote");
let aButton = document.getElementById("ANote");
let aSharpButton = document.getElementById("ASNote");
let bButton = document.getElementById("BNote");

let c5Button = document.getElementById("C5Note");

//await Tone.start(); //add this to a play button before visitors can start making songs on the site
//otherwise you get really annoying console messages
//and potentially other bad stuff
//jut add that code block in the actual website and we should be good

cButton.addEventListener("click", () =>{
    Tone.start();
    currentInstrument.triggerAttackRelease("C4", "8n");
    keyClicked("C4");
});

cSharpButton.addEventListener("click", () =>{
    Tone.start();
    currentInstrument.triggerAttackRelease("C#4", "8n");
    keyClicked("C#4");
});

dButton.addEventListener("click", () =>{
    Tone.start();
    currentInstrument.triggerAttackRelease("D4", "8n");
    keyClicked("D4");
});

dSharpButton.addEventListener("click", () =>{
    Tone.start();
    currentInstrument.triggerAttackRelease("D#4", "8n");
    keyClicked("D#4");
});

eButton.addEventListener("click", () =>{
    Tone.start();
    currentInstrument.triggerAttackRelease("E4", "8n");
    keyClicked("E4");
});

fButton.addEventListener("click", () =>{
    Tone.start();
    currentInstrument.triggerAttackRelease("F4", "8n");
    keyClicked("F4");
});

fSharpButton.addEventListener("click", () =>{
    Tone.start();
    currentInstrument.triggerAttackRelease("F#4", "8n");
    keyClicked("F#4");
});

gButton.addEventListener("click", () =>{
    Tone.start();
    currentInstrument.triggerAttackRelease("G4", "8n");
    keyClicked("G4");
});

gSharpButton.addEventListener("click", () =>{
    Tone.start();
    currentInstrument.triggerAttackRelease("G#4", "8n");
    keyClicked("G#4");
});

aButton.addEventListener("click", () =>{
    Tone.start();
    currentInstrument.triggerAttackRelease("A4", "8n");
    keyClicked("A4");
});

aSharpButton.addEventListener("click", () =>{
    Tone.start();
    currentInstrument.triggerAttackRelease("A#4", "8n");
    keyClicked("A#4");
});

bButton.addEventListener("click", () =>{
    Tone.start();
    currentInstrument.triggerAttackRelease("B4", "8n");
    keyClicked("B4");
});

c5Button.addEventListener("click", () =>{
    Tone.start();
    currentInstrument.triggerAttackRelease("C5", "8n");
    keyClicked("C5");
});

//timeline code
let trackBoard = document.getElementById("trackBoard");
let timer = document.getElementById("timer");

let makeNoteButton = document.getElementById("submitNote");
let noteToneInput = document.getElementById("noteTone");
let noteLengthInput = document.getElementById("noteLength")
let noteTimeInput = document.getElementById("noteTime");

let playButton = document.getElementById("playButton");
let stopButton = document.getElementById("stopButton");
let loopButton = document.getElementById("loopButton");
let looping = false;

let noteHolder = document.getElementById("noteHolder");

let saveButton = document.getElementById("saveSong");

let selectedSeconds = new Set();

let noteMap = new Map(); //where notes are stored clientside to be sent to the server

// //variables for published songs
// let publishedSongsButton = document.getElementById("publishedSongs");
// let homePagePopup = document.getElementById("homePagePopup");
// let publishedSongsList = document.getElementById("publishedSongsList");
// let publishedMessage = document.getElementById("publishedMessage");
// let closeHomePageButton = document.getElementById("closeHomePage");

// //variables for publishing a song
// let publishSongButton = document.getElementById("publishSong");
// let publishSongPage = document.getElementById("publishSongPage");
// let closePublishButton = document.getElementById("closePublish");
// let songTitleInput = document.getElementById("songTitleInput");
// let publishMessage = document.getElementById("publishMessage");
// let confirmPublishButton = document.getElementById("confirmPublish");

function changeInstrument(instrument) {
    for (let instrument of instruments) { //for every instrument button, make all text black and background white
        document.getElementById(instrument.instrumentID).style.color = "black";
        document.getElementById(instrument.instrumentID).style.backgroundColor = "white";
    }

    //update selected buttons style to represent that its selected
    selectedInstrument = document.getElementById(instrument.instrumentID);
    selectedInstrument.style.backgroundColor = instrument.color;
    selectedInstrument.style.color = "black";

    if (instrument.instrumentID === "synthInstrument") {
        selectedInstrument.style.color = "white";
    }

    currentInstrumentName = instrument.name;
    currentColor = instrument.color;
    if (track[currentInstrumentName] === undefined) { //if instrument has not been initialized, add it to the instrument object
            if (currentInstrumentName === "PolySynth" || currentInstrumentName === "PluckSynth") {
                track[currentInstrumentName] = new Tone[currentInstrumentName]().toDestination();
            } else {
                track[currentInstrumentName] = new Tone.PolySynth(Tone[currentInstrumentName]).toDestination();
            }
    }
    currentInstrument = track[currentInstrumentName];
}

function createTimeButtons() {
    let timeButtons = document.getElementById("timeButtons");

    for (let i = 0; i < totalTime; i++) {
        let button = document.createElement("button");
        button.className = "timeButton";
        button.textContent = i + 1;
        button.addEventListener("click", () => selectTimeButton(button, i));
        timeButtons.appendChild(button);
    }
}

function selectTimeButton(button, second) {
    if (selectedSeconds.has(second)) {
        selectedSeconds.delete(second);
        button.style.backgroundColor = "white";
        button.style.color = "black";
    } else {
        selectedSeconds.add(second);
        button.style.backgroundColor = "#7e6ca7";
        button.style.color = "white";
    }
}

function makeNote(noteTone, startTime, endTime, notifyServer = true){
    let noteTime = endTime - startTime;
    let noteDiv = document.createElement("div");
    noteDiv.className = "note";
    noteDiv.style.left = startTime / totalTime * 100 + "%";
    noteDiv.style.width = noteTime / totalTime * 100 + "%";
    noteDiv.style.backgroundColor = currentColor;

    let noteInstrument = currentInstrument;

    let currentNote = Tone.Transport.schedule((time) => {
        noteInstrument.triggerAttackRelease(noteTone, noteTime, time);

        noteDiv.classList.add("playing");
        playingNotes.add(noteDiv);

        setTimeout(() => {
            noteDiv.classList.remove("playing");
            playingNotes.delete(noteDiv);
        }, noteTime * 1000);
    }, startTime);

    let currentNoteData = {tone: noteTone, noteLength: noteTime, time: startTime, instrument: currentInstrumentName};
    noteMap.set(currentNote, currentNoteData);
    //console.log(noteMap.get(currentNote));

    //remove note from track board
    noteDiv.addEventListener("click", () => {
        Tone.Transport.clear(currentNote);
        noteMap.delete(currentNote);
        noteDiv.remove();
        sendNotesToServer();
    });

    //add note to track board
    document.getElementById(noteTone).append(noteDiv);

    if(notifyServer){
        sendNotesToServer();
    }
}

function keyClicked(noteTone) {
    for (let second of selectedSeconds) {
        makeNote(noteTone, second, second + 1, false);
    }
    sendNotesToServer();
}

 
for (let instrumentButton of instruments) {
    document.getElementById(instrumentButton.instrumentID).addEventListener("click", () => changeInstrument(instrumentButton));
}
createTimeButtons();

playButton.addEventListener("click", async () => {
    await Tone.start();
    Tone.Transport.stop();
    Tone.Transport.start();
});

stopButton.addEventListener("click", async () => {
    Tone.Transport.stop();
    
    for (let note of playingNotes) {
        nore.clasList.remove("playing");
    }
    playingNotes.clear();
});

loopButton.addEventListener("click", () => {
    looping = !looping;
    Tone.Transport.loop = looping;
    Tone.Transport.loopStart = 0;
    Tone.Transport.loopEnd = totalTime;

    if (looping) {
        loopButton.style.backgroundColor = "#282828";
        loopButton.style.color = "white";
    } else {
        loopButton.style.backgroundColor = "white";
        loopButton.style.color = "black";
    }
})

//server code
let songID = window.location.pathname.split('/').filter(Boolean).pop();

//does the loading of notes from server, and handling in case there is no correct song id
function loadPageNotesFromServer(){
    //console.log("load: " + window.location.pathname.split('/').filter(Boolean).pop());

    if(songID.length != 32){
        //user requested song.html directly, rather than through song/[songID]
        //request creation of new song, redirect to it
        console.log("not song id!");

        fetch("/song", {
            method: "POST",
            headers: {
            "Content-Type": "application/json"
            },
            body: JSON.stringify({}),
        }).then(response => {
            //console.log("Response:", response);
            return response.json();
        }).then(body => {
            //console.log("Response body:", body);
            //console.log("path: ", window.location.pathname)
            return window.location.replace(body.redirURL);
        }).catch(error => {
            console.log(error);
            return;
        });
    } else {
        let url = "/load/" + songID;

        fetch(url)
        .then(response => {
            //console.log("Response:", response);
            return response.json();
        }).then(body => {
            //console.log("Notes:", body.notes);
            addNotesToTransportFromJSONArray(body.notes);
        }).catch(error => {
            console.log(error);
            return;
        });
    }
}

//function that does the loading of notes received from the server
//resets to default state (Synth instrument selected) when done
function addNotesToTransportFromJSONArray(notesArray){
    for(let i = 0; i < notesArray.length; i++){
        let loadedNote = notesArray[i];
        let loadedInstrument = getInstrumentByName(loadedNote.instrument);

        //console.log(loadedNote);

        if(loadedInstrument === null){
            continue;
        }

        changeInstrument(loadedInstrument);
        makeNote(loadedNote.tone, loadedNote.time, loadedNote.noteLength + loadedNote.time, false);
    }

    changeInstrument(instruments[0]);
}

function getInstrumentByName(instrumentName){
    for (let instrument of instruments) {
        if(instrument.name === instrumentName){
            return instrument;
        }
    }

    return null;
}

//self-explanatory, sends current noteMap to server
function sendNotesToServer(){
    let currentNoteArray = Array.from(noteMap.values());

    let url = "/song/" + songID;

    fetch(url, {
            method: "PUT",
            headers: {
            "Content-Type": "application/json"
            },
            body: JSON.stringify(currentNoteArray),
        }).then(response => {
            //console.log("Response:", response);
            return response.json();
        }).then(body => {
            //console.log("Response body:", body);
        }).catch(error => {
            console.log(error);
            return;
        });
}

//used in confirmPublishButton event listener, to get the notes in the song at the time of publishing
function getNoteMapNotes(){
    return Array.from(noteMap.values());
}

// //opens popups
// function openPopup(popup) {
//     popup.className = "popup open";
// }

// //closes popups
// function closePopup(popup) {
//     popup.className = "popup";
// }

// //loads current database of published songs into the popup
// function loadPublishedSongs() {
//     fetch("/published-songs")
//     .then(response => response.json())
//     .then(body => {
//         publishedSongsList.textContent = "";

//         if (body.songs.length === 0) {
//             publishedMessage.textContent = "No published songs yet!"
//             return;
//         }

//         publishedMessage.textContent = "";

//         //create link for each song
//         for (let song of body.songs) {
//             let songLink = document.createElement("a");
//             songLink.href = "/song/" + song.song_id;
//             songLink.textContent = song.s_name || "Untitled";
//             publishedSongsList.append(songLink);
//         }
//     })
//     .catch(error => {
//         console.log(error);
//         publishedMessage.textContent = "Error loading published songs.";
//     });
// }

// //opens popup when clicked
// publishedSongsButton.addEventListener("click", () => {
//     openPopup(homePagePopup);
//     loadPublishedSongs();
// });

// //close popup upon clicking X
// closeHomePageButton.addEventListener("click", () => {
//     closePopup(homePagePopup);
// });

// //close popup by clicking off of popup div
// homePagePopup.addEventListener("click", (clickEvent) => {
//     if (clickEvent.target === homePagePopup) {
//         closePopup(homePagePopup);
//     }
// });

// //opens the publish popup
// publishSongButton.addEventListener("click", () => {
//     songTitleInput.value = "";
//     publishMessage.textContent = "";
//     openPopup(publishSongPage);
//     songTitleInput.focus();
// });

// //sends the title to the server and marks the song as published
// confirmPublishButton.addEventListener("click", () => {
//     let songTitle = songTitleInput.value.trim();

//     if (songTitle === "") { //defaults to 'Untitled' if no name is inputted
//         songTitle = "Untitled";
//     }

//     fetch("/song/" + songID + "/publish", {
//         method: "PUT",
//         headers: {
//             "Content-Type": "application/json"
//         },
//         body: JSON.stringify({name: songTitle}),
//     })
//     .then(response => response.json())
//     .then(body => {
//         if (body.error) {
//             publishMessage.textContent = "Error publishing song.";
//             publishMessage.style.color = "red";
//         } else {
//             publishMessage.textContent = "Song published!";
//             publishMessage.style.color = "green";
//             setTimeout(() => {
//                 closePopup(publishSongPage);
//             }, 1000);
//         }
//     })
//     .catch(error => {
//         console.log(error);
//         publishMessage.textContent = "Could not publish song.";
//         publishMessage.style.color = "red";
//     });
// });

// //close publish popup upon clicking X
// closePublishButton.addEventListener("click", () => {
//     closePopup(publishSongPage);
// });

// //close publish popup by clicking off of the popup div
// publishSongPage.addEventListener("click", (clickEvent) => {
//     if (clickEvent.target === publishSongPage) {
//         closePopup(publishSongPage);
//     }
// });

let homePageButton = document.getElementById("backToIndex");

homePageButton.addEventListener("click", () =>{
    window.location.href = "/";
});

saveButton.addEventListener("click", sendNotesToServer)


window.onload = loadPageNotesFromServer();

/*
document.addEventListener("readystatechange", (event) => {
  console.log("readystate");
});

window.addEventListener("load", () => {
  console.log("loaded");
});

document.addEventListener("DOMContentLoaded", (event) => {
  console.log("dom loaded");
});


fetch("/testroute").then(response => {
    console.log("Response:", response);
    return response.text();
  }).then(body => {
    console.log("Response body:", body);
  }).catch(error => {
    console.log(error);
  });

function init() {
  console.log('Page fully loaded');
}

if (document.readyState === 'complete') {
  init();
} else {
  window.addEventListener('load', init);
}
*/

/*
fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({name: name, age: age, species: species}),
  }).then(response => {
    console.log("Response:", response);
    return response.text();
  }).then(body => {
    console.log("Response body:", body);
  }).catch(error => {
    console.log(error);
  });
*/