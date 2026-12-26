<script setup lang="ts">
import { A11y, Keyboard, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/vue";
import { exhibitionPath, findExhibition } from "~/data/exhibitions";

const props = defineProps<{ exclude?: string; swipeOnMobile?: boolean }>();
const modules = [A11y, Keyboard, Pagination];
const recommended = computed(() =>
  [
    "city-in-blocks",
    "in-the-spotlight",
    "cabinet-of-discovery",
    "online-design",
  ]
    .filter((id) => id !== props.exclude)
    .map((id) => findExhibition(id)!),
);
</script>

<template>
  <section class="shell pt-6 md:pt-15" aria-labelledby="recommend-title">
    <h2 id="recommend-title" class="section-heading">猜你也喜歡...</h2>
    <Swiper
      class="mt-2 pb-6 [--swiper-pagination-color:var(--color-brand)] md:mt-6 wide:ml-grid-column [&_.swiper-pagination]:bottom-0 [&_.swiper-pagination]:leading-none [&_.swiper-pagination-bullet]:mx-0! [&_.swiper-pagination-bullet]:size-6 [&_.swiper-pagination-bullet]:border-8 [&_.swiper-pagination-bullet]:border-white md:[&_.swiper-slide]:w-[min(350px,44%)]"
      :class="
        swipeOnMobile
          ? '[&:not(.swiper-initialized)_.swiper-wrapper]:gap-[30px] md:pb-10'
          : 'max-md:[&_.swiper-pagination]:hidden max-md:[&_.swiper-slide]:m-0! max-md:[&_.swiper-slide:nth-child(n+4)]:hidden max-md:[&_.swiper-wrapper]:grid max-md:[&_.swiper-wrapper]:h-auto max-md:[&_.swiper-wrapper]:transform-none! max-md:[&_.swiper-wrapper]:gap-4 md:pb-15 md:[&_.swiper-pagination]:bottom-4 md:[&:not(.swiper-initialized)_.swiper-wrapper]:gap-[30px]'
      "
      wrapper-tag="ul"
      :modules="modules"
      :enabled="swipeOnMobile"
      slides-per-view="auto"
      :space-between="30"
      :breakpoints="{ 768: { enabled: true } }"
      :keyboard="{ enabled: true }"
      :pagination="{ clickable: true, bulletElement: 'button' }"
      :a11y="{
        paginationBulletMessage: '前往推薦展覽 {{index}}',
        slideRole: 'listitem',
      }"
    >
      <SwiperSlide v-for="item in recommended" :key="item.id" tag="li">
        <NuxtLink
          class="group block no-underline"
          :to="exhibitionPath(item.id)"
          draggable="false"
        >
          <ExhibitImage
            class="aspect-square w-full border-divider object-cover md:border"
            :class="{
              'object-[9%_50%] md:object-[35%_50%]': item.image === 'museum',
            }"
            :name="item.image"
            :alt="item.alt"
            sizes="(min-width: 768px) 350px, calc(100vw - 30px)"
            draggable="false"
          />
          <h3
            class="pt-2 text-xl/[1.5] font-bold group-hover:text-brand group-hover:underline md:pt-1"
          >
            {{ item.title }}
          </h3>
          <p class="mt-1 font-roboto text-xl/[1.5]">${{ item.price }}</p>
        </NuxtLink>
      </SwiperSlide>
    </Swiper>
  </section>
</template>
