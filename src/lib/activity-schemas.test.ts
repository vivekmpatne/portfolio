// @ts-expect-error — bun:test types are not shipped in this project
import { expect, test } from "bun:test";
import { profile } from "../data/profile";
import { links } from "../data/links";
import { leetcodeInput } from "./activity-schemas";
import { feedInput } from "./feed-schemas";

test("LeetCode handles and links consistently use showyourid", () => {
  expect(profile.codingProfiles.leetcode.username).toBe("showyourid");
  expect(profile.handles.leetcode).toBe("showyourid");
  expect(profile.codingProfiles.leetcode.url).toBe("https://leetcode.com/u/showyourid/");
  expect(links.leetcode).toBe("https://leetcode.com/u/showyourid");
});

test("activity validation accepts showyourid and rejects the rolled-back username", () => {
  expect(leetcodeInput.safeParse({ username: "showyourid", year: 2026 }).success).toBe(true);
  expect(leetcodeInput.safeParse({ username: "NaSeDiSA", year: 2026 }).success).toBe(false);
});

test("live feed validation accepts showyourid and rejects the rolled-back username", () => {
  const handles = { github: "vivekmpatne", codeforces: "vivekpatnem" };
  expect(feedInput.safeParse({ ...handles, leetcode: "showyourid" }).success).toBe(true);
  expect(feedInput.safeParse({ ...handles, leetcode: "NaSeDiSA" }).success).toBe(false);
});