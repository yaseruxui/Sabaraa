// Puts the episode cover in front of promo04_scene.js as a data URL -> promo04.js (built with the ep03 tools like thumb04.js).
const fs = require('fs'), path = require('path');
const img = fs.readFileSync(path.join(__dirname, 'thumbnail.jpg')).toString('base64');
fs.writeFileSync(path.join(__dirname, 'promo04.js'), `const THUMB='data:image/jpeg;base64,${img}';\n` + fs.readFileSync(path.join(__dirname, 'promo04_scene.js'), 'utf8'));
