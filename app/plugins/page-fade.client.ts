export default defineNuxtPlugin((nuxtApp) => {
  onNuxtReady(() => {
    // Only the new content fades in, so the page takes clicks right away.
    nuxtApp.hook("page:finish", () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      document
        .querySelector("main")
        ?.animate({ opacity: [0, 1] }, { duration: 300, easing: "ease-out" });
    });
  });
});
