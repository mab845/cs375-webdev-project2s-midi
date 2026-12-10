let createNewSongButton = document.getElementById("newSongButton");

createNewSongButton.addEventListener("click", async () =>{
    fetch("/song", {
        method: "POST",
        headers: {
        "Content-Type": "application/json"
        },
        body: JSON.stringify({test: "test"}),
    }).then(response => {
        //console.log("Response:", response);
        return response.json();
    }).then(body => {
        //console.log("Response body:", body);
        //console.log("path: ", window.location.pathname)
        window.location.href = body.redirURL;
    }).catch(error => {
        console.log(error);
    });
});