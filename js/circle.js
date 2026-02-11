/**
 * Unit Circle with placement boxes
 * Layout: angles (degrees) INSIDE, radians CLOSE, coordinates OUTSIDE
 */

const CIRCLE_SIZE = 960;
const CENTER = CIRCLE_SIZE / 2;
const RADIUS = 360;

// Radii for each layer - SPREAD WIDE to prevent overlap (was the main issue)
const RADIUS_ANGLES = RADIUS - 140;  // Well inside - degrees
const RADIUS_RADIANS = RADIUS + 5;   // At circle edge - radians
const RADIUS_COORDS = RADIUS + 80;   // Well outside - coordinates (kept in for no cutoff)

// Position index -> angle in degrees (for placement)
const POSITION_DEGREES = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];

const SEGMENT_ANGLES = [
  '0', 'π/6', 'π/4', 'π/3', 'π/2', '2π/3', '3π/4', '5π/6', 'π',
  '7π/6', '5π/4', '4π/3', '3π/2', '5π/3', '7π/4', '11π/6'
];

const SEGMENT_DEGREES = [
  '0°', '30°', '45°', '60°', '90°', '120°', '135°', '150°', '180°',
  '210°', '225°', '240°', '270°', '300°', '315°', '330°'
];

function degToRad(deg) {
  return (deg * Math.PI) / 180;
}

function getPositionXY(deg, radius) {
  const rad = degToRad(deg);
  return {
    x: CENTER + radius * Math.cos(rad),
    y: CENTER - radius * Math.sin(rad)
  };
}

function initCircle(container) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', `0 0 ${CIRCLE_SIZE} ${CIRCLE_SIZE}`);
  svg.setAttribute('class', 'unit-circle-svg');

  // Circle outline
  const bgCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  bgCircle.setAttribute('cx', CENTER);
  bgCircle.setAttribute('cy', CENTER);
  bgCircle.setAttribute('r', RADIUS);
  bgCircle.setAttribute('class', 'circle-outline');
  svg.appendChild(bgCircle);

  // Axes
  const hLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  hLine.setAttribute('x1', CENTER - RADIUS);
  hLine.setAttribute('y1', CENTER);
  hLine.setAttribute('x2', CENTER + RADIUS);
  hLine.setAttribute('y2', CENTER);
  hLine.setAttribute('class', 'circle-axis');
  svg.appendChild(hLine);

  const vLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  vLine.setAttribute('x1', CENTER);
  vLine.setAttribute('y1', CENTER - RADIUS);
  vLine.setAttribute('x2', CENTER);
  vLine.setAttribute('y2', CENTER + RADIUS);
  vLine.setAttribute('class', 'circle-axis');
  svg.appendChild(vLine);

  const boxesContainer = document.createElement('div');
  boxesContainer.className = 'coordinate-boxes';

  for (let i = 0; i < 16; i++) {
    const deg = POSITION_DEGREES[i];

    // 1. Angles (degrees) - INSIDE the circle
    const anglePos = getPositionXY(deg, RADIUS_ANGLES);
    if (i === 0) {
      // 0° and 360° share the same point - two boxes side by side
      const offset = 28;
      const pos0 = { x: anglePos.x - offset, y: anglePos.y };
      const pos360 = { x: anglePos.x + offset, y: anglePos.y };
      boxesContainer.appendChild(createSlotBox(pos0, 0, 'deg'));
      boxesContainer.appendChild(createSlotBox(pos360, 0, 'deg360'));
    } else {
      const angleBox = createSlotBox(anglePos, i, 'deg');
      boxesContainer.appendChild(angleBox);
    }

    // 2. Radians - CLOSE to circle
    const radPos = getPositionXY(deg, RADIUS_RADIANS);
    const radBox = createSlotBox(radPos, i, 'rad');
    boxesContainer.appendChild(radBox);

    // 3. Coordinates - OUTSIDE (cos, sin as one group)
    const coordPos = getPositionXY(deg, RADIUS_COORDS);
    const coordGroup = createCoordGroup(coordPos, i);
    boxesContainer.appendChild(coordGroup);
  }

  const circleWrapper = document.createElement('div');
  circleWrapper.className = 'circle-svg-wrapper';
  circleWrapper.appendChild(svg);
  circleWrapper.appendChild(boxesContainer);

  container.innerHTML = '';
  container.appendChild(circleWrapper);
}

function createSlotBox(pos, index, type) {
  const box = document.createElement('div');
  box.className = 'value-slot slot-single';
  box.style.left = `${(pos.x / CIRCLE_SIZE) * 100}%`;
  box.style.top = `${(pos.y / CIRCLE_SIZE) * 100}%`;
  box.dataset.index = index;
  box.dataset.type = type;
  box.appendChild(document.createElement('span'));
  return box;
}

function createCoordGroup(pos, index) {
  const group = document.createElement('div');
  group.className = 'coord-group';
  group.style.left = `${(pos.x / CIRCLE_SIZE) * 100}%`;
  group.style.top = `${(pos.y / CIRCLE_SIZE) * 100}%`;

  const inner = document.createElement('div');
  inner.className = 'coords-display';

  const openParen = document.createElement('span');
  openParen.className = 'coord-paren';
  openParen.textContent = '(';
  inner.appendChild(openParen);

  const xBox = document.createElement('div');
  xBox.className = 'value-slot';
  xBox.dataset.index = index;
  xBox.dataset.type = 'cos';
  xBox.appendChild(document.createElement('span'));
  inner.appendChild(xBox);

  const comma = document.createElement('span');
  comma.className = 'coord-paren';
  comma.textContent = ',';
  inner.appendChild(comma);

  const yBox = document.createElement('div');
  yBox.className = 'value-slot';
  yBox.dataset.index = index;
  yBox.dataset.type = 'sin';
  yBox.appendChild(document.createElement('span'));
  inner.appendChild(yBox);

  const closeParen = document.createElement('span');
  closeParen.className = 'coord-paren';
  closeParen.textContent = ')';
  inner.appendChild(closeParen);

  group.appendChild(inner);
  return group;
}

function getExpectedValue(index, type) {
  if (type === 'deg') return SEGMENT_DEGREES[index];
  if (type === 'deg360') return '360°';
  if (type === 'rad') return SEGMENT_ANGLES[index];
  const angleData = getAngleDataForSegment(index);
  return angleData[type];
}

function fillSlot(container, index, type, value) {
  const slot = container.querySelector(`.value-slot[data-index="${index}"][data-type="${type}"]`);
  if (slot) {
    const span = slot.querySelector('span');
    if (span) {
      span.textContent = formatValue(value);
      span.className = 'filled-value';
    }
    slot.classList.add('filled');
    slot.classList.add('just-filled');
    setTimeout(() => slot.classList.remove('just-filled'), 400);
  }
}

function formatValue(val) {
  if (val === 0 || val === 1 || val === -1) return String(val);
  return String(val);
}

function getAngleDataForSegment(index) {
  const radKey = SEGMENT_ANGLES[index];
  return SPECIAL_ANGLES.find(a => String(a.rad) === radKey) || SPECIAL_ANGLES[0];
}

function getFilledCount(container) {
  const filled = container.querySelectorAll('.value-slot.filled');
  return filled.length;
}

function isComplete(container) {
  return getFilledCount(container) === 65; // 16×4 + 1 extra deg (0° + 360°)
}
