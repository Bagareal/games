// Ponte sulla Lava
import { path, gang } from './path.js';
import { VOLCANO } from './themes.js';
export default {
  id: 'volcano2',
  world: 'volcano',
  name: { it: 'Ponte sulla Lava', en: 'Lava Bridge', fr: 'Le Pont de Lave' },
  points: path([[250], [110, 70], [200], [110, -100], [130], [110, -60], [280], [110, 100], [110], [110, 60], [260], [110, -90], [150], [110, 70], [240], [110, -60], [320]]),
  width: 13.5,
  finishFromEnd: 90,
  ...VOLCANO,
  bridges: [[0.24, 0.31], [0.62, 0.69]],
  jumps: [0.46, 0.86],
  lake: { from: 0.5, to: 0.6, side: -1 },
  things: [['rock', 0.12, -3.2, { fall: true }], ['rock', 0.18, 3.2, { fall: true }], ['rock', 0.37, 0, { fall: true }], ['rock', 0.55, 3.2, { fall: true }], ['rock', 0.74, -3.2, { fall: true }], ['rock', 0.8, 2, { fall: true }], ['rock', 0.93, -2, { fall: true }]],
  k: 1.61,
  get rivals() { return gang(this.k, ['cometa', 'falco', 'saetta', 'toro', 'cometa']); },
  pay: 10,
};
