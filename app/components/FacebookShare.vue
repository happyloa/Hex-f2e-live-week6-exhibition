<script setup lang="ts">
import { facebookShareUrl, type Exhibition } from "~/data/exhibitions";
defineProps<{ exhibition: Exhibition }>();
</script>

<template>
  <a
    class="shrink-0 text-ink hover:text-accent"
    :href="facebookShareUrl(exhibition.id)"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="`分享到 Facebook：${exhibition.title}（開啟新分頁）`"
  >
    <MaterialIcon name="facebook" />
  </a>
</template>
