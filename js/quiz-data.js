/**
 * Unit Circle Quiz Data
 * Special angles in radians with their sin, cos, tan values
 */

const SPECIAL_ANGLES = [
  { rad: 0, deg: 0, sin: 0, cos: 1, tan: 0 },
  { rad: 'π/6', deg: 30, sin: '1/2', cos: '√3/2', tan: '√3/3' },
  { rad: 'π/4', deg: 45, sin: '√2/2', cos: '√2/2', tan: 1 },
  { rad: 'π/3', deg: 60, sin: '√3/2', cos: '1/2', tan: '√3' },
  { rad: 'π/2', deg: 90, sin: 1, cos: 0, tan: 'undef' },
  { rad: '2π/3', deg: 120, sin: '√3/2', cos: '-1/2', tan: '-√3' },
  { rad: '3π/4', deg: 135, sin: '√2/2', cos: '-√2/2', tan: -1 },
  { rad: '5π/6', deg: 150, sin: '1/2', cos: '-√3/2', tan: '-√3/3' },
  { rad: 'π', deg: 180, sin: 0, cos: -1, tan: 0 },
  { rad: '7π/6', deg: 210, sin: '-1/2', cos: '-√3/2', tan: '√3/3' },
  { rad: '5π/4', deg: 225, sin: '-√2/2', cos: '-√2/2', tan: 1 },
  { rad: '4π/3', deg: 240, sin: '-√3/2', cos: '-1/2', tan: '√3' },
  { rad: '3π/2', deg: 270, sin: -1, cos: 0, tan: 'undef' },
  { rad: '5π/3', deg: 300, sin: '-√3/2', cos: '1/2', tan: '-√3' },
  { rad: '7π/4', deg: 315, sin: '-√2/2', cos: '√2/2', tan: -1 },
  { rad: '11π/6', deg: 330, sin: '-1/2', cos: '√3/2', tan: '-√3/3' },
  { rad: '2π', deg: 360, sin: 0, cos: 1, tan: 0 },
];

// Normalize display values for comparison (handle various ways users might input)
const VALUE_ALIASES = {
  '1/2': ['1/2', '0.5', '½'],
  '-1/2': ['-1/2', '-0.5', '-½'],
  '√3/2': ['√3/2', 'sqrt(3)/2', '(√3)/2'],
  '-√3/2': ['-√3/2', '-sqrt(3)/2'],
  '√2/2': ['√2/2', 'sqrt(2)/2', '(√2)/2'],
  '-√2/2': ['-√2/2', '-sqrt(2)/2'],
  '√3/3': ['√3/3', 'sqrt(3)/3'],
  '-√3/3': ['-√3/3', '-sqrt(3)/3'],
  '√3': ['√3', 'sqrt(3)'],
  '-√3': ['-√3', '-sqrt(3)'],
  'undef': ['undef', 'undefined', '∞', 'undefined'],
};

function normalizeValue(val) {
  if (val === 0 || val === 1 || val === -1) return String(val);
  return String(val).trim();
}

function valuesEqual(correct, user, slotType) {
  const c = String(correct).trim();
  const u = String(user).trim();

  // Reject degree values (e.g. "0°") in non-degree slots - they never match radians/coords
  if (slotType && slotType !== 'deg' && slotType !== 'deg360' && u.includes('°')) return false;

  if (c === u) return true;
  if (VALUE_ALIASES[c] && VALUE_ALIASES[c].includes(u)) return true;
  // Degree format: only allow "30°" ↔ "30" when the EXPECTED value is a degree
  if (c.includes('°') && c.replace('°', '') === u.replace('°', '')) return true;
  return false;
}
