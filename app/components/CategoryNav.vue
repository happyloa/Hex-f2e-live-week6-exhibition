<script setup lang="ts">
import { categories } from "~/data/exhibitions";
const emit = defineEmits<{ select: [] }>();
const route = useRoute();
const active = computed(() =>
  route.path === "/exhibitions" ? route.query.category : undefined,
);
</script>

<template>
  <nav class="border-b border-divider" aria-label="展覽分類">
    <ul
      class="scrollbar-branded flex list-none gap-[18px] overflow-x-auto px-gutter-mobile [justify-content:safe_center]"
    >
      <li v-for="category in categories" :key="category.id">
        <NuxtLink
          class="group block w-[65px] pt-3.5 pb-[9px] text-center whitespace-nowrap text-muted no-underline focus-visible:-outline-offset-3 md:pt-[13px]"
          :to="{ path: '/exhibitions', query: { category: category.id } }"
          :aria-current="active === category.id ? 'page' : undefined"
          @click="emit('select')"
        >
          <span
            class="block border-b border-transparent pb-[3px] transition-colors duration-300 ease-out group-hover:border-accent group-focus-visible:border-accent group-aria-[current=page]:border-accent"
            >{{ category.label }}</span
          >
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
