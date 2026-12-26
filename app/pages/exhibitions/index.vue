<script setup lang="ts">
import {
  categories,
  datePeriod,
  exhibitionPath,
  exhibitions,
} from "~/data/exhibitions";
const route = useRoute();
const category = computed(() =>
  categories.find(({ id }) => id === route.query.category),
);
const visible = computed(() => {
  const id = category.value?.id;
  if (!id) return exhibitions;
  if (id === "limited") return exhibitions.filter((item) => item.limited);
  return exhibitions.filter((item) => item.category === id);
});
const heading = computed(() =>
  category.value ? `${category.value.label}展覽` : "展覽一覽",
);
const description = computed(
  () =>
    `瀏覽${category.value ? heading.value : "全部展覽"}的介紹與展期，挑選展覽並體驗線上購票。`,
);
useSeoMeta({ title: heading, description });
</script>

<template>
  <h1 class="sr-only">{{ heading }}</h1>
  <div>
    <article
      v-for="(item, index) in visible"
      :key="item.id"
      v-reveal
      class="group/band text-brand odd:bg-brand odd:text-white"
    >
      <div
        class="shell grid py-11 wide:grid-cols-[minmax(260px,350px)_minmax(0,445px)_65px] wide:gap-x-[30px] wide:pt-20 wide:pb-13 wide:group-even/band:justify-end"
      >
        <div>
          <h2
            class="text-[1.75rem]/[1.5] font-bold wide:text-4xl/[1.5]"
          >
            <NuxtLink
              class="no-underline hover:underline"
              :to="exhibitionPath(item.id)"
              >{{ item.title }}</NuxtLink
            >
          </h2>
          <p class="mt-2 font-roboto font-medium wide:mt-6">
            {{ item.description }}
          </p>
        </div>
        <NuxtLink
          class="row-start-1 wide:row-auto"
          :to="exhibitionPath(item.id)"
          :aria-label="`查看${item.title}`"
        >
          <ExhibitImage
            class="aspect-[445/285] w-full object-cover"
            :name="item.image"
            :alt="item.alt"
            sizes="(min-width: 900px) 445px, (min-width: 768px) calc(100vw - 48px), calc(100vw - 30px)"
            :priority="index === 0"
          />
        </NuxtLink>
        <p class="row-start-2 mt-4 mb-2 font-roboto font-medium wide:hidden">
          {{ datePeriod(item) }}
        </p>
        <DateColumn class="hidden self-end wide:block" :exhibition="item" />
      </div>
    </article>
  </div>
  <LazyRecommendations :hydrate-on-visible="{ rootMargin: '250px' }" />
</template>
