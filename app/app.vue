<script setup lang="ts">
useStoredState();
const route = useRoute();
const checkout = computed(() =>
  ["/checkout/cart", "/checkout/details", "/checkout/payment"].includes(
    route.path,
  ),
);
const exhibitionList = computed(() => route.path === "/exhibitions");
const utilityPage = computed(
  () =>
    route.path === "/favorites" ||
    route.path === "/account" ||
    route.path.startsWith("/account/") ||
    route.path.startsWith("/visit/"),
);
</script>

<template>
  <a href="#main-content" class="skip-link">跳至主要內容</a>
  <SiteHeader :mobile-categories="exhibitionList" />
  <CategoryNav
    v-if="!checkout && route.path !== '/'"
    :class="{ 'hidden md:block': exhibitionList }"
  />
  <main id="main-content" tabindex="-1">
    <NuxtPage />
  </main>
  <SiteFooter
    v-if="!route.path.startsWith('/checkout/')"
    :newsletter="!utilityPage"
  />
  <CartDrawer />
  <NuxtRouteAnnouncer />
</template>
