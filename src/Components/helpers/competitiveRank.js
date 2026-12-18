import rankLevels from "./rankLevels";

// Progression hash for the Competitive division in the Bungie manifest.
export const COMPETITIVE_RANK_HASH = "3696598664";

const PRIVATE = { progress: "private", rankDivision: "", isPublic: false };

/**
 * Turn a Destiny2.GetProfile response (components=CharacterProgressions,Profiles)
 * into the player's competitive division.
 *
 * Returns the private marker when the profile hides its progressions, and
 * null when the response is missing the data we need, so callers never crash
 * on an unexpected shape.
 */
export function parseCompetitiveRank(response, steps = rankLevels.Response.steps) {
  const progressions = response?.characterProgressions?.data;
  if (!progressions) {
    return PRIVATE;
  }
  const characterId = response?.profile?.data?.characterIds?.[0];
  const rank = progressions[characterId]?.progressions?.[COMPETITIVE_RANK_HASH];
  const step = rank ? steps[rank.stepIndex] : undefined;
  if (!step) {
    return null;
  }
  return {
    progress: rank.currentProgress,
    rankDivision: step.stepName,
    rankIconSrc: `https://www.bungie.net${step.icon}`,
  };
}
