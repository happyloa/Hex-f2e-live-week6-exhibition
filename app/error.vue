<script setup lang="ts">
import type { NuxtError } from "#app";
defineProps<{ error: NuxtError }>();
useSeoMeta({ title: "頁面無法開啟", robots: "noindex" });
</script>

<template>
  <header
    class="grid h-header place-items-center border-b border-divider md:h-header-desktop"
  >
    <a
      class="font-logo text-[1.375rem]/none text-brand no-underline md:text-2xl/none"
      href="/"
      >EXHIBINECTION</a
    >
  </header>
  <main
    class="shell grid min-h-[65vh] content-center justify-items-center gap-3 text-center"
  >
    <p class="text-[3.5rem] font-bold text-brand">{{ error.statusCode }}</p>
    <h1 class="section-heading">
      {{ error.statusCode === 404 ? "找不到頁面" : "頁面暫時無法開啟" }}
    </h1>
    <a href="/" class="button button--outline">返回首頁</a>
  </main>
</template>
