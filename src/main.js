
import { Csound } from '@csound/browser';

const data = [
  [
    "Entrance",
    "00 / Threshold",
    "Leave the everyday world behind. Enter a space with no single point of origin and no fixed ending.",
    "<strong>Begin by listening.</strong> The first space opens gradually, introducing a living field of tones, pulses, and distant details.",
    55,
    "threshold",
    "Start with the low-frequency bed. Notice how slowly emerging upper tones create a sense of depth without establishing a fixed rhythm."
  ],
  [
    "Indigenous America",
    "01 / Before the written archive",
    "A deep breathing field with irregular pulses and small crystalline events. An artistic abstraction, not a reconstruction of Indigenous sound.",
    "<strong>Listen for continuity and change.</strong> This is an original abstraction, not a claim to represent the many distinct Indigenous cultures of North America.",
    49,
    "breath",
    "Focus on the low, breath-like oscillations and the irregular spacing between pulses. Listen for small high-frequency events that briefly emerge and disappear above the sustained texture."
  ],
  [
    "Conquistadors",
    "02 / Encounter and intrusion",
    "Intersecting harmonic currents, moving particles, and low pulses create a space in which different forces meet and disturb one another.",
    "<strong>Notice the crossing layers.</strong> The composition does not literally depict ships or battles; its tension comes from overlap and movement.",
    55,
    "currents",
    "Follow the overlapping mid-frequency tones as they cross the stereo field. Pay attention to the contrast between the persistent low pulses and the brighter, more mobile particles."
  ],
  [
    "The Enlightenment and the American Revolution",
    "03 / Ideas in motion",
    "A steady harmonic field is interrupted by unpredictable tones and brief flashes. Order persists, but is never entirely undisturbed.",
    "<strong>Listen for stability under pressure.</strong> Irregular events create a possible metaphor for ideas, conflict, and political change.",
    52,
    "fracture",
    "Listen first to the stable harmonic foundation, then to the short tones that interrupt it. The contrast between regular continuity and irregular high-frequency events is central to this space."
  ],
  [
    "American Romanticism",
    "04 / Landscape and myth",
    "A low liquid current supports droplets and long sliding tones. The sound moves like a landscape imagined rather than directly represented.",
    "<strong>Follow the movement.</strong> Short droplets appear within longer streams, suggesting travel, imagination, and national myth-making.",
    46,
    "flow",
    "Follow the long gliding tones through the low and middle registers. Notice how short, bright droplets appear against the continuous current, creating a sense of movement across an imagined landscape."
  ],
  [
    "The American Renaissance: Transcendentalism",
    "05 / Inner landscape",
    "A radiant harmonic field opens around bright wandering tones and warm low pulses. The environment invites attention rather than demanding it.",
    "<strong>Listen for openness.</strong> Bright particles emerge against a coherent field, suggesting contemplation, nature, and individual perception.",
    65.41,
    "radiance",
    "Give attention to the open upper harmonics and slowly wandering bright tones. Beneath them, warm low pulses provide a gentle point of reference without restricting the movement."
  ],
  [
    "Dark Romanticism and Gothic Fiction",
    "06 / The hidden self",
    "A slowly shifting field becomes a place for uncertainty. Small details seem to emerge from a larger, ambiguous atmosphere.",
    "<strong>Stay with the ambiguity.</strong> A dark, sustained harmonic field is disturbed by unstable resonances and isolated events that seem to surface from within it.",
    55,
    "shadow",
    "Stay close to the low, shadowed frequencies and the slow changes in harmonic colour. Listen for isolated resonances appearing at a distance, sometimes on one side of the stereo field, then dissolving before they can be fully identified. The tension comes from what remains partially concealed."
  ],
  [
    "The Great Visionaries of the 19th Century",
    "07 / Scale and vision",
    "A broad moving drone supports resonant particles crossing the stereo field at their own pace. Individual events inhabit a larger expanse.",
    "<strong>Listen to the distance between events.</strong> The space suggests scale, movement, and epic form without assigning a sound to any single writer.",
    52,
    "expanse",
    "Attend to the wide low-frequency drone as a continuous spatial foundation. Bright resonant particles move across the stereo field at different distances, creating an impression of scale and perspective."
  ],
  [
    "Late Romanticism and the Rise of American Realism",
    "08 / The material world",
    "A stable harmonic current meets resonant, almost metallic objects and springing low pulses. Repetition begins to feel like a system.",
    "<strong>Notice the material texture.</strong> Repeated cycles and resonant objects can suggest the pressures and mechanisms of everyday life.",
    55,
    "machine",
    "Listen for the metallic quality of the middle and upper frequencies. Notice the repeated low pulses and how their regularity begins to organise the surrounding resonances into a mechanical pattern."
  ],
  [
    "From Realism to Naturalism",
    "09 / Tidal machines",
    "Several slow cycles overlap in a wide harmonic field. Low pulses and upper harmonics drift through a space that feels cyclic and impersonal.",
    "<strong>Listen to the cycles.</strong> The sound can suggest environmental forces and repeated mechanisms, leaving interpretation open.",
    55,
    "tide",
    "Focus on the slow recurrence of low-frequency pulses. Above them, listen to the upper harmonics moving at slightly different speeds, producing overlapping cycles that never fully synchronise."
  ],
  [
    "The Lost Generation",
    "10 / After the rupture",
    "A smooth harmonic surface carries restless particles and shifting density. Beneath the calm, the environment never quite settles.",
    "<strong>Listen for inner instability.</strong> The contrast between a continuous bed and unpredictable events offers one reading of disorientation.",
    48,
    "dislocation",
    "Notice the contrast between the smooth sustained background and the restless fragments above it. Pay attention to sudden changes in density, short interruptions, and sounds that seem to drift without reaching a stable position."
  ],
  [
    "The Southern Myth and Modernist Fiction",
    "11 / Time folded inward",
    "Low organic pulses, semi-mechanical resonances, and small high-frequency organisms coexist in overlapping layers.",
    "<strong>Listen across layers.</strong> Repetition and simultaneous events suggest memory, nonlinear time, and different temporal scales.",
    43,
    "layers",
    "Listen simultaneously to the slow organic pulses and the more rigid mechanical resonances. Small high-frequency details appear at different points in the stereo field, creating several overlapping temporal layers."
  ],
  [
    "Literature of Protest and Existentialism",
    "12 / Friction and refusal",
    "A sustained field holds together while random impacts and bright particles interrupt it. The sound lives between continuity and resistance.",
    "<strong>Notice what interrupts the field.</strong> Unpredictable events create tension without dictating a single interpretation.",
    55,
    "tension",
    "Follow the sustained harmonic layer in the lower register. Listen for abrupt mid- and high-frequency impacts that interrupt its continuity, creating a tension between persistence and disruption."
  ],
  [
    "Postmodernism and Contemporary American Literature",
    "13 / Many events at once",
    "A continuous atmosphere is populated by grains, fragments, and floating tones. The environment feels layered, discontinuous, and open-ended.",
    "<strong>Listen to the fragments.</strong> Tiny events coexist without resolving into one central narrative, suggesting multiplicity and unstable boundaries.",
    49,
    "granular",
    "Move your attention between the granular high frequencies, floating mid-range tones, and the continuous background. No single layer remains dominant for long; listen to how fragments coexist without forming a fixed hierarchy."
  ],
  [
    "Exit",
    "14 / Return",
    "The sound opens out again. Low pulses and small bright details remain, leaving room for the listener to return to silence.",
    "<strong>There is no final answer.</strong> The exit is another listening space, allowing the experience to dissolve rather than conclude with explanation.",
    55,
    "release",
    "Return to the low-frequency foundation and listen as the brighter details gradually become more distant. Notice the spaces between events and allow the remaining pulses to lead your attention back towards silence."
  ]
];

const csdFiles = import.meta.glob('../csd/*.csd', {
  query: '?raw',
  import: 'default',
  eager: true
});

const fileForIndex = i =>
  i === 0
    ? 'Composition_Entrance.csd'
    : i === 14
      ? 'Composition_Exit.csd'
      : `Composition_${i - 1}_.csd`;

const $ = s => document.querySelector(s);

let index = 0;
let playing = false;
let csound = null;
let loading = false;
let currentFile = '';
let nav = $('#chapters');

data.forEach((d, i) => {
  let b = document.createElement('button');
  b.className = 'chapter';
  b.innerHTML = `<span class="num">${String(i).padStart(2, '0')}</span><span>${d[0]}</span>`;
  b.onclick = () => select(i);
  nav.appendChild(b);
});

function setStatus(text, active = false) {
  $('#status').textContent = text;
  $('#engineStatus').textContent = text;
  $('#dot').style.background = active ? '#d3a778' : '#6c8d7d';
  $('#engineIndicator').classList.toggle('live', active);
}

async function select(i) {
  const resume = playing;
  index = (i + data.length) % data.length;

  let d = data[index];

  document.querySelectorAll('.chapter').forEach((b, j) => {
    b.classList.toggle('active', j === index);

    if (j === index) {
      b.setAttribute('aria-current', 'page');
    } else {
      b.removeAttribute('aria-current');
    }
  });

  $('#title').textContent = d[0];
  $('#eyebrow').textContent = d[1];
  $('#desc').textContent = d[2];
  $('#long').innerHTML = d[3];

  // Individual listening instructions for each sound space.
  const attentionText = $('#attentionText');
  if (attentionText) {
    attentionText.innerHTML = d[6];
  }

  $('#sectionTitle').textContent = d[0];
  $('#counter').textContent =
    String(index).padStart(2, '0') + ' / 14';

  $('#now').textContent = d[0];
  $('#engineTitle').textContent = d[0];
  $('#engineFile').textContent = fileForIndex(index);

  paint();

  if (resume) await playSelected();
}

async function stop() {
  if (csound) {
    try {
      await csound.stop();
    } catch (e) {
      console.warn('Csound stop:', e);
    }
  }

  playing = false;

  $('#play').textContent = '▶';
  $('#play').setAttribute('aria-label', 'Play sound');

  $('#heroPlay').innerHTML =
    '▶ &nbsp; ' + (index === 0 ? 'Begin listening' : 'Listen to this space');

  setStatus('Sound space ready', false);
}

async function playSelected() {
  if (loading) return;

  loading = true;

  try {
    if (csound) {
      try {
        await csound.stop();
      } catch (e) {}

      try {
        await csound.cleanup();
      } catch (e) {}

      csound = null;
    }

    playing = false;

    const file = fileForIndex(index);
    const key = Object.keys(csdFiles).find(k => k.endsWith('/' + file));

    if (!key) {
      throw new Error('File not found: ' + file);
    }

    setStatus('Loading original Csound composition…', true);
    $('#engineFile').textContent = file;

    if (!csound) {
      csound = await Csound();
    }

    const code = csdFiles[key];

    const compileResult = await csound.compileCSD(code, 1);

    if (typeof compileResult === 'number' && compileResult < 0) {
      throw new Error(
        'Csound could not compile ' + file + ' (code ' + compileResult + ')'
      );
    }

    await csound.setControlChannel(
      'volume',
      Number($('#volume').value)
    );

    console.log(
      'Volume sent to Csound:',
      Number($('#volume').value)
    );

    await csound.start();

    playing = true;

    $('#play').textContent = 'Ⅱ';
    $('#play').setAttribute('aria-label', 'Stop sound');
    $('#heroPlay').innerHTML = 'Ⅱ &nbsp; Stop listening';

    setStatus('Now playing · ' + data[index][0], true);

  } catch (e) {
    console.error(e);

    setStatus(
      'Could not start Csound. ' + (e?.message || e),
      false
    );

    $('#engineFile').textContent =
      'Check the browser console for details';

  } finally {
    loading = false;
  }
}

$('#play').onclick = () => playing ? stop() : playSelected();
$('#heroPlay').onclick = () => playing ? stop() : playSelected();

$('#prev').onclick = () => select(index - 1);
$('#next').onclick = () => select(index + 1);

$('#random').onclick = () =>
  select(Math.floor(Math.random() * data.length));

$('#volume').disabled = false;

$('#volume').oninput = async () => {
  if (csound && playing) {
    const value = Number($('#volume').value);

    await csound.setControlChannel('volume', value);

    console.log('Volume changed to:', value);
  }
};

$('#position').disabled = true;

document.addEventListener('keydown', e => {
  if (/INPUT|BUTTON/.test(e.target.tagName)) return;

  if (e.code === 'Space') {
    e.preventDefault();
    playing ? stop() : playSelected();
  }

  if (e.key === 'ArrowRight') select(index + 1);
  if (e.key === 'ArrowLeft') select(index - 1);
});

const cv = $("#landscape");
const cx = cv.getContext("2d");

let w = 0;
let h = 0;
let phase = 0;

function resize() {
  let r = cv.getBoundingClientRect();
  let d = Math.min(devicePixelRatio || 1, 2);

  w = r.width;
  h = r.height;

  cv.width = w * d;
  cv.height = h * d;

  cx.setTransform(d, 0, 0, d, 0, 0);

  paint();
}

function paint() {
  if (!w || !h) return;

  cx.clearRect(0, 0, w, h);

  for (let l = 0; l < 7; l++) {
    cx.beginPath();

    for (let x = 0; x <= w; x += 3) {
      let y =
        h * .48 +
        Math.sin(x * .009 + l * .55 + phase * .15) * (12 + l * 5) +
        Math.sin(x * .021 + l + phase * .09) * 9 +
        l * 5;

      x ? cx.lineTo(x, y) : cx.moveTo(x, y);
    }

    cx.strokeStyle =
      l % 3 === 0
        ? "rgba(211,167,120,.42)"
        : l % 3 === 1
          ? "rgba(142,182,196,.28)"
          : "rgba(214,218,202,.13)";

    cx.lineWidth = l === 3 ? 1.3 : .7;
    cx.stroke();
  }

  for (let i = 0; i < 70; i++) {
    let x = (i * 83.7 + index * 31) % Math.max(w, 1);
    let y = (Math.sin(i * 12.9 + index) * .5 + .5) * h;

    cx.fillStyle =
      i % 5 === 0
        ? "rgba(211,167,120,.6)"
        : "rgba(208,220,210,.28)";

    cx.fillRect(x, y, i % 5 === 0 ? 2 : 1, i % 5 === 0 ? 2 : 1);
  }
}

function animate() {
  phase += .025;

  if (playing) paint();

  requestAnimationFrame(animate);
}

addEventListener("resize", resize);

resize();
animate();
select(0);
