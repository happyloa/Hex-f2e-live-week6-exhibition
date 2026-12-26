<script setup lang="ts">
import { exhibitionPath, type Exhibition } from "~/data/exhibitions";
defineProps<{ exhibition: Exhibition }>();
</script>

<template>
  <NuxtLink
    class="group block no-underline"
    :to="exhibitionPath(exhibition.id)"
    draggable="false"
  >
    <ExhibitImage
      class="aspect-square w-full border-divider object-cover md:border"
      :class="{
        'object-[9%_50%] md:object-[35%_50%]': exhibition.image === 'museum',
      }"
      :name="exhibition.image"
      :alt="exhibition.alt"
      sizes="(min-width: 768px) 350px, calc(100vw - 30px)"
      draggable="false"
    />
    <h3
      class="pt-2 text-xl/[1.5] font-bold group-hover:text-brand group-hover:underline md:pt-1"
    >
      {{ exhibition.title }}
    </h3>
    <p class="mt-1 font-roboto text-xl/[1.5]">${{ exhibition.price }}</p>
  </NuxtLink>
</template>
