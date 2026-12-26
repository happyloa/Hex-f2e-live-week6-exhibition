<script setup lang="ts">
import {
  datePeriod,
  dayMonth,
  exhibitionPath,
  findExhibition,
} from "~/data/exhibitions";
const featured = ["taiwan-design", "online-design", "kaohsiung-design"].map(
  (id) => findExhibition(id)!,
);
const hero = findExhibition("taipei-contemporary")!;
const { ids, toggle, ready: favoritesReady } = useFavorites();
useSeoMeta({ title: "首頁", ogTitle: "EXHIBINECTION 策展與售票" });
</script>

<template>
  <section
    class="relative isolate bg-hero-bg text-white"
    aria-labelledby="hero-title"
  >
    <ExhibitImage
      name="hero"
      class="absolute inset-0 -z-10 size-full object-cover"
      sizes="100vw"
      priority
    />
    <div class="shell flex h-[480px] items-end md:items-center">
      <div class="w-full pb-20 md:ml-grid-column md:w-auto md:pb-0">
        <h1 id="hero-title" class="text-[2rem]/[1.5] font-bold">
          {{ hero.title }}
        </h1>
        <p class="mt-2 font-roboto text-xl/[1.5] font-bold">
          {{ dayMonth(hero.start) }} - {{ dayMonth(hero.end) }}
        </p>
        <div class="mt-4 grid grid-cols-2 gap-[15px] md:gap-2">
          <NuxtLink
            class="button md:w-40"
            :to="{ path: exhibitionPath(hero.id), hash: '#tickets' }"
            >購買票券</NuxtLink
          >
          <NuxtLink
            class="button button--light md:w-40"
            :to="exhibitionPath(hero.id)"
            >詳細資訊</NuxtLink
          >
        </div>
      </div>
    </div>
  </section>
  <CategoryNav />
  <section
    class="mx-auto max-w-site pt-5 md:w-[calc(100%-2*var(--spacing-gutter-desktop))] md:pt-15"
    aria-labelledby="featured-title"
  >
    <h2 id="featured-title" class="section-heading max-md:px-gutter-mobile">熱門特展</h2>
    <div class="mt-2 grid gap-4 md:mt-6 md:gap-5">
      <article
        v-for="item in featured"
        :key="item.id"
        v-reveal
        class="bg-surface max-md:px-gutter-mobile max-md:py-6 md:grid md:grid-cols-[250px_minmax(0,1fr)] wide:grid-cols-[350px_minmax(0,1fr)]"
      >
        <NuxtLink :to="exhibitionPath(item.id)" :aria-label="`查看${item.title}`">
          <ExhibitImage
            class="aspect-square w-full object-cover md:aspect-auto md:h-full md:min-h-[350px]"
            :name="item.image"
            :alt="item.alt"
            sizes="(min-width: 768px) 350px, calc(100vw - 30px)"
          />
        </NuxtLink>
        <div class="max-md:pt-2 md:flex md:justify-between md:gap-6 md:px-6 md:py-10">
          <div class="md:flex md:max-w-[540px] md:flex-col">
            <div class="flex flex-wrap items-center gap-x-2">
              <h3 class="text-xl/[1.5] font-bold">
                <NuxtLink
                  class="no-underline hover:underline"
                  :to="exhibitionPath(item.id)"
                  >{{ item.title }}</NuxtLink
                >
              </h3>
              <FacebookShare class="md:hidden" :exhibition="item" />
              <p
                class="ml-auto font-roboto font-medium whitespace-nowrap md:hidden"
              >
                {{ datePeriod(item) }}
              </p>
            </div>
            <p class="mt-1 font-roboto text-xl/[1.5]">${{ item.price }}</p>
            <p class="mt-2 font-roboto font-medium md:text-xl/[1.5]">
              {{ item.description }}
            </p>
            <div class="flex gap-1 pt-5 md:mt-auto md:gap-2">
              <NuxtLink
                class="button button--brand"
                :to="{ path: exhibitionPath(item.id), hash: '#tickets' }"
                >購買票券<span class="sr-only">：{{ item.title }}</span></NuxtLink
              >
              <button
                type="button"
                class="button button--outline"
                :disabled="!favoritesReady"
                :aria-pressed="ids.includes(item.id)"
                :aria-label="`收藏展覽：${item.title}`"
                @click="toggle(item.id)"
              >
                {{ ids.includes(item.id) ? "已收藏" : "收藏展覽" }}
              </button>
            </div>
          </div>
          <div class="hidden flex-col justify-between pb-2.5 md:flex">
            <DateColumn :exhibition="item" />
            <FacebookShare :exhibition="item" />
          </div>
        </div>
      </article>
    </div>
  </section>
  <section class="shell pt-6 md:pt-15" aria-labelledby="live-title">
    <h2 id="live-title" class="section-heading">直播回顧</h2>
    <div v-reveal class="relative isolate mt-2 md:mt-6">
      <ExhibitImage
        class="absolute inset-0 -z-10 size-full object-cover"
        name="live-gallery"
        sizes="(min-width: 1110px) 1110px, 100vw"
      />
      <div class="w-full max-w-[445px] bg-live-panel px-6 py-10 text-white">
        <h3
          class="flex text-[clamp(1.25rem,10.9vw-.8rem,1.75rem)]/[1.5] font-bold whitespace-nowrap"
        >
          開幕對談
          <span class="ml-3 border-l border-white pl-[11px] font-medium"
            >藝術展演巡禮</span
          >
        </h3>
        <ExhibitImage
          class="mt-8 size-32 object-cover"
          name="host"
          sizes="128px"
          alt="對談主持人"
        />
        <p
          class="mt-3 text-[clamp(1rem,7.75vw-.47rem,1.25rem)]/[1.5] whitespace-nowrap"
        >
          臺北現代聯合總監｜Ken Hsu
        </p>
        <p class="mt-2 font-light md:text-xl/[1.5]">
          獨家由藝術家、策展人、畫廊總監帶您欣賞台北藝術特展，感受雕塑、展演及當代日常文化之間微妙的關係。
        </p>
        <NuxtLink class="button mt-4 w-35" to="/recap">點此觀看</NuxtLink>
      </div>
    </div>
  </section>
  <LazyRecommendations :hydrate-on-visible="{ rootMargin: '250px' }" />
</template>
