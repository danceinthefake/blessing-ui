<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessAchievements,
    BlessActivityFeed,
    BlessAlert,
    BlessHeatmapCalendar,
    BlessPortfolioGrid,
    BlessProfileCard,
    BlessTabs,
    BlessText,
  } from "blessing-ui";
  import { mockProfileApi } from "./api";
  import { useProfile } from "./useProfile.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const profileApi = useProfile(mockProfileApi, "rina");
  const now = Date.UTC(2026, 10, 22, 12);
  const tabs = [
    { value: "works", label: "Works" },
    { value: "activity", label: "Activity" },
    { value: "badges", label: "Badges" },
  ];
  let tab = $state("works");
</script>

{#if profileApi.profile}
  <div class="profile">
    <BlessProfileCard
      bind:following={profileApi.following}
      name={profileApi.profile.name}
      handle={`@${profileApi.profile.handle}`}
      avatar={profileApi.profile.avatar}
      cover={profileApi.profile.cover}
      bio={profileApi.profile.bio}
      stats={profileApi.stats}
      followable
      locale="en-US"
      class="profile__card"
    />
    <div class="profile__main">
      {#if profileApi.error}
        <BlessAlert color="danger">{profileApi.error}</BlessAlert>
      {/if}
      <section aria-labelledby="profile-year" class="profile__year">
        <BlessText id="profile-year" as="h2" size="sm" weight="bold">The last year</BlessText>
        <BlessHeatmapCalendar
          data={profileApi.contributions}
          end="2026-11-22"
          weeks={52}
          weekStart={1}
          unit="post"
          legend
          label="Posts per day"
          locale="en-US"
        />
      </section>
      <BlessTabs bind:value={tab} {tabs} label="Profile sections">
        {#snippet children({ tab: t })}
          {#if t.value === "works"}
            <BlessPortfolioGrid works={profileApi.works} />
          {:else if t.value === "activity"}
            <BlessActivityFeed events={profileApi.activity} {now} locale="en-US" />
          {:else}
            <BlessAchievements achievements={profileApi.achievements} />
          {/if}
        {/snippet}
      </BlessTabs>
    </div>
  </div>
{/if}

<style>
  .profile {
    display: grid;
    grid-template-columns: minmax(0, 18rem) minmax(0, 1fr);
    gap: var(--bless-space-8);
    align-items: start;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .profile__main {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--bless-space-6);
  }
  .profile__year {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--bless-space-3);
  }
  @media (max-width: 760px) {
    .profile {
      grid-template-columns: minmax(0, 1fr);
      padding-inline: var(--bless-space-4);
    }
  }
</style>
