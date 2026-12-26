<script setup lang="ts">
defineProps<{ mobileCategories?: boolean }>();
const { count, isCartOpen, ready } = useTicketCart();
const { name } = useDemoAccount();
const categoryMenu = ref<HTMLElement>();
const accountLinks = computed(() =>
  name.value
    ? [{ to: "/account", label: name.value }]
    : [
        { to: "/account/sign-in", label: "Sign in" },
        { to: "/account/sign-up", label: "Sign up" },
      ],
);

function closeCategoryMenu() {
  categoryMenu.value?.hidePopover();
}

// The menu only exists below the md breakpoint.
onMounted(() => {
  window
    .matchMedia("(min-width: 48rem)")
    .addEventListener("change", closeCategoryMenu);
});
</script>

<template>
  <header
    class="sticky top-0 z-10 h-header border-b border-divider bg-white md:h-header-desktop"
  >
    <div class="shell relative grid h-full place-items-center">
      <NuxtLink
        class="font-logo text-[1.375rem]/none text-brand no-underline max-md:pt-[3px] max-md:pl-1.5 md:pb-[3px] md:text-2xl/none"
        to="/"
        aria-label="EXHIBINECTION 首頁"
        >EXHIBINECTION</NuxtLink
      >
      <button
        v-if="mobileCategories"
        type="button"
        aria-label="展覽分類"
        class="icon-button absolute -left-2.5 text-brand md:hidden"
        popovertarget="mobile-exhibition-categories"
      >
        <MaterialIcon name="menu" />
      </button>
      <div class="absolute right-px flex items-center md:-right-2.5">
        <NuxtLink
          v-for="link in accountLinks"
          :key="link.to"
          class="mr-8 hidden max-w-[115px] truncate pt-3 pb-[7px] font-roboto text-muted no-underline last-of-type:mr-[22px] hover:text-brand md:inline-block"
          :to="link.to"
        >
          {{ link.label }}
        </NuxtLink>
        <button
          type="button"
          class="icon-button relative"
          :aria-label="`購物車，${count} 張票券`"
          aria-haspopup="dialog"
          :disabled="!ready"
          @click="isCartOpen = true"
        >
          <MaterialIcon name="ticket" />
          <span
            v-if="count"
            aria-hidden="true"
            class="absolute top-px left-[23px] grid h-[18px] min-w-[22px] place-items-center rounded-full bg-accent px-1 font-roboto text-xs/none text-white"
            >{{ count }}</span
          >
        </button>
      </div>
    </div>
    <div
      v-if="mobileCategories"
      id="mobile-exhibition-categories"
      ref="categoryMenu"
      popover
      class="fixed inset-x-0 top-header bottom-auto m-0 w-full -translate-y-2 border-0 bg-white opacity-0 shadow-md open:translate-y-0 open:opacity-100 motion-safe:transition-[opacity,translate,display,overlay] motion-safe:transition-discrete motion-safe:duration-300 motion-safe:ease-out starting:open:-translate-y-2 starting:open:opacity-0 md:hidden"
    >
      <CategoryNav @select="closeCategoryMenu" />
    </div>
  </header>
</template>
