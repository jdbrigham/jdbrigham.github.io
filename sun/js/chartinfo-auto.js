// Day length chart. Works out everything from today's date, so there is
// no yearly update. Needs suncalc.js to be loaded before this file.

(function () {
  // The location the chart is drawn for (Boston)
  const LAT = 42.360081;
  const LONG = -71.058884;

  const DOT_SIZE = 8;
  const DAY_MS = 24 * 60 * 60 * 1000;

  const now = new Date();
  const year = now.getFullYear();

  // Noon avoids any trouble when the clocks change
  const todayNoon = new Date(year, now.getMonth(), now.getDate(), 12);

  // ---------- dates and daylight ----------

  // Every Monday in this year (52 of them, or 53 in some years)
  const mondays = [];
  const d = new Date(year, 0, 1, 12);
  while (d.getDay() !== 1) d.setDate(d.getDate() + 1);
  while (d.getFullYear() === year) {
    mondays.push(new Date(d));
    d.setDate(d.getDate() + 7);
  }

  function monthDay(date) {
    return (date.getMonth() + 1) + "/" + date.getDate();
  }

  function minutesOfDaylight(date) {
    const times = SunCalc.getTimes(date, LAT, LONG);
    return Math.round((times.sunset - times.sunrise) / 60000);
  }

  // The closest Monday: Mon-Thu look back, Fri-Sun look ahead
  const daysSinceMonday = (todayNoon.getDay() + 6) % 7;
  const closestMonday = new Date(todayNoon);
  closestMonday.setDate(
    todayNoon.getDate() + (daysSinceMonday <= 3 ? -daysSinceMonday : 7 - daysSinceMonday)
  );

  // Which point gets the dot. Around New Year the closest Monday can fall in
  // the neighboring year, so keep the dot on this year's first or last point.
  let dot = Math.round((closestMonday - mondays[0]) / (7 * DAY_MS));
  dot = Math.max(0, Math.min(mondays.length - 1, dot));

  // ---------- page text ----------

  document.querySelector(".chart-title").textContent = "DAY LENGTH " + year;
  document.getElementById("footnote").textContent =
    "Updated on Mondays (closest Monday is: " + monthDay(closestMonday) + ")";

  // ---------- chart ----------

  new Chart(document.getElementById("myChart").getContext("2d"), {
    type: "line",
    data: {
      labels: mondays.map(monthDay),
      datasets: [{
        label: "Minutes of Daylight",
        data: mondays.map(minutesOfDaylight),
        borderColor: "#fff",
        pointBackgroundColor: "crimson",
        pointBorderColor: "rgba(0,0,0,0.1)",
        pointRadius: mondays.map((_, i) => (i === dot ? DOT_SIZE : 0)),
        fill: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      legend: { display: false },
      title: { display: false },
      tooltips: { enabled: true },
      animation: { duration: 0 },
      annotation: {
        drawTime: "afterDatasetsDraw",
        annotations: [{
          id: "hline1",
          type: "line",
          mode: "horizontal",
          scaleID: "y-axis-0",
          value: 721, // minutes of daylight at the equinox
          borderColor: "#fff",
          borderWidth: 1,
          borderDash: [2, 12],
          label: {
            content: "EQUINOX",
            backgroundColor: "white",
            fontColor: "#555",
            enabled: true,
            cornerRadius: 6,
            position: "center",
            xAdjust: -15
          }
        }]
      },
      scales: {
        yAxes: [{
          ticks: { display: false, beginAtZero: false, maxTicksLimit: 5, padding: 20 },
          gridLines: { display: false, drawTicks: false }
        }],
        xAxes: [{
          ticks: { display: false, padding: 20 },
          gridLines: { display: false, drawTicks: false }
        }]
      }
    }
  });
})();
