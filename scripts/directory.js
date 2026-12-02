// ------------------------------------- Songs --------------------------------------------
let spotifyApi = null;
let songPlayer = null;

window.onSpotifyIframeApiReady = (api) => {
    spotifyApi = api;
};

// Reformats Spotify share link
function getSpotifyUri(link) {
  if (!link || !link.includes("open.spotify.com/")) return null;
  const path = link.split("open.spotify.com/")[1].split("?")[0]; // "track/abc123"
  const [type, id] = path.split("/");
  return `spotify:${type}:${id}`;
}

// Inserts song
function movieSong(link) {
  const wrap = document.getElementById("movie-song-wrap");
  const uri = getSpotifyUri(link);

  // no song for this student, hide the player
  if (!uri || !spotifyApi) {
    wrap.style.display = "none";
    return;
  }
  wrap.style.display = "block";

  // player already exists, just change the song
  if (songPlayer) {
    songPlayer.loadUri(uri);
    songPlayer.play();
    return;
  }

  // first time, create the player
  const options = { width: "100%", height: 80, uri: uri };
  spotifyApi.createController(
    document.getElementById("movie-song-player"),
    options,
    (controller) => {
      songPlayer = controller;
      controller.play();
    }
  );
}

function staffMovieSong(link) {
  const wrap = document.getElementById("movie-song-wrap");
  const uri = getSpotifyUri(link);

  if (!uri || !spotifyApi) {
    wrap.style.display = "none";
    return;
  }

  wrap.style.display = "block";
  wrap.innerHTML = '<div id="movie-song-player"></div>';

  spotifyApi.createController(
    document.getElementById("movie-song-player"),
    { width: "100%", height: 80, uri: uri },
    (controller) => {
      songPlayer = controller;
      controller.play();
    }
  );
}


// pause the song when the overlay closes
function stopSong() {
  if (songPlayer) songPlayer.pause();
}

// ------------------------------------- Student Cards -----------------------------------------
async function getStudentData() {
  const response = await fetch(
    "https://api.airtable.com/v0/appv4wH8WT59Z9uXb/Cohort%20Responses",
    {
      method: "GET",
      headers: {
        Authorization:
          "Bearer patrZT0QjKVF36q8N.ab2a72cf952018ed360b2d4dff85bdc608f97a5736299c45464efe504c03c1ad",
      },
    },
  );

  const data = await response.json();
  let studentGrid = document.getElementById("studentsGrid");
  studentGrid.innerHTML = "";
  let index = 1;

  data.records.forEach((rec) => {
    studentGrid.innerHTML += `
    <a href="#studentNumber${index}" class="profile-card" onclick="showStudentOverlay('student-${index}'); return false;">
            <div class="photo">
                <div class="formal">
                    <img class="portrait-img" src="${rec.fields.professionalHeadshot[0].url}" alt="studentName" formal portrait">
                </div>
                <div class="casual">
                    <img class="portrait-img" src="${rec.fields.personalityHeadshot[0].url}" alt="studentName" casual image">
                </div>
            </div>
            <h3>${rec.fields.fullName}</h3>
            <p>STUDENT NO. ${index}</p>
        </a>
    `;
    index++;
  })
}

getStudentData();

// ------------------------------------- Staff Cards -----------------------------------------
async function getStaffData() {
  const response = await fetch(
    "https://api.airtable.com/v0/appv4wH8WT59Z9uXb/Staff%20Responses",
    {
      method: "GET",
      headers: {
        Authorization: "Bearer patrZT0QjKVF36q8N.ab2a72cf952018ed360b2d4dff85bdc608f97a5736299c45464efe504c03c1ad",
      },
    },
  );

  const data = await response.json();
  let staffGrid = document.getElementById("staffGrid");
  staffGrid.innerHTML = "";
  let index = 1;

  data.records.forEach((rec) => {
    staffGrid.innerHTML += `
    <a href="#staffNumber${index}" class="profile-card" onclick="showStaffOverlay('staff-${index}'); return false;">
            <div class="photo">
                <div class="formal">
                    <img class="portrait-img" src="${rec.fields.professionalHeadshot[0].url}" alt="staffName" formal portrait">
                </div>
                <div class="casual">
                    <img class="portrait-img" src="${rec.fields.personalityHeadshot[0].url}" alt="staffName" casual image">
                </div>
            </div>
            <h3>${rec.fields.fullName}</h3>
            <p>STAFF NO. ${index}</p>
        </a>
    `;
    index++;
  })
}
getStaffData();

// ------------------------------------- Student Overlay -----------------------------------------
async function showStudentOverlay(id) {
    let response;

    if (id.search("student") != -1) {
        response = await fetch(
        "https://api.airtable.com/v0/appv4wH8WT59Z9uXb/Cohort%20Responses",
        {
            method: "GET",
            headers: {
            Authorization:
                "Bearer patrZT0QjKVF36q8N.ab2a72cf952018ed360b2d4dff85bdc608f97a5736299c45464efe504c03c1ad",
            },
        },
        );
    } else {
        return;
    }

    const data = await response.json();
    let index = (id.match(/\d+/)[0]) - 1;
    console.log(index);
    let info = {
        name: data.records[index].fields.fullName,
        summary: data.records[index].fields.description,
        image: data.records[index].fields.personalityHeadshot[0].url,
        portfolio: data.records[index].fields.aboutmeLink,
        linkedin: data.records[index].fields.linkedinLink,
        github: data.records[index].fields.githubLink,
        song: data.records[index].fields.movieSong,
        banner: data.records[index].fields.movieImage[0].url, 
    };

    document.getElementById("overlayName").textContent = info.name;
    document.getElementById("profileSummary").textContent = info.summary;
    document.getElementById("overlayMovieBanner").src = info.banner;
    document.getElementById("studentIcon").src = info.image;
    document.getElementById("overlayPortfolio").href = info.portfolio;
    document.getElementById("overlayLinkedin").href = info.linkedin;
    document.getElementById("overlayGithub").href = info.github;
    movieSong(info.song);

    let overlay = document.getElementById("profileOverlay");
    overlay.style.display = "flex";
}

// ------------------------------------- Staff Overlay -----------------------------------------
async function showStaffOverlay(id) {
  let response;

  if (id.search("staff") != -1) {
    response = await fetch(
      "https://api.airtable.com/v0/appv4wH8WT59Z9uXb/Staff%20Responses",
      {
        method: "GET",
        headers: {
          Authorization: "Bearer patrZT0QjKVF36q8N.ab2a72cf952018ed360b2d4dff85bdc608f97a5736299c45464efe504c03c1ad",
        },
      },
    );
  } else {
    return;
  }

  const data = await response.json();
  let index = (id.match(/\d+/)[0]) - 1;
  console.log(index);
  let info = {
    name: data.records[index].fields.fullName,
    role: data.records[index].fields.currentRole,
    image: data.records[index].fields.personalityHeadshot[0].url,
    about: data.records[index].fields.about,
    movieImg: data.records[index].fields.movieImage[0].url,
    song: data.records[index].fields.movieSong
  };

  // update information
  document.getElementById("overlayName").textContent = info.name;
  document.getElementById("overlayHeadline").textContent = info.role;
  document.getElementById("profileSummary").textContent = info.about;
  document.getElementById("studentIcon").src = info.image;
  document.getElementById("overlayMovieBanner").src = info.movieImg;
  document.getElementById("overlayPortfolio").style.display = "none";
  document.getElementById("overlayLinkedin").style.display = "none";
  document.getElementById("overlayGithub").style.display = "none";
  staffMovieSong(info.song);

  // show overlay
  let overlay = document.getElementById("profileOverlay");
  overlay.style.display = "flex";
}

// ------------------------------------- Hide Overlay -----------------------------------------
function hideOverlay() {
    let overlay = document.getElementById("profileOverlay");
    overlay.style.display = "none";
    stopSong();
}