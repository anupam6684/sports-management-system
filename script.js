let players = JSON.parse(localStorage.getItem("players")) || [];
let teams = JSON.parse(localStorage.getItem("teams")) || [];
let matches = JSON.parse(localStorage.getItem("matches")) || [];

function saveData() {
  localStorage.setItem("players", JSON.stringify(players));
  localStorage.setItem("teams", JSON.stringify(teams));
  localStorage.setItem("matches", JSON.stringify(matches));
}

function updateDashboard() {
  document.getElementById("playerCount").innerText = players.length;
  document.getElementById("teamCount").innerText = teams.length;
  document.getElementById("matchCount").innerText = matches.length;
}

function addPlayer() {
  const name = document.getElementById("playerName").value;
  const age = document.getElementById("playerAge").value;
  const sport = document.getElementById("playerSport").value;
  const team = document.getElementById("playerTeam").value;

  if (name === "" || age === "" || sport === "" || team === "") {
    alert("Please fill all player fields");
    return;
  }

  players.push({ name, age, sport, team });

  saveData();
  displayPlayers();
  updateDashboard();

  document.getElementById("playerName").value = "";
  document.getElementById("playerAge").value = "";
  document.getElementById("playerSport").value = "";
  document.getElementById("playerTeam").value = "";
}

function displayPlayers() {
  const table = document.getElementById("playerTable");
  table.innerHTML = "";

  players.forEach((player, index) => {
    table.innerHTML += `
      <tr>
        <td>${player.name}</td>
        <td>${player.age}</td>
        <td>${player.sport}</td>
        <td>${player.team}</td>
        <td>
          <button class="delete-btn" onclick="deletePlayer(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deletePlayer(index) {
  players.splice(index, 1);
  saveData();
  displayPlayers();
  updateDashboard();
}

function addTeam() {
  const teamName = document.getElementById("teamName").value;
  const coachName = document.getElementById("coachName").value;
  const teamSport = document.getElementById("teamSport").value;

  if (teamName === "" || coachName === "" || teamSport === "") {
    alert("Please fill all team fields");
    return;
  }

  teams.push({ teamName, coachName, teamSport });

  saveData();
  displayTeams();
  updateDashboard();

  document.getElementById("teamName").value = "";
  document.getElementById("coachName").value = "";
  document.getElementById("teamSport").value = "";
}

function displayTeams() {
  const table = document.getElementById("teamTable");
  table.innerHTML = "";

  teams.forEach((team, index) => {
    table.innerHTML += `
      <tr>
        <td>${team.teamName}</td>
        <td>${team.coachName}</td>
        <td>${team.teamSport}</td>
        <td>
          <button class="delete-btn" onclick="deleteTeam(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deleteTeam(index) {
  teams.splice(index, 1);
  saveData();
  displayTeams();
  updateDashboard();
}

function addMatch() {
  const teamA = document.getElementById("teamA").value;
  const teamB = document.getElementById("teamB").value;
  const matchDate = document.getElementById("matchDate").value;
  const venue = document.getElementById("venue").value;
  const score = document.getElementById("score").value;

  if (
    teamA === "" ||
    teamB === "" ||
    matchDate === "" ||
    venue === "" ||
    score === ""
  ) {
    alert("Please fill all match fields");
    return;
  }

  matches.push({ teamA, teamB, matchDate, venue, score });

  saveData();
  displayMatches();
  updateDashboard();

  document.getElementById("teamA").value = "";
  document.getElementById("teamB").value = "";
  document.getElementById("matchDate").value = "";
  document.getElementById("venue").value = "";
  document.getElementById("score").value = "";
}

function displayMatches() {
  const table = document.getElementById("matchTable");
  table.innerHTML = "";

  matches.forEach((match, index) => {
    table.innerHTML += `
      <tr>
        <td>${match.teamA}</td>
        <td>${match.teamB}</td>
        <td>${match.matchDate}</td>
        <td>${match.venue}</td>
        <td>${match.score}</td>
        <td>
          <button class="delete-btn" onclick="deleteMatch(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deleteMatch(index) {
  matches.splice(index, 1);
  saveData();
  displayMatches();
  updateDashboard();
}

displayPlayers();
displayTeams();
displayMatches();
updateDashboard();
