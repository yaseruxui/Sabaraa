// Picks the ep01 approved poses used in episode 02 and returns {defs, poses} for the page.
const path = require('path');
const { character } = require(path.join(__dirname, '..', 'engine', 'poselib.js'));
const C = 'characters/';
const PICK = {
  egg_nervous: ['egg/egg_poses.svg', 0], egg_shock: ['egg/egg_poses.svg', 4], egg_sad: ['egg/egg_poses.svg', 7],
  egg_jump: ['egg/egg_poses.svg', 2], egg_awe: ['egg/egg_poses_ep01.svg', 0], egg_angry: ['egg/egg_poses.svg', 6],
  fal_chill: ['falafel/falafel_poses.svg', 0], fal_shock: ['falafel/falafel_poses.svg', 4], fal_sad: ['falafel/falafel_poses.svg', 7],
  fal_proud: ['falafel/falafel_poses.svg', 6], fal_hide: ['falafel/falafel_poses.svg', 3],
  ice_shy: ['ice/ice_poses.svg', 0], ice_melt: ['ice/ice_poses_extra.svg', 1], ice_puddle: ['ice/ice_poses_ep01.svg', 0],
  spr_rub: ['spray/spray_poses.svg', 0], spr_sneak: ['spray/spray_poses.svg', 1], spr_plan: ['spray/spray_poses.svg', 4],
  spr_proud: ['spray/spray_poses.svg', 5], spr_whisper: ['spray/spray_poses_ep01.svg', 0],
  cac_stand: ['cactus/cactus_poses.svg', 0], cac_point: ['cactus/cactus_poses.svg', 5], cac_arms: ['cactus/cactus_poses.svg', 6],
  cac_shrug: ['cactus/cactus_poses.svg', 7], cac_think: ['cactus/cactus_poses.svg', 8], cac_jump: ['cactus/cactus_poses.svg', 3],
  cac_sip: ['cactus/cactus_poses_sec4.svg', 0], cac_phone: ['cactus/cactus_poses_ep01.svg', 9], cac_sit: ['cactus/cactus_poses.svg', 4],
};
function build() {
  const chars = {}, poses = {}; let defs = '', n = 0;
  for (const [key, [file, i]] of Object.entries(PICK)) {
    const f = C + file;
    if (!chars[f]) { chars[f] = character('p' + (n++), f); defs += chars[f].defs; }
    poses[key] = chars[f].pose(f, i);
  }
  return { defs, poses };
}
module.exports = { build };
