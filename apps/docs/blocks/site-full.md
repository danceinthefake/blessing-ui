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
import { withBase } from "vitepress";
import Site from "../.vitepress/islands/SiteFull.svelte?island";
</script>
