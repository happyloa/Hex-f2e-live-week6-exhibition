import type { RouterConfig } from "nuxt/schema";
import { START_LOCATION } from "vue-router";

export default {
  // Nuxt keeps the scroll position when only the query changes. A new category has to start at the top.
  scrollBehavior(to, from, savedPosition) {
    if (from === START_LOCATION) return savedPosition ?? false;

    const position = () => {
      if (savedPosition) return savedPosition;
      if (!to.hash) return { top: 0 };
      const { scrollPaddingTop } = getComputedStyle(document.documentElement);
      return { el: to.hash, top: parseFloat(scrollPaddingTop) };
    };
    if (to.path === from.path) return position();

    return new Promise((resolve) => {
      useNuxtApp().hooks.hookOnce("page:loading:end", () => {
        requestAnimationFrame(() => resolve(position()));
      });
    });
  },
} satisfies RouterConfig;
