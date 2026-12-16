import { onMount } from "svelte";
import type { BlessAchievement, BlessActivity, BlessWork } from "blessing-ui";
import type { Profile, ProfileApi } from "./api";

/** a profile with its tabs, and Follow that shows at once and undoes itself when the server refuses */
export function useProfile(api: ProfileApi, handle: string) {
  let profile = $state<Profile>();
  let works = $state<BlessWork[]>([]);
  let activity = $state<BlessActivity[]>([]);
  let achievements = $state<BlessAchievement[]>([]);
  let contributions = $state<Record<string, number>>({});
  onMount(async () => {
    [profile, works, activity, achievements, contributions] = await Promise.all([
      api.profile(handle),
      api.works(handle),
      api.activity(handle),
      api.achievements(handle),
      api.contributions(handle),
    ]);
  });

  let error = $state("");
  async function follow(on: boolean) {
    const p = profile!;
    error = "";
    p.followedByMe = on;
    p.followers += on ? 1 : -1;
    try {
      await api.follow(handle, on);
    } catch {
      p.followedByMe = !on;
      p.followers += on ? -1 : 1;
      error = on
        ? `Could not follow ${p.name}. Try again.`
        : `Could not unfollow ${p.name}. Try again.`;
    }
  }
  const stats = $derived(
    profile
      ? [
          { label: "Works", value: profile.works },
          { label: "Followers", value: profile.followers },
          { label: "Following", value: profile.following },
        ]
      : [],
  );

  return {
    get profile() {
      return profile;
    },
    set profile(v) {
      profile = v;
    },
    get works() {
      return works;
    },
    set works(v) {
      works = v;
    },
    get activity() {
      return activity;
    },
    set activity(v) {
      activity = v;
    },
    get achievements() {
      return achievements;
    },
    set achievements(v) {
      achievements = v;
    },
    get contributions() {
      return contributions;
    },
    set contributions(v) {
      contributions = v;
    },
    get following() {
      return !!profile?.followedByMe;
    },
    set following(on: boolean) {
      if (profile) void follow(on);
    },
    get error() {
      return error;
    },
    set error(v) {
      error = v;
    },
    get stats() {
      return stats;
    },
  };
}
