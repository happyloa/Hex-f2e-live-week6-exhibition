<script setup lang="ts">
import type { NuxtError } from "#app";
const props = defineProps<{ error: NuxtError }>();
const copy =
  props.error.statusCode === 404
    ? {
        title: "找不到頁面",
        text: "網址可能有誤，或這個頁面已經移除。",
      }
    : {
        title: "頁面暫時無法開啟",
        text: "請稍後再試，或先返回首頁。",
      };
useStoredState();
useSeoMeta({ title: copy.title, description: copy.text, robots: "noindex" });
</script>

<template>
  <a href="#main-content" class="skip-link">跳至主要內容</a>
  <SiteHeader />
  <CategoryNav />
  <main
    id="main-content"
    tabindex="-1"
    class="shell grid content-center justify-items-center gap-3 py-10 text-center"
  >
    <p class="font-roboto text-[2.5rem]/[1.5] font-bold text-brand">
      {{ error.statusCode }}
    </p>
    <h1 class="section-heading">{{ copy.title }}</h1>
    <p>{{ copy.text }}</p>
    <div class="support-actions mt-3 justify-center">
      <!-- Full page loads, so that a failed app starts again. -->
      <a href="/" class="button">返回首頁</a>
      <a href="/exhibitions" class="plain-link">瀏覽展覽</a>
    </div>
  </main>
  <SiteFooter :newsletter="false" />
  <CartDrawer />
</template>
