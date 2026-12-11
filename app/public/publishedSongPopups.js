//variables for published songs
let publishedSongsButton = document.getElementById("publishedSongs");
let homePagePopup = document.getElementById("homePagePopup");
let publishedSongsList = document.getElementById("publishedSongsList");
let publishedMessage = document.getElementById("publishedMessage");
let closeHomePageButton = document.getElementById("closeHomePage");

//variables for publishing a song
let publishSongButton = document.getElementById("publishSong");
let publishSongPage = document.getElementById("publishSongPage");
let closePublishButton = document.getElementById("closePublish");
let songTitleInput = document.getElementById("songTitleInput");
let publishMessage = document.getElementById("publishMessage");
let confirmPublishButton = document.getElementById("confirmPublish");

//opens popups
function openPopup(popup) {
    popup.className = "popup open";
}

//closes popups
function closePopup(popup) {
    popup.className = "popup";
}

//loads current database of published songs into the popup
function loadPublishedSongs() {
    fetch("/published-songs")
    .then(response => response.json())
    .then(body => {
        publishedSongsList.textContent = "";

        if (body.songs.length === 0) {
            publishedMessage.textContent = "No published songs yet!"
            return;
        }

        publishedMessage.textContent = "";

        //create link for each song
        for (let song of body.songs) {
            let songLinkContainer = document.createElement("div");
            let songLink = document.createElement("a");
            let songLinkDate = document.createElement("p");

            songLinkContainer.classList.add("song-link-container");

            songLink.href = "/share/" + song.song_id;
            songLink.textContent = song.s_name || "Untitled";

            let songPDate = new Date(song.p_date);

            //songLinkDate.textContent = song.p_date.toLocaleString;
            let formattedDate = new Intl.DateTimeFormat("en-US", {
                dateStyle: "medium",
                timeStyle: "short",
            }).format(songPDate);

            songLinkDate.textContent = formattedDate;

            songLinkContainer.append(songLink);
            songLinkContainer.append(songLinkDate);

            publishedSongsList.append(songLinkContainer);
        }
    })
    .catch(error => {
        console.log(error);
        publishedMessage.textContent = "Error loading published songs.";
    });
}

//opens popup when clicked
publishedSongsButton.addEventListener("click", () => {
    openPopup(homePagePopup);
    loadPublishedSongs();
});

//close popup upon clicking X
closeHomePageButton.addEventListener("click", () => {
    closePopup(homePagePopup);
});

//close popup by clicking off of popup div
homePagePopup.addEventListener("click", (clickEvent) => {
    if (clickEvent.target === homePagePopup) {
        closePopup(homePagePopup);
    }
});

//opens the publish popup
publishSongButton.addEventListener("click", () => {
    console.log("clik");
    songTitleInput.value = "";
    publishMessage.textContent = "";
    openPopup(publishSongPage);
    songTitleInput.focus();
});

//sends the title to the server and marks the song as published
confirmPublishButton.addEventListener("click", () => {
    let songTitle = songTitleInput.value.trim();

    if (songTitle === "") { //defaults to 'Untitled' if no name is inputted
        songTitle = "Untitled";
    }

    fetch("/song/" + songID + "/publish", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({name: songTitle, notes: getNoteMapNotes()}),
    })
    .then(response => response.json())
    .then(body => {
        if (body.error) {
            publishMessage.textContent = "Error publishing song.";
            publishMessage.style.color = "red";
        } else {
            publishMessage.textContent = "Song published!";
            publishMessage.style.color = "green";
            setTimeout(() => {
                closePopup(publishSongPage);
            }, 1000);
        }
    })
    .catch(error => {
        console.log(error);
        publishMessage.textContent = "Could not publish song.";
        publishMessage.style.color = "red";
    });
});

//close publish popup upon clicking X
closePublishButton.addEventListener("click", () => {
    closePopup(publishSongPage);
});

//close publish popup by clicking off of the popup div
publishSongPage.addEventListener("click", (clickEvent) => {
    if (clickEvent.target === publishSongPage) {
        closePopup(publishSongPage);
    }
});