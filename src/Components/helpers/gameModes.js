// Bungie DestinyActivityModeType values for the Crucible modes the app shows.
const MODE_NAMES = {
  31: "Heavy Metal",
  43: "Iron Banner Control",
  71: "Competitive Clash (3v3)",
  84: "Trials of Osiris",
  89: "Competitive Collision (3v3 Control)",
};

export function getModeName(mode) {
  return MODE_NAMES[mode] ?? `Crucible (mode ${mode})`;
}
