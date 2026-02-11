/**
 * Unit Circle Placement Game
 * Click value from bank, then click empty box to place it
 */

const correctCountEl = document.getElementById('correct-count');
const goalCountEl = document.getElementById('goal-count');
const circleContainer = document.getElementById('circle-container');
const valueBankDegrees = document.getElementById('value-bank-degrees');
const valueBankRadians = document.getElementById('value-bank-radians');
const valueBankCoords = document.getElementById('value-bank-coords');
const buildProgress = document.getElementById('build-progress');
const rewardReveal = document.getElementById('reward-reveal');
const victoryModal = document.getElementById('victory-modal');
const playAgainBtn = document.getElementById('play-again-btn');

const REWARD_MAX_HEIGHT = 320;

const BANK_COORDS = ['1/2', '-1/2', '√3/2', '-√3/2', '√2/2', '-√2/2', '0', '1', '-1'];
const BANK_RADIANS = ['0', 'π/6', 'π/4', 'π/3', 'π/2', '2π/3', '3π/4', '5π/6', 'π', '7π/6', '5π/4', '4π/3', '3π/2', '5π/3', '7π/4', '11π/6'];
const BANK_DEGREES = ['0°', '30°', '45°', '60°', '90°', '120°', '135°', '150°', '180°', '210°', '225°', '240°', '270°', '300°', '315°', '330°', '360°'];
let selectedValue = null;
let gameMode = 'study'; // 'study' | 'completed'

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function initValueBank(mode) {
  const degrees = mode === 'study' ? shuffleArray(BANK_DEGREES) : BANK_DEGREES;
  const radians = mode === 'study' ? shuffleArray(BANK_RADIANS) : BANK_RADIANS;
  const coords = mode === 'study' ? shuffleArray(BANK_COORDS) : BANK_COORDS;

  function addChips(container, values, disabled) {
    container.innerHTML = '';
    values.forEach(val => {
      const chip = document.createElement('button');
      chip.className = 'value-chip';
      chip.textContent = val;
      chip.dataset.value = val;
      if (!disabled) chip.addEventListener('click', () => selectValue(chip));
      if (disabled) chip.disabled = true;
      container.appendChild(chip);
    });
  }
  const isCompleted = mode === 'completed';
  addChips(valueBankDegrees, degrees, isCompleted);
  addChips(valueBankRadians, radians, isCompleted);
  addChips(valueBankCoords, coords, isCompleted);
}

function selectValue(chip) {
  document.querySelectorAll('.value-chip').forEach(c => c.classList.remove('selected'));
  chip.classList.add('selected');
  selectedValue = chip.dataset.value;
}

function handleSlotClick(e) {
  if (gameMode === 'completed') return;
  const slot = e.target.closest('.value-slot');
  if (!slot || slot.classList.contains('filled')) return;
  if (!selectedValue) return;

  const index = parseInt(slot.dataset.index, 10);
  const type = slot.dataset.type;

  const expected = getExpectedValue(index, type);

  if (valuesEqual(expected, selectedValue, type)) {
    fillSlot(circleContainer, index, type, selectedValue);
    const filled = getFilledCount(circleContainer);
    correctCountEl.textContent = filled;
    buildProgress.style.width = `${(filled / 65) * 100}%`;

    // Reveal reward image from bottom up
    const progress = filled / 65;
    if (rewardReveal) rewardReveal.style.height = `${REWARD_MAX_HEIGHT * progress}px`;

    if (isComplete(circleContainer)) {
      setTimeout(() => victoryModal.classList.add('show'), 500);
    }
  } else {
    slot.classList.add('wrong-attempt');
    setTimeout(() => slot.classList.remove('wrong-attempt'), 400);
  }
}

function setupSlotListeners() {
  circleContainer.addEventListener('click', handleSlotClick);
}

function prefillCompletedCircle() {
  fillSlot(circleContainer, 0, 'deg', '0°');
  fillSlot(circleContainer, 0, 'deg360', '360°');
  for (let i = 0; i < 16; i++) {
    fillSlot(circleContainer, i, 'rad', getExpectedValue(i, 'rad'));
    fillSlot(circleContainer, i, 'cos', getExpectedValue(i, 'cos'));
    fillSlot(circleContainer, i, 'sin', getExpectedValue(i, 'sin'));
  }
  for (let i = 1; i < 16; i++) {
    fillSlot(circleContainer, i, 'deg', getExpectedValue(i, 'deg'));
  }
}

function switchMode(mode) {
  gameMode = mode;
  selectedValue = null;
  document.querySelectorAll('.value-chip').forEach(c => c.classList.remove('selected'));
  victoryModal.classList.remove('show');
  initCircle(circleContainer);
  initValueBank(mode);

  if (mode === 'completed') {
    prefillCompletedCircle();
    correctCountEl.textContent = '65';
    buildProgress.style.width = '100%';
    if (rewardReveal) rewardReveal.style.height = `${REWARD_MAX_HEIGHT}px`;
  } else {
    correctCountEl.textContent = '0';
    buildProgress.style.width = '0%';
    if (rewardReveal) rewardReveal.style.height = '0px';
  }
}

function resetGame() {
  selectedValue = null;
  document.querySelectorAll('.value-chip').forEach(c => c.classList.remove('selected'));
  correctCountEl.textContent = '0';
  goalCountEl.textContent = '65';
  victoryModal.classList.remove('show');
  initCircle(circleContainer);
  initValueBank(gameMode);
  buildProgress.style.width = '0%';
  if (rewardReveal) rewardReveal.style.height = '0px';
  setupSlotListeners();
}

playAgainBtn.addEventListener('click', resetGame);

// Mode toggle
document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.mode;
    if (mode === gameMode) return;
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    switchMode(mode);
  });
});

// Initialize
initCircle(circleContainer);
initValueBank('study');
goalCountEl.textContent = '65';
if (rewardReveal) rewardReveal.style.height = '0px';
setupSlotListeners();
