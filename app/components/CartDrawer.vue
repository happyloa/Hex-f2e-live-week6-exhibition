<script setup lang="ts">
import {
  datePeriod,
  exhibitionPath,
  newTaiwanDollars,
  ticketLabel,
  ticketPrice,
} from "~/data/exhibitions";
const { items, count, subtotal, isCartOpen, updateQuantity } = useTicketCart();
const dialog = ref<HTMLDialogElement>();
const closeButton = ref<HTMLButtonElement>();
const backdropPressed = ref(false);
const route = useRoute();
const slide =
  "motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out";

watch(
  () => route.fullPath,
  () => {
    isCartOpen.value = false;
  },
);

// The open dialog hides the page overflow (main.css). Keep the space of a classic scrollbar.
function openDrawer() {
  const panel = dialog.value;
  if (!panel || panel.open) return;
  const root = document.documentElement;
  if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = "stable";
  panel.showModal();
}

function closeDrawer() {
  if (isCartOpen.value) return;
  dialog.value?.close();
  document.documentElement.style.scrollbarGutter = "";
}

// Entering or leaving the error page removes an open drawer before its transition ends.
onBeforeUnmount(() => {
  isCartOpen.value = false;
  document.documentElement.style.scrollbarGutter = "";
});
</script>

<template>
  <dialog
    ref="dialog"
    class="fixed top-header right-0 left-auto m-0 h-[calc(100dvh-var(--spacing-header))] max-h-none w-[min(100%,540px)] max-w-none overflow-clip bg-transparent text-white backdrop:bg-transparent md:top-header-desktop md:h-[calc(100dvh-var(--spacing-header-desktop))]"
    aria-labelledby="drawer-title"
    @cancel.prevent="isCartOpen = false"
    @pointerdown="backdropPressed = $event.target === dialog"
    @pointerup="backdropPressed &&= $event.target === dialog"
    @click.self="if (backdropPressed) isCartOpen = false;"
  >
    <Transition
      :enter-active-class="slide"
      :leave-active-class="slide"
      enter-from-class="motion-safe:translate-x-full"
      leave-to-class="motion-safe:translate-x-full"
      @before-enter="openDrawer"
      @enter="closeButton?.focus({ preventScroll: true })"
      @after-leave="closeDrawer"
    >
      <div
        v-if="isCartOpen"
        class="@container scrollbar-cart flex h-full flex-col overflow-y-auto overscroll-contain bg-ink px-gutter-mobile pt-5 pb-7 md:px-8 md:pt-8 md:pb-6"
      >
        <header class="flex h-9 items-center justify-between md:h-12">
          <h2
            id="drawer-title"
            class="font-roboto text-2xl/[1.5] font-bold md:text-[2rem]/[1.5]"
          >
            Cart List
          </h2>
          <button
            ref="closeButton"
            type="button"
            class="icon-button -mr-2.5"
            aria-label="關閉購物車"
            @click="isCartOpen = false"
          >
            <MaterialIcon name="close" />
          </button>
        </header>
        <div
          class="scrollbar-cart mt-3 -mr-2.5 min-h-0 flex-1 overflow-y-auto overscroll-contain md:-mr-[21px] short:flex-none short:overflow-visible"
        >
          <ul
            v-if="count"
            class="grid w-[100cqw] gap-2 md:gap-3"
            aria-label="購物車票券"
          >
            <li
              v-for="item in items"
              :key="item.key"
              class="relative flex rounded-sm bg-white px-4 pt-9 pb-4 text-ink md:px-8 md:pt-7 md:pb-6"
            >
              <button
                type="button"
                class="absolute top-0 left-0 grid size-8 place-items-center hover:text-accent"
                :aria-label="`移除 ${item.exhibition.title} ${ticketLabel(item.type)}`"
                @click="updateQuantity(item.exhibitionId, item.type, 0)"
              >
                <MaterialIcon name="close" />
              </button>
              <ExhibitImage
                class="mr-4 size-[min(7.5rem,65cqw-6.5rem)] object-cover"
                :name="item.exhibition.image"
                sizes="180px"
              />
              <div class="min-w-0 flex-1">
                <NuxtLink
                  class="font-bold wrap-anywhere no-underline hover:underline"
                  :to="exhibitionPath(item.exhibition.id)"
                  >{{ item.exhibition.title }}</NuxtLink
                >
                <p class="mt-1 font-roboto font-medium whitespace-nowrap">
                  {{ datePeriod(item.exhibition) }}
                </p>
                <p class="mt-1 text-muted">{{ ticketLabel(item.type) }}</p>
                <p class="mt-4 font-roboto text-xl/6 font-bold">
                  {{ newTaiwanDollars(ticketPrice(item.exhibition, item.type)) }}
                </p>
              </div>
              <QuantityControl
                class="-mr-2.5 shrink-0 text-xl/[1.3] max-md:flex-col-reverse max-md:pb-2 max-md:[&_button]:min-h-8"
                :quantity="item.quantity"
                :label="`${item.exhibition.title} ${ticketLabel(item.type)}張數`"
                @change="updateQuantity(item.exhibitionId, item.type, $event)"
              />
            </li>
          </ul>
          <p v-else class="py-8">購物車目前沒有票券。</p>
        </div>
        <footer class="mt-6 flex items-center justify-between gap-2 md:mt-5">
          <p class="flex gap-6 text-xl/[1.5] font-medium">
            小計 <span class="font-roboto">{{ newTaiwanDollars(subtotal) }}</span>
          </p>
          <NuxtLink
            class="button button--outline w-[118px]"
            :to="count ? '/checkout/cart' : '/exhibitions'"
            @click="isCartOpen = false"
          >
            {{ count ? "前往結帳" : "瀏覽展覽" }}
          </NuxtLink>
        </footer>
      </div>
    </Transition>
  </dialog>
</template>
