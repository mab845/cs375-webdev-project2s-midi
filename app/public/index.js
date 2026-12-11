let createNewSongButton = document.getElementById("newSongButton");

createNewSongButton.addEventListener("click", async () =>{
    fetch("/song", {
        method: "POST",
        headers: {
        "Content-Type": "application/json"
        },
        body: JSON.stringify({test: "test"}),
    }).then(response => {
        return response.json();
    }).then(body => {
        window.location.href = body.redirURL;
    }).catch(error => {
        console.log(error);
    });
});