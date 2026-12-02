//song
// spotify player setup
let spotifyApi = null;
let songPlayer = null;

// spotify calls this when its script finishes loading
window.onSpotifyIframeApiReady = (api) => {
  spotifyApi = api;
};

// turns a spotify share link into the format the player needs
function getSpotifyUri(link) {
  if (!link || !link.includes("open.spotify.com/")) return null;
  const path = link.split("open.spotify.com/")[1].split("?")[0]; // "track/abc123"
  const [type, id] = path.split("/");
  return `spotify:${type}:${id}`;
}

//inserting movie song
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
  const wrap = document.getElementById("staff-song-wrap");
  const uri = getSpotifyUri(link);

  if (!uri || !spotifyApi) {
    wrap.style.display = "none";
    return;
  }

  wrap.style.display = "block";
  wrap.innerHTML = '<div id="staff-song-player"></div>';

  spotifyApi.createController(
    document.getElementById("staff-song-player"),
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
///////////////////////////////////
async function getdata() {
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
  
  // Fetching names
  let nameTags = document.getElementsByClassName("name");
  let nameCounter = 0;

  data.records.forEach((rec) => {
    nameTags[nameCounter].textContent = `${rec.fields.fullName}`;
    nameCounter++;
  })

  // Fetching images
  let pictureFrames = document.getElementsByClassName("student");
  let imageCounter = 0;

  data.records.forEach((rec) => {
    pictureFrames[imageCounter].children[0].children[0].src = `${rec.fields.professionalHeadshot[0].url}`;
    pictureFrames[imageCounter].children[1].children[0].src = `${rec.fields.personalityHeadshot[0].url}`;
    imageCounter++;
  })

}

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

  // Fetching images
  let pictureFrames = document.getElementsByClassName("staff");
  let counter = 0;

  data.records.forEach((rec) => {
    pictureFrames[counter].children[0].children[0].src = `${rec.fields.professionalHeadshot[0].url}`;
    pictureFrames[counter].children[1].children[0].src = `${rec.fields.personalityHeadshot[0].url}`;
    counter++;
  })

  // Fetching Staff Names
  let nameTagsStaff = document.getElementsByClassName("nameStaff");
  let nameCounter = 0;

  data.records.forEach((rec) => {
    nameTagsStaff[nameCounter].textContent = `${rec.fields.fullName}`;
    nameCounter++;
  });
}

getdata();
getStaffData();


async function showOverlay(id) {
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
    headline: "ASPIRING WEB DEVELOPER",
    summary: data.records[index].fields.description,
    image: data.records[index].fields.personalityHeadshot[0].url,
    portfolio: data.records[index].fields.aboutmeLink, //about me link
    linkedin: data.records[index].fields.linkedinLink,
    github: data.records[index].fields.githubLink,
    movie: data.records[index].fields.movie,//classmates movies.
    song: data.records[index].fields.movieSong,
    movieImage: data.records[index].fields.movieImage[0].url,//the moviebanner 
    
  };

  // update information
  document.getElementById("overlayName").textContent = info.name;
  document.getElementById("overlayHeadline").textContent = info.headline;
  document.getElementById("profileSummary").textContent = info.summary;
  document.getElementById("studentPhoto").src = info.image;
  // song implementation
  movieSong(info.song);
  //inserting movies name
  document.getElementById("overlaymovie").textContent = "Favorite movie: " + info.movie;
 
// function to play the song
function movieSong(link) {
  const wrap = document.getElementById("movie-song-wrap");
  const uri = getSpotifyUri(link);

  if (!uri || !spotifyApi) {
    wrap.style.display = "none";
    return;
  }
  wrap.style.display = "block";

  if (songPlayer) {
    songPlayer.destroy();
    songPlayer = null;
  }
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
 
  // Student movie banner
document.getElementById("studentBanner").src = info.movieImage;

  document.getElementById("overlayPortfolio").innerHTML =
    `<a href="${info.portfolio}" target="_blank" rel="noopener">Portfolio</a>`;

  document.getElementById("overlayLinkedin").innerHTML =
    `<a href="${info.linkedin}" target="_blank" rel="noopener">LinkedIn</a>`;

  document.getElementById("overlayGithub").innerHTML =
    `<a href="${info.github}" target="_blank" rel="noopener">Github</a>`;
  

  // show overlay
  let overlay = document.getElementById("profileOverlay");
  overlay.style.display = "flex";
}

function hideOverlay() {
  let overlay = document.getElementById("profileOverlay");
  overlay.style.display = "none";
  stopSong(); // pause the song when the overlay closess
}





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
    about: data.records[index].fields.about, //about me link
    movie: data.records[index].fields.movie,
    movieImg: data.records[index].fields.movieImage[0].url, // movie image
    song: data.records[index].fields.movieSong// staff song variable
  };

  // update information
  document.getElementById("staffName").textContent = info.name;
  document.getElementById("staffHeadline").textContent = info.role;
  document.getElementById("staffSummary").textContent = info.about;
  document.getElementById("staffPhoto").src = info.image;

  // Staff Spotify song implmentation 

  staffMovieSong(info.song);

  document.getElementById("staffMovie").innerHTML = "Favorite movie: " + info.movie;

  // show overlay
  let overlay = document.getElementById("staffOverlay");
  overlay.style.display = "flex";


   // Staff movie banner
    document.getElementById("movieBanner").src = info.movieImg;
}

function hideStaffOverlay() {
  let overlay = document.getElementById("staffOverlay");
  overlay.style.display = "none";
  //music to pause
  stopSong();

}
