<script setup lang="ts">
import { findExhibition, newTaiwanDollars } from "~/data/exhibitions";

const { order, ready } = useTicketCart();
const orderExhibitions = computed(() =>
  [...new Set(order.value?.lines.map(({ exhibitionId }) => exhibitionId))].map(
    (id) => findExhibition(id)!,
  ),
);
const exhibition = computed(() => orderExhibitions.value[0]);
useSeoMeta({
  title: "完成訂購",
  description: "查看展覽憑證代碼與訂單總額，前往線上展間。",
  robots: "noindex, nofollow",
});
</script>

<template>
  <section
    class="shell max-w-[540px] py-10 md:pt-25"
    aria-labelledby="complete-title"
  >
    <template v-if="order && exhibition">
      <MaterialIcon class="mx-auto scale-110 text-brand" name="complete" :size="48" />
      <h1
        id="complete-title"
        class="mt-2 text-center text-xl/[1.5] text-brand"
      >
        完成訂購
      </h1>
      <p class="mt-6">您的展覽憑證代碼為：</p>
      <p class="mt-10 text-center text-2xl/[1.5] text-brand">
        {{ order.code }}
      </p>
      <p class="mt-[42px] md:mt-12">
        恭喜您已完成「{{ exhibition.title }}」的購票手續，請於
        {{ exhibition.start }} ~ {{ exhibition.end }}
        於展覽入口頁面輸入「展覽憑證代碼」，經驗證無誤即可瀏覽。
      </p>
      <p class="mt-4 text-muted">
        訂單總額 {{ newTaiwanDollars(order.total) }}
      </p>
      <div class="mt-10 grid grid-cols-2 gap-[15px] md:mt-14 md:gap-[30px]">
        <NuxtLink class="button button--outline" to="/exhibitions"
          >繼續瀏覽</NuxtLink
        >
        <NuxtLink class="button" :to="`/visit/${exhibition.id}`"
          >看展去</NuxtLink
        >
      </div>
      <ul
        v-if="orderExhibitions.length > 1"
        class="mt-6 grid list-disc gap-1.5 pl-5"
        aria-label="本次訂購的其他展覽"
      >
        <li v-for="other in orderExhibitions.slice(1)" :key="other.id">
          <NuxtLink class="plain-link" :to="`/visit/${other.id}`"
            >{{ other.title }}・線上展間</NuxtLink
          >
        </li>
      </ul>
    </template>
    <div v-else class="grid justify-items-center gap-4">
      <h1 id="complete-title" class="text-xl/[1.5] text-brand">
        {{ ready ? "目前沒有完成的訂單" : "正在讀取訂單…" }}
      </h1>
      <NuxtLink v-if="ready" class="button" to="/exhibitions"
        >瀏覽展覽</NuxtLink
      >
    </div>
  </section>
</template>
