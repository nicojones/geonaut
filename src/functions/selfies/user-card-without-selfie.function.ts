import { ISelfie } from "@/types";

/**
 * A search hit for a user whose selfies the viewer can't see: no photo, just who they are.
 * `SelfieCard` draws anything with an empty `hash` as a user card.
 */
export const userCardWithoutSelfie = (user: { id: number; username: string; name: string; }): ISelfie => ({
  id: -user.id,
  user_id: user.id,
  username: user.username,
  name: user.name,
  hash: "",
  active_hash: "",
  title: user.name || user.username,
  short_desc: "",
  long_desc: "",
  selfie_place: "",
  selfie_date: "",
  added_on: "",
  edited_on: "",
  icon: "",
  lat: 0,
  lng: 0,
  lc_brightness: 255,
  lc_color: "",
  me_brightness: 255,
  me_color: "",
  love: 0,
  loves: 0,
  possessive: "",
  selfietype_id: 1,
  type: "selfie",
  coauthors: [],
});

export const isUserCardWithoutSelfie = (selfie: Pick<ISelfie, "hash">): boolean => !selfie.hash;
