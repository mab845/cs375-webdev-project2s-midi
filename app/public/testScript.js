//https://tonejs.github.io/
//https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API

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

const synth = new Tone.Synth().toDestination();

cButton.addEventListener("click", () =>{
    synth.triggerAttackRelease("C4", "8n");
});

cSharpButton.addEventListener("click", () =>{
    synth.triggerAttackRelease("C#4", "8n");
});

dButton.addEventListener("click", () =>{
    synth.triggerAttackRelease("D4", "8n");
});

dSharpButton.addEventListener("click", () =>{
    synth.triggerAttackRelease("D#4", "8n");
});

eButton.addEventListener("click", () =>{
    synth.triggerAttackRelease("E4", "8n");
});

fButton.addEventListener("click", () =>{
    synth.triggerAttackRelease("F4", "8n");
});

fSharpButton.addEventListener("click", () =>{
    synth.triggerAttackRelease("F#4", "8n");
});

gButton.addEventListener("click", () =>{
    synth.triggerAttackRelease("G4", "8n");
});

gSharpButton.addEventListener("click", () =>{
    synth.triggerAttackRelease("G#4", "8n");
});

aButton.addEventListener("click", () =>{
    synth.triggerAttackRelease("A4", "8n");
});

aSharpButton.addEventListener("click", () =>{
    synth.triggerAttackRelease("A#4", "8n");
});

bButton.addEventListener("click", () =>{
    synth.triggerAttackRelease("B4", "8n");
});

c5Button.addEventListener("click", () =>{
    synth.triggerAttackRelease("C5", "8n");
});