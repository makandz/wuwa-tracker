import { getTrackedCharacterRouteSegment } from "./domain";
import type { TrackedCharacter, WeaponInventoryItem } from "./types";

export function getCharacterHref(
  character: TrackedCharacter,
  characters: TrackedCharacter[],
) {
  return `/characters/${encodeURIComponent(
    getTrackedCharacterRouteSegment(character, characters),
  )}`;
}

export function hasTrackerData(
  characters: TrackedCharacter[],
  weaponInventory: WeaponInventoryItem[],
) {
  return characters.length > 0 || weaponInventory.length > 0;
}
