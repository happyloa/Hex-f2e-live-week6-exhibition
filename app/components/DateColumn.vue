<script setup lang="ts">
import { dayMonth, type Exhibition } from "~/data/exhibitions";
defineProps<{ exhibition: Exhibition }>();
</script>

<template>
  <p class="font-roboto text-xl/[1.5] font-bold">
    <span class="block w-min">{{ dayMonth(exhibition.start) }}</span>
    <span class="block" aria-hidden="true">|</span>
    <span class="block w-min">{{ dayMonth(exhibition.end) }}</span>
  </p>
</template>
