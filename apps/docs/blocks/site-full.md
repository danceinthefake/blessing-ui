---
layout: page
navbar: false
sidebar: false
aside: false
footer: false
title: Full site
---

<Site :back="withBase('/blocks/')" />

<script setup>
import Site from "../.vitepress/islands/SiteFull.svelte?island";
</script>
