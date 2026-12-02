// ----- directory cards -----
// append to #studentsGrid or #staffGrid in directory.html
// let directoryProfileCard = `
//     <a href="#studentNumber${index}" class="profile-card" onclick="showOverlay('student-1'); return false;">
//         <div class="photo">
//             <div class="formal">
//                 <img class="portrait-img" src="${imageUrlFormal}" alt="${studentName} formal portrait">
//             </div>
//             <div class="casual">
//                 <img class="portrait-img" src="${imageUrlCasual}" alt="${studentName} casual image">
//             </div>
//         </div>
//         <h3>Britney</h3>
//         <p>STUDENT NO. 01</p>
//     </a>
// `;

// ----- create placeholders (feel free to delete) -----
let studentGrid = document.getElementById("studentsGrid");
studentGrid.innerHTML = "";
let staffGrid = document.getElementById("staffGrid");
staffGrid.innerHTML = "";
for (let i = 1; i <= 10; i++) {
  studentGrid.innerHTML += `
  <a href="#studentNumber${i}" class="profile-card" onclick="showOverlay('student-${i}'); return false;">
         <div class="photo">
             <div class="formal">
                 <img class="portrait-img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxUeQMEjIo2PlA-me33exSri1ASNCdPMIG2GwwgFPcKw&s=10" alt="studentName" formal portrait">
             </div>
             <div class="casual">
                 <img class="portrait-img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxUeQMEjIo2PlA-me33exSri1ASNCdPMIG2GwwgFPcKw&s=10" alt="studentName" casual image">
             </div>
         </div>
         <h3>Student #${i} Name</h3>
         <p>STUDENT NO. ${i}</p>
     </a>
  `;

  staffGrid.innerHTML += `
  <a href="#studentNumber${i}" class="profile-card" onclick="showOverlay('student-${i}'); return false;">
         <div class="photo">
             <div class="formal">
                 <img class="portrait-img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxUeQMEjIo2PlA-me33exSri1ASNCdPMIG2GwwgFPcKw&s=10" alt="studentName" formal portrait">
             </div>
             <div class="casual">
                 <img class="portrait-img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxUeQMEjIo2PlA-me33exSri1ASNCdPMIG2GwwgFPcKw&s=10" alt="studentName" casual image">
             </div>
         </div>
         <h3>Student #${i} Name</h3>
         <p>STUDENT NO. ${i}</p>
     </a>
  `;
}

// ----- overlay interaction -----
const overlay = document.getElementById("profileOverlay");
// get information from airtable -- PLACEHOLDERS !!!!!!!!!!!!!!!!!!!!
function showOverlay(id) {
  let info = {
    name: "Name",
    summary: "PLEASE ADD THE 2-3 SENTENCE SUMMARIES FROM THE GOOGLE FORM HERE PLEASE! IMPORT FROM AIRTABLE",
    banner: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxX7M_KCWcsVjf_BOJwWvKpkx2jGTB_2NmcnAQkJ1e_g&s=10",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxUeQMEjIo2PlA-me33exSri1ASNCdPMIG2GwwgFPcKw&s=10",
    portfolio: "https://google.com",
    linkedin: "https://linkedin.com/in/",
    github: "https://github.com/",
  };

  document.getElementById("overlayName").textContent = info.name;
  document.getElementById("profileSummary").textContent = info.summary;
  document.getElementById("overlayMovieBanner").src = info.banner;
  document.getElementById("studentIcon").src = info.image;

  document.getElementById("overlayPortfolio").href = info.portfolio;
  document.getElementById("overlayLinkedin").href = info.linkedin;
  document.getElementById("overlayGithub").href = info.github;

  overlay.style.display = "flex";
}

function hideOverlay() {
  overlay.style.display = "none";
}
