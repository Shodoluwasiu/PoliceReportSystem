let reports = JSON.parse(localStorage.getItem("reports")) || [];

// STATS
function updateStats() {
  let total = reports.length;
  let good = reports.filter(r => r.type === "good").length;
  let bad = reports.filter(r => r.type === "bad").length;
  let neutral = reports.filter(r => r.type === "neutral").length;

  document.getElementById("total").innerText = total;
  document.getElementById("good").innerText = good;
  document.getElementById("bad").innerText = bad;
  document.getElementById("neutral").innerText = neutral;

  renderCharts(good, bad, neutral);
  renderTable();
}

// PIE + LINE
function renderCharts(good, bad, neutral) {
  new Chart(document.getElementById("pieChart"), {
    type: "doughnut",
    data: {
      labels: ["Good", "Bad", "Neutral"],
      datasets: [{ data: [good, bad, neutral] }]
    }
  });

  new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
      labels: ["Week1","Week2","Week3","Week4"],
      datasets: [{
        label: "Reports",
        data: [5, 10, 7, 15]
      }]
    }
  });
}

// TABLE (GROUP BY OFFICER)
function renderTable() {
  let table = document.getElementById("officerTable");
  let grouped = {};

  reports.forEach(r => {
    if (!grouped[r.name]) {
      grouped[r.name] = { count: 0, good: 0, bad: 0, id: r.policeId };
    }
    grouped[r.name].count++;
    if (r.type === "good") grouped[r.name].good++;
    if (r.type === "bad") grouped[r.name].bad++;
  });

  table.innerHTML = "";

  for (let name in grouped) {
    let row = `
      <tr>
        <td>${name}</td>
        <td>${grouped[name].id}</td>
        <td>${grouped[name].count}</td>
        <td>${grouped[name].good}</td>
        <td>${grouped[name].bad}</td>
      </tr>
    `;
    table.innerHTML += row;
  }
}

updateStats();