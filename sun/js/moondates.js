// Dates of the most recent new moon and the next full moon.
// Uses the moon phase formula from Jean Meeus, "Astronomical Algorithms"
// (chapter 49), which is good to within a few minutes. suncalc.js can be
// several hours off for this, enough to show the wrong day.

(function () {
  const DAY_MS = 24 * 60 * 60 * 1000;
  const LUNAR_CYCLE = 29.530588861; // average length in days
  const FIRST_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

  function sin(degrees) {
    return Math.sin(degrees * Math.PI / 180);
  }

  // k counts new moons from January 2000. Add 0.5 for the full moon after it.
  function moonPhaseDate(k) {
    const isFull = k % 1 !== 0;
    const T = k / 1236.85;
    const E = 1 - 0.002516 * T;

    const sun = 2.5534 + 29.1053567 * k;
    const moon = 201.5643 + 385.81693528 * k + 0.0107582 * T * T;
    const F = 160.7108 + 390.67050284 * k - 0.0016118 * T * T;
    const node = 124.7746 - 1.56375588 * k;

    let days = 2451550.09766 + LUNAR_CYCLE * k + 0.00015437 * T * T;

    // The biggest corrections differ slightly for new and full moons
    const c = isFull
      ? [-0.40614, 0.17302, 0.01614, 0.01043, 0.00734, -0.00515, 0.00209]
      : [-0.40720, 0.17241, 0.01608, 0.01039, 0.00739, -0.00514, 0.00208];

    days += c[0] * sin(moon)
      + c[1] * E * sin(sun)
      + c[2] * sin(2 * moon)
      + c[3] * sin(2 * F)
      + c[4] * E * sin(moon - sun)
      + c[5] * E * sin(moon + sun)
      + c[6] * E * E * sin(2 * sun)
      - 0.00111 * sin(moon - 2 * F)
      - 0.00057 * sin(moon + 2 * F)
      + 0.00056 * E * sin(2 * moon + sun)
      - 0.00042 * sin(3 * moon)
      + 0.00042 * E * sin(sun + 2 * F)
      + 0.00038 * E * sin(sun - 2 * F)
      - 0.00024 * E * sin(2 * moon - sun)
      - 0.00017 * sin(node)
      + 0.000325 * sin(299.77 + 0.107408 * k);

    // Julian date to a normal date, less 70 seconds for the difference
    // between astronomers' time and clock time
    return new Date((days - 2440587.5) * DAY_MS - 70000);
  }

  // Compare whole days, so a new or full moon counts all day on its own date
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfTomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

  const k = Math.floor((now - FIRST_NEW_MOON) / DAY_MS / LUNAR_CYCLE);

  let newK = k + 2;
  while (moonPhaseDate(newK) >= startOfTomorrow) newK--;

  let fullK = k - 1.5;
  while (moonPhaseDate(fullK) < startOfToday) fullK++;

  document.getElementById("newmoondate").textContent = moonPhaseDate(newK).toLocaleDateString();
  document.getElementById("fullmoondate").textContent = moonPhaseDate(fullK).toLocaleDateString();
})();
