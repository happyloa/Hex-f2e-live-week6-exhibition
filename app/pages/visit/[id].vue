<script setup lang="ts">
import {
  exhibitionPath,
  findExhibition,
  ticketLabel,
} from "~/data/exhibitions";

definePageMeta({ key: (route) => route.path });
const route = useRoute();
const item = findExhibition(route.params.id)!;
if (!item) throw createError({ statusCode: 404, message: "找不到展間", fatal: true });
const { order, ready } = useTicketCart();
const tickets = computed(
  () =>
    order.value?.lines.filter((line) => line.exhibitionId === item.id) ?? [],
);
const code = ref("");
const error = ref("");
const admitted = ref(false);
const ticketPath = { path: exhibitionPath(item.id), hash: "#tickets" };
useSeoMeta({
  title: `${item.title}｜線上展間`,
  description: `輸入展覽憑證代碼，進入「${item.title}」線上展間。`,
  robots: "noindex, nofollow",
});

function enter() {
  if (code.value.trim().toLowerCase() === order.value?.code)
    admitted.value = true;
  else {
    error.value = "展覽憑證代碼不符，請確認訂單上的代碼。";
    focusInvalidField();
  }
}
</script>

<template>
  <section class="shell support-page" :class="{ 'max-w-[730px]': admitted }">
    <p class="font-bold text-brand">線上展間</p>
    <h1 class="section-heading mt-2">{{ item.title }}</h1>
    <p v-if="!ready" class="support-panel text-muted">正在讀取示範票券…</p>
    <div v-else-if="!tickets.length" class="support-panel">
      <p>這個瀏覽器還沒有這場展覽的示範票券。</p>
      <div class="support-actions">
        <NuxtLink class="button" :to="ticketPath">選擇票券</NuxtLink>
        <NuxtLink class="plain-link" :to="exhibitionPath(item.id)"
          >回展覽詳情</NuxtLink
        >
      </div>
    </div>
    <form v-else-if="!admitted" class="support-panel" @submit.prevent="enter">
      <label class="field">
        展覽憑證代碼
        <input
          v-model="code"
          required
          maxlength="10"
          autocomplete="off"
          autocapitalize="none"
          spellcheck="false"
          :aria-invalid="!!error || undefined"
          :aria-describedby="error ? 'visit-error' : undefined"
          @input="error = ''"
        />
      </label>
      <p v-if="error" id="visit-error" class="form-error" role="alert">{{ error }}</p>
      <div class="support-actions">
        <button class="button" type="submit">進入展間</button>
        <NuxtLink class="plain-link" to="/checkout/complete"
          >查看訂單代碼</NuxtLink
        >
      </div>
    </form>
    <div v-else class="support-panel">
      <p role="status">
        驗證完成：{{
          tickets
            .map(({ type, quantity }) => `${ticketLabel(type)} ${quantity} 張`)
            .join("、")
        }}
      </p>
      <ExhibitImage
        class="aspect-[2] w-full object-cover"
        :name="item.image"
        :alt="item.alt"
        sizes="(min-width: 768px) 664px, calc(100vw - 66px)"
        priority
      />
      <p>{{ item.description }}</p>
      <div class="support-actions">
        <NuxtLink class="button button--outline" :to="exhibitionPath(item.id)"
          >回展覽詳情</NuxtLink
        >
        <NuxtLink class="plain-link" to="/checkout/complete">返回訂單</NuxtLink>
      </div>
    </div>
  </section>
</template>
