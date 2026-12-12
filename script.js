const snowCanvas = document.getElementById('snowCanvas');
const sCtx = snowCanvas ? snowCanvas.getContext('2d') : null;
let flakes = [];

function resizeSnow() {
    if (!snowCanvas) return;
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
}

function initFlakes() {
  if (!snowCanvas || !sCtx) return;
  resizeSnow();
  const count = Math.min(75, Math.floor(window.innerWidth / 18));
  flakes = Array.from({ length: count }, () => ({
    x: Math.random() * snowCanvas.width,
    y: Math.random() * snowCanvas.height,
    r: Math.random() * 2.8 + 1.2,
    vy: Math.random() * 1.1 + 0.5,
    vx: Math.random() * 0.6 - 0.3,
    alpha: Math.random() * 0.65 + 0.25
  }));
}

function drawFlakes() {
  if (!snowCanvas || !sCtx) return;
  sCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);

  const surfaceEl = document.getElementById('layer-surface');
  const surfaceBottom = surfaceEl ? surfaceEl.getBoundingClientRect().bottom : window.innerHeight;
  const snowOpacityScale = Math.max(0, Math.min(1, surfaceBottom / (window.innerHeight * 0.85)));

  if (snowOpacityScale > 0.02) {
    for (const f of flakes) {
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.y * 0.015) * 0.3;
      if (f.y > snowCanvas.height + 10) {
        f.y = -10;
        f.x = Math.random() * snowCanvas.width;
      }
      sCtx.beginPath();
      sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      sCtx.fillStyle = `rgba(255, 255, 255, ${f.alpha * snowOpacityScale})`;
      sCtx.fill();
    }
  }
  requestAnimationFrame(drawFlakes);
}

window.addEventListener('resize', resizeSnow);
initFlakes();
drawFlakes();

//depth meter
const meterFill = document.getElementById('meterFill');
const meterReadout = document.getElementById('meterReadout');

function updateDepthMeter() {
  const scrollTop = window.scrollY;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.max(0, Math.min(1, scrollTop / maxScroll));

  if (meterFill) {
    meterFill.style.height = `${Math.max(8, Math.round(progress * 100))}%`;
  }

  if (meterReadout) {
    const meters = Math.round(progress * 3200);
    meterReadout.textContent = meters >= 1000 ? `${(meters / 1000).toFixed(1)}km` : `${meters}m`;
  }
}

window.addEventListener('scroll', updateDepthMeter, { passive: true });
updateDepthMeter();

const ANIMALS = [
  {
    id: 'beluga',
    name: 'Beluga Whale',
    scientific: 'Delphinapterus leucas',
    layer: 'surface',
    depth: '0m - 700m',
    size: '3.5 - 5.5m',
    status: 'Least Concern',
    image: 'beluga.png',
    adaptation: 'No dorsal fin lets it glide right beneath solid sea ice, while flexible neck vertebrae let it turn its head.',
    diet: 'Arctic cod, salmon, capelin, crabs, and seafloor worms.',
    habitat: 'Pack-ice edges, coastal bays, and Arctic estuaries.',
    note: 'Known as "sea canaries" for their wide range of whistles, clicks, and chirps.'
  },
  {
    id: 'emperor-penguin',
    name: 'Emperor Penguin',
    scientific: 'Aptenodytes forsteri',
    layer: 'surface',
    depth: '0m - 500m',
    size: '1.1 - 1.3m',
    status: 'Near Threatened',
    image: 'emperor-penguin.png',
    adaptation: 'Dense overlapping feathers trap warm air next to the skin while oxygen-rich blood supports deep dives.',
    diet: 'Sliverfish, krill, and glacial squid.',
    habitat: 'Sea-ice floes and frigid polar waters.',
    note: 'Can slow its heart rate down during long underwater dives to conserve oxygen.'
  },
  {
    id: 'leopard-seal',
    name: 'Leopard Seal',
    scientific: 'Hydrurga leptonyx',
    layer: 'surface',
    depth: '0m - 300m',
    size: '2.8 - 3.5m',
    status: 'Least Concern',
    image: 'leopard-seal.png',
    adaptation: 'Streamlined body and specialized cheek teeth that sieve krill while sharp canines catch larger prey.',
    diet: 'Krill, fish, squid, and penguins.',
    habitat: 'Drifting ice floes and icy polar coasts.',
    note: 'Solitary hunters with long, resonant underwater calls.',
  },
  {
    id: 'narwhal',
    name: 'Narwhal',
    scientific: 'Monodon monoceros',
    layer: 'twilight',
    depth: '0m - 1,500m',
    size: '4.0 - 5.5m',
    status: 'Least Concern',
    image: 'narwhal.png',
    adaptation: 'Spiral tusk packed with millions of nerve endings senses water temperature, pressure, and salinity.',
    diet: 'Greenland halibut, Arctic cod, squid, and shrimp.',
    habitat: 'Deep Arctic fjords and winter pack-ice leads.',
    note: 'Frequently dives past 1,000 meters into dim polar waters to forage for food.'
  },
  {
    id: 'sea-angel',
    name: 'Arctic Sea Angel',
    scientific: 'Clione limacina',
    layer: 'twilight',
    depth: '10m - 600m',
    size: '3 - 5 cm',
    status: 'Least Concern',
    image: 'sea-angel.png',
    adaptation: 'Flaps wing-like parapodia to "fly" through cold water and stores energy lipids for lean stretches.',
    diet: 'Shelled sea butterflies (pteropods).',
    habitat: 'Cold epipelagic and twilight waters of the Arctic.',
    note: 'Looks delicate and translucent, but uses six hidden hooks when catching prey.'
  },
  {
    id: 'lions-mane',
    name: "Lion's Mane Jelly",
    scientific: 'Cyanea capillata',
    layer: 'twilight',
    depth: '0m - 400m',
    size: 'Bell up to 2m',
    status: 'Least Concern',
    image: 'lions-mane.png',
    adaptation: 'Cold, nutrient-rich polar currents allow individuals to grow much larger than in warmer seas.',
    diet: 'Zooplankton, small fish, and other jellies.',
    habitat: 'Cold northern and polar ocean currents.',
    note: 'Young Arctic cod sometimes shelter among its tentacles for protection.'
  },
  {
    id: 'greenland-shark',
    name: 'Greenland Shark',
    scientific: 'Somniosus microcephalus',
    layer: 'abyss',
    depth: '200m - 2,200m',
    size: '4.0 - 6.4m',
    status: 'Vulnerable',
    image: 'greenland-shark.png',
    adaptation: 'Natural antifreeze compounds and slow metabolism let it thrive in near-freezing deep water.',
    diet: 'Fish, skates, seals, and deep-sea carrion.',
    habitat: 'Deep continental slopes and dark Arctic basins.',
    note: 'Grows very slowly and can live for centuries in cold polar waters.'
  },
  {
    id: 'arctic-eelpout',
    name: 'Deep-Sea Eelpout',
    scientific: 'Lycodes frigidus',
    layer: 'abyss',
    depth: '900m - 3,000m',
    size: '45 - 60 cm',
    status: 'Least Concern',
    image: 'arctic-eelpout.png',
    adaptation: 'Blood antifreeze proteins stop ice crystals from forming inside its body at sub-zero temperatures.',
    diet: 'Benthic amphipods, worms, and small bottom invertebrates.',
    habitat: 'Soft seafloor sediments of the deep Arctic Basin.',
    note: 'Adapted to permanent darkness and high pressure near the polar ocean floor.'
  }
];

function renderAnimalsIntoLayers() {
  const stages = {
    surface: document.querySelector('.animal-stage[data-layer="surface"]'),
    twilight: document.querySelector('.animal-stage[data-layer="twilight"]'),
    abyss: document.querySelector('.animal-stage[data-layer="abyss"]')
  };

  ANIMALS.forEach((animal) => {
    const stage = stages[animal.layer];
    if (!stage) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'animal-cutout';
    btn.dataset.id = animal.id;
    btn.setAttribute('aria-label', `Learn about ${animal.name}`);
    btn.innerHTML = `
      <img src="${animal.image}" alt="${animal.name}" loading="lazy" />
      <span class="animal-nametag">${animal.name}</span>
    `;
    btn.addEventListener('click', () => openAnimalModal(animal.id));
    stage.appendChild(btn);
  });
}

const animalModal = document.getElementById('animalModal');

function openAnimalModal(id) {
  const a = ANIMALS.find((item) => item.id === id);
  if (!a || !animalModal) return;

  document.getElementById('modalImg').src = a.image;
  document.getElementById('modalImg').alt = a.name;
  document.getElementById('modalDepthPill').textContent = `DEPTH: ${a.depth}`;
  document.getElementById('modalTitle').textContent = a.name;
  document.getElementById('modalSci').textContent = a.scientific;
  document.getElementById('modalMeta').textContent = `Size: ${a.size} · Status: ${a.status}`;
  document.getElementById('modalAdapt').textContent = a.adaptation;
  document.getElementById('modalDiet').textContent = a.diet;
  document.getElementById('modalHabitat').textContent = a.habitat;
  document.getElementById('modalNote').textContent = a.note;

  animalModal.classList.remove('hidden');
}

function closeAnimalModal() {
  animalModal?.classList.add('hidden');
}

document.getElementById('closeModalBtn')?.addEventListener('click', closeAnimalModal);
animalModal?.addEventListener('click', (e) => {
  if (e.target === animalModal) closeAnimalModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAnimalModal();
});

const TRIVIA = [
  {
    q: 'What is special about a narwhal’s spiral tusk?',
    options: [
      'It is a tooth packed with millions of sensory nerve endings',
      'It is made of hollow bone used to breathe at the surface',
      'It grows back every spring like deer antlers'
    ],
    correct: 0,
    explain: 'A narwhal tusk is an elongated tooth containing millions of nerve endings that sense water conditions.'
  },
  {
    q: 'Why don’t beluga whales have a tall dorsal fin?',
    options: [
      'So they can swim smoothly right beneath sea ice',
      'Because they stay on the ocean floor',
      'To help them fly out of the water'
    ],
    correct: 0,
    explain: 'Lacking a dorsal fin lets belugas glide directly against the underside of sea ice.'
  },
  {
    q: 'How do deep-sea Arctic fish survive near-freezing water without freezing solid?',
    options: [
      'They wear thick winter coats',
      'They produce antifreeze proteins in their blood and fluids',
      'They only swim in warm springs'
    ],
    correct: 1,
    explain: 'Antifreeze proteins bind to tiny ice crystals and stop them from growing in sub-zero water.'
  },
  {
    q: 'Where do Arctic sea angels live in the water column?',
    options: [
      'In the upper and twilight cold waters of the Arctic',
      'Inside sandy desert reefs',
      'On top of mountain peaks'
    ],
    correct: 0,
    explain: 'Arctic sea angels drift and "fly" through cold surface and twilight waters.'
  },
  {
    q: 'Which shark is famous for living for centuries in cold Arctic and North Atlantic waters?',
    options: [
      'Greenland shark',
      'Hammerhead shark',
      'Whale shark'
    ],
    correct: 0,
    explain: 'Greenland sharks grow very slowly and have lifespans stretching into hundreds of years.'
  }
];

let tIdx = 0;
let tScore = 0;
let tAnswered = false;

function loadTriviaQuestion() {
  const item = TRIVIA[tIdx];
  if (!item) return;
  tAnswered = false;

  document.getElementById('triviaCounter').textContent = `Question ${tIdx + 1} of ${TRIVIA.length}`;
  document.getElementById('triviaScore').textContent = `Score: ${tScore}`;
  document.getElementById('triviaQuestion').textContent = item.q;
  document.getElementById('triviaExplain').classList.add('hidden');
  document.getElementById('triviaNextBtn').classList.add('hidden');

  const optsEl = document.getElementById('triviaOptions');
  optsEl.innerHTML = '';
  item.options.forEach((opt, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'trivia-opt';
    b.textContent = opt;
    b.addEventListener('click', () => chooseTriviaAnswer(i, b));
    optsEl.appendChild(b);
  });
}

function chooseTriviaAnswer(choice, clickedBtn) {
  if (tAnswered) return;
  tAnswered = true;
  const item = TRIVIA[tIdx];
  const allBtns = document.querySelectorAll('.trivia-opt');

  allBtns.forEach((b, i) => {
    b.disabled = true;
    if (i === item.correct) b.classList.add('right');
  });

  if (choice === item.correct) {
    tScore++;
    document.getElementById('triviaScore').textContent = `Score: ${tScore}`;
  } else {
    clickedBtn.classList.add('wrong');
  }

  const explainEl = document.getElementById('triviaExplain');
  explainEl.textContent = item.explain;
  explainEl.classList.remove('hidden');

  const nextBtn = document.getElementById('triviaNextBtn');
  nextBtn.textContent = tIdx === TRIVIA.length - 1 ? 'See Results' : 'Next Question →';
  nextBtn.classList.remove('hidden');
}

document.getElementById('triviaNextBtn')?.addEventListener('click', () => {
  tIdx++;
  if (tIdx >= TRIVIA.length) {
    document.getElementById('triviaQuizBox').classList.add('hidden');
    document.getElementById('triviaDoneBox').classList.remove('hidden');
    document.getElementById('triviaResultText').textContent =
      `You got ${tScore} out of ${TRIVIA.length} right!`;
  } else {
    loadTriviaQuestion();
  }
});

document.getElementById('triviaRestartBtn')?.addEventListener('click', () => {
  tIdx = 0;
  tScore = 0;
  document.getElementById('triviaDoneBox').classList.add('hidden');
  document.getElementById('triviaQuizBox').classList.remove('hidden');
  loadTriviaQuestion();
});

renderAnimalsIntoLayers();
loadTriviaQuestion();
