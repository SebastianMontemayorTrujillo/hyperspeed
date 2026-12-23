// Pip positions in a 3x3 grid (row: 1..3, col: 1..3)
const DICE_PIP_MAP = {
  1: [[2, 2]],
  2: [[1, 1], [3, 3]],
  3: [[1, 1], [2, 2], [3, 3]],
  4: [[1, 1], [1, 3], [3, 1], [3, 3]],
  5: [[1, 1], [1, 3], [2, 2], [3, 1], [3, 3]],
  6: [[1, 1], [2, 1], [3, 1], [1, 3], [2, 3], [3, 3]]
};

// Adapted from BlitzCount's renderFruitDiceGrid. The pattern stays visible while counting.
function renderFruitDiceGrid(value) {
  return '<span class="fruit-grid">' + DICE_PIP_MAP[value].map(([row, column]) =>
    '<span style="grid-area:' + row + '/' + column + '">' + art('berry') + '</span>'
  ).join('') + '</span>';
}
