// Creates the stars and snowflakes for the Christmas Scene.
// The movement itself is done by CSS animations in scene.css;
// this file just gives every star and flake its own random size, position and speed.
(function () {
  const sky = document.getElementById('sky');
  const snow = document.getElementById('snow');

  /** Random number between min and max. */
  const rand = (min, max) => Math.random() * (max - min) + min;

  // ---------- Stars ----------
  const STAR_COUNT = 70;
  for (let i = 0; i < STAR_COUNT; i++) {
    const star = document.createElement('span');
    star.className = Math.random() < 0.12 ? 'star star--gold' : 'star';

    const size = rand(1, 2.6);
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.left = rand(0, 100) + '%';
    star.style.top = rand(0, 70) + '%'; // keep stars above the (future) forest
    star.style.setProperty('--twinkle', rand(2.5, 5.5) + 's');
    star.style.setProperty('--delay', -rand(0, 5) + 's');

    sky.appendChild(star);
  }

  // ---------- Snow ----------
  const FLAKE_COUNT = 65;
  for (let i = 0; i < FLAKE_COUNT; i++) {
    const isCrystal = Math.random() < 0.18; // a few bigger "❄" flakes

    const flake = document.createElement('span');
    flake.className = isCrystal ? 'flake flake--crystal' : 'flake';

    const inner = document.createElement('span');
    inner.className = 'flake__inner';
    if (isCrystal) {
      inner.textContent = '❄';
    }
    flake.appendChild(inner);

    const fallSeconds = rand(12, 24); // slow and gentle
    flake.style.setProperty('--x', rand(0, 100) + '%');
    flake.style.setProperty('--size', (isCrystal ? rand(12, 20) : rand(2, 5)) + 'px');
    flake.style.setProperty('--opacity', rand(0.45, 0.9).toFixed(2));
    flake.style.setProperty('--fall', fallSeconds + 's');
    // A negative delay starts each flake part-way down, so the sky is already snowy.
    flake.style.setProperty('--delay', -rand(0, fallSeconds) + 's');
    flake.style.setProperty('--sway', rand(3, 6) + 's');
    flake.style.setProperty('--drift', rand(8, 28) + 'px');
    flake.style.setProperty('--rest-y', rand(0, 95) + '%');

    snow.appendChild(flake);
  }
})();
