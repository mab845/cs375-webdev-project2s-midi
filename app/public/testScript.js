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
*/

//temp piano code
//probably remove/replace next week
//e.g. if seek timeline implemented, get current seek time and note pressed and make note there?

instruments = [
    {name: "Synth", instrumentID: "synthInstrument", color: "#858585"},
    {name: "DuoSynth", instrumentID: "duoInstrument", color: "#FF6363"},
    {name: "FMSynth", instrumentID: "fmInstrument", color: "#FF7D40"},
    {name: "MetalSynth", instrumentID: "metalInstrument", color: "#FFE940"},
    {name: "AMSynth", instrumentID: "amSynth", color: "#A4FF70"},
    {name: "PluckSynth", instrumentID: "pluckInstrument", color: "#7094FF"},
    {name: "PolySynth", instrumentID: "polyInstrument", color: "#A770FF"},
    {name: "MembraneSynth", instrumentID: "membraneInstrument", color: "#FF70F1"}
]

//default instrument
let currentInstrumentName = "Synth";
let currentInstrument = new Tone.Synth().toDestination();
changeInstrument(instruments[0]);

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
    currentInstrument.triggerAttackRelease("C4", "8n");
});

cSharpButton.addEventListener("click", () =>{
    currentInstrument.triggerAttackRelease("C#4", "8n");
});

dButton.addEventListener("click", () =>{
    currentInstrument.triggerAttackRelease("D4", "8n");
});

dSharpButton.addEventListener("click", () =>{
    currentInstrument.triggerAttackRelease("D#4", "8n");
});

eButton.addEventListener("click", () =>{
    currentInstrument.triggerAttackRelease("E4", "8n");
});

fButton.addEventListener("click", () =>{
    currentInstrument.triggerAttackRelease("F4", "8n");
});

fSharpButton.addEventListener("click", () =>{
    currentInstrument.triggerAttackRelease("F#4", "8n");
});

gButton.addEventListener("click", () =>{
    currentInstrument.triggerAttackRelease("G4", "8n");
});

gSharpButton.addEventListener("click", () =>{
    currentInstrument.triggerAttackRelease("G#4", "8n");
});

aButton.addEventListener("click", () =>{
    currentInstrument.triggerAttackRelease("A4", "8n");
});

aSharpButton.addEventListener("click", () =>{
    currentInstrument.triggerAttackRelease("A#4", "8n");
});

bButton.addEventListener("click", () =>{
    currentInstrument.triggerAttackRelease("B4", "8n");
});

c5Button.addEventListener("click", () =>{
    currentInstrument.triggerAttackRelease("C5", "8n");
});

//timeline code

let makeNoteButton = document.getElementById("submitNote");
let noteToneInput = document.getElementById("noteTone");
let noteLengthInput = document.getElementById("noteLength")
let noteTimeInput = document.getElementById("noteTime");

let playButton = document.getElementById("playButton");

let noteHolder = document.getElementById("noteHolder");

makeNoteButton.addEventListener("click", ()=>{

    let noteTone = noteToneInput.value
    let noteLength = noteLengthInput.value
    let noteTime = noteTimeInput.value

    console.log(noteTone + " for " + noteLength + " at " + noteTime);
    currentInstrument.triggerAttackRelease(noteTone, noteLength);
    let noteID = Tone.Transport.schedule((time) => {
        currentInstrument.triggerAttackRelease(noteTone, noteLength, time);
    }, noteTime); 

    let removeNoteButton = document.createElement("button");
    removeNoteButton.textContent = "Remove " + noteTone + " for " + noteLength + " at " + noteTime;

    removeNoteButton.addEventListener("click", ()=>{
        console.log("removing note with id " + noteID);
        Tone.Transport.clear(noteID);
        removeNoteButton.remove();
    })

    noteHolder.append(removeNoteButton);
});

playButton.addEventListener("click", ()=>{
    Tone.Transport.stop();
    Tone.Transport.start();
})

let saveButton = document.getElementById("saveSong");

saveButton.addEventListener("click", ()=>{
    console.log(Tone.Timeline);
    /*let url = "/savesong";

    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({song: Tone.Transport}),
    }).then(response => {
        console.log("Response:", response);
        if(response.status != 200){
            messageOutput.textContent = response.statusText;
        }
        else{
            messageOutput.textContent = "Successfully added book";
        }
        return response.text();
    }).then(body => {
        console.log("Response body:", body);
    }).catch(error => {
        messageOutput.textContent = "Something went wrong";
        console.log(error);
    });*/


});

function changeInstrument(instrument) {
    for (let instrument of instruments) { //for every instrument button, make all text black and background white
        document.getElementById(instrument.instrumentID).style.color = "black";
        document.getElementById(instrument.instrumentID).style.backgroundColor = "white";
    }

    //update selected buttons style to represent that its selected
    selectedInstrument = document.getElementById(instrument.instrumentID);
    selectedInstrument.style.backgroundColor = instrument.color;
    selectedInstrument.style.color = "black";
    currentInstrumentName = instrument.name;
    currentInstrument = new Tone[currentInstrumentName]().toDestination();

    if (instrument.instrumentID === "synthInstrument") {
        selectedInstrument.style.color = "white";
    }

    //change instrument tones to currently selected instrument
    currentInstrument.dispose(); //need to get rid of old instrument tones before making a new one
    currentInstrument = new Tone[currentInstrumentName]().toDestination();
}

for (let instrumentButton of instruments) {
    document.getElementById(instrumentButton.instrumentID).addEventListener("click", () => changeInstrument(instrumentButton));
}

function saveSong(){
    //todo
}

 function makeNote(){
    //todo
 }