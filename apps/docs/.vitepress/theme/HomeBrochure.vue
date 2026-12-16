<template>
  <Brochure :lang="lang ?? 'en'" :base="site.base" />
</template>

<script setup lang="ts">
// The home page is a Svelte island: islands/HomeBrochure.svelte.
import { useData } from "vitepress";
import Brochure from "../islands/HomeBrochure.svelte?island";

defineProps<{ lang?: "en" | "id" }>();
const { site } = useData();
</script>
