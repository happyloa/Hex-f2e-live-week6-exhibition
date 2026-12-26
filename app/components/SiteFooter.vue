<script setup lang="ts">
withDefaults(defineProps<{ newsletter?: boolean }>(), { newsletter: true });
const { name } = useDemoAccount();
const signedUp = ref(false);
const email = ref("");
const interactive = ref(false);
onMounted(() => {
  interactive.value = true;
});
function subscribe() {
  if (!email.value.trim()) return;
  signedUp.value = true;
  email.value = "";
}
</script>

<template>
  <footer>
    <section
      v-if="newsletter"
      class="relative isolate grid h-[400px] items-end bg-newsletter-bg text-white"
      aria-labelledby="newsletter-title"
    >
      <ExhibitImage
        name="newsletter"
        sizes="100vw"
        class="absolute inset-0 -z-20 size-full object-cover"
      />
      <div v-reveal class="shell relative pb-9">
        <h2
          id="newsletter-title"
          class="text-2xl/[1.5] font-bold max-md:[text-shadow:0_0_12px_black,0_0_12px_black,0_0_12px_black,0_0_12px_black] md:text-[2rem]/[1.5]"
        >
          想收到最新消息嗎？<br />快訂閱我們！
        </h2>
        <form
          class="mt-[22px] flex h-12 w-full max-w-[350px] md:mt-3"
          @submit.prevent="subscribe"
        >
          <label class="sr-only" for="newsletter-email">電子信箱</label>
          <input
            id="newsletter-email"
            v-model="email"
            class="w-0 min-w-0 flex-1 rounded-l-sm border border-surface bg-white px-[.6875rem] text-ink"
            type="email"
            placeholder="輸入您的電子信箱"
            required
            autocomplete="email"
            :disabled="!interactive"
            @input="signedUp = false"
          />
          <button
            class="button w-[135px] rounded-l-none md:w-34"
            type="submit"
            :disabled="!interactive"
          >
            訂閱
          </button>
        </form>
        <p v-if="signedUp" class="absolute bottom-1.5" role="status">
          已完成示範訂閱。
        </p>
      </div>
    </section>
    <div
      class="shell grid grid-cols-[auto_minmax(0,1fr)] md:h-20 md:grid-cols-[auto_auto_1fr] md:items-center md:gap-x-4"
    >
      <NuxtLink
        to="/"
        class="font-logo text-[1.375rem]/none no-underline max-md:pt-4 md:pb-1 md:text-2xl/none"
        >EXHIBINECTION</NuxtLink
      >
      <p class="font-roboto leading-[21px] max-md:pb-4 md:leading-6">
        © 2020. All Rights Reserved.
      </p>
      <nav
        class="col-start-2 row-span-2 row-start-1 flex flex-wrap content-center justify-end gap-x-3 font-roboto text-xs/[1.5] max-md:pl-2 md:col-start-3 md:row-span-1 md:gap-x-6 md:pt-1 md:text-base [&_a]:py-[3px] [&_a]:text-muted [&_a]:no-underline [&_a:hover]:text-brand [&_a:hover]:underline"
        aria-label="帳戶與收藏"
      >
        <NuxtLink to="/favorites">我的收藏</NuxtLink>
        <NuxtLink v-if="name" to="/account">帳戶</NuxtLink>
        <template v-else>
          <NuxtLink to="/account/sign-in">Sign in</NuxtLink>
          <NuxtLink to="/account/sign-up">Sign up</NuxtLink>
        </template>
      </nav>
    </div>
  </footer>
</template>
