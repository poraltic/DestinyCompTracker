import { describe, expect, it } from "vitest";
import { COMPETITIVE_RANK_HASH, parseCompetitiveRank } from "./competitiveRank";
import rankLevels from "./rankLevels";

const steps = rankLevels.Response.steps;

function profile({ stepIndex = 0, currentProgress = 0, characterIds = ["c1"] } = {}) {
  return {
    profile: { data: { characterIds } },
    characterProgressions: {
      data: {
        c1: { progressions: { [COMPETITIVE_RANK_HASH]: { stepIndex, currentProgress } } },
      },
    },
  };
}

describe("parseCompetitiveRank", () => {
  it("maps the step index to the division name and full icon URL", () => {
    const silverII = steps.findIndex((s) => s.stepName === "Silver II");
    expect(parseCompetitiveRank(profile({ stepIndex: silverII, currentProgress: 1234 }))).toEqual({
      progress: 1234,
      rankDivision: "Silver II",
      rankIconSrc: `https://www.bungie.net${steps[silverII].icon}`,
    });
  });

  it("reads the first character's progression", () => {
    const response = profile({ stepIndex: 1, characterIds: ["c1", "c2"] });
    expect(parseCompetitiveRank(response).rankDivision).toBe(steps[1].stepName);
  });

  it("treats a profile without progressions as private", () => {
    expect(parseCompetitiveRank({ profile: { data: { characterIds: ["c1"] } }, characterProgressions: {} })).toEqual({
      progress: "private",
      rankDivision: "",
      isPublic: false,
    });
    expect(parseCompetitiveRank(undefined).isPublic).toBe(false);
  });

  it("returns null instead of throwing when the data is incomplete", () => {
    expect(parseCompetitiveRank(profile({ stepIndex: steps.length + 5 }))).toBeNull();
    expect(parseCompetitiveRank(profile({ characterIds: [] }))).toBeNull();
    const noRank = profile();
    delete noRank.characterProgressions.data.c1.progressions[COMPETITIVE_RANK_HASH];
    expect(parseCompetitiveRank(noRank)).toBeNull();
  });
});
