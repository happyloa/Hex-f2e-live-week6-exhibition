<script setup lang="ts">
import { couponDiscount, demoCoupon } from "~/composables/useTicketCart";
import { newTaiwanDollars } from "~/data/exhibitions";

definePageMeta({ key: (route) => route.path });
const pages = [
  {
    id: "cart",
    label: "確認訂單",
    description: "確認購物車裡的展覽票券、票種、張數與金額。",
  },
  {
    id: "details",
    label: "填寫訂購資訊",
    description: "填寫訂購人的聯絡資訊，並可輸入示範優惠碼。",
  },
  {
    id: "payment",
    label: "填寫付款資訊",
    description: "使用示範卡填寫付款資訊並完成訂購，不會實際扣款。",
  },
] as const;
const steps = [...pages, { id: "complete", label: "完成訂購" }] as const;
const route = useRoute();
const index = pages.findIndex(({ id }) => id === route.params.step);
const step = pages[index]!;
if (!step)
  throw createError({ statusCode: 404, message: "找不到結帳頁面", fatal: true });

const isReview = step.id === "cart";

const { ready, count, subtotal, checkout, confirmDetails, placeOrder } =
  useTicketCart();
const contact = useState("checkout-contact", () => ({
  email: "",
  name: "",
  phone: "",
  coupon: "",
}));
const card = reactive({ number: "", expires: "", code: "" });
const error = ref("");
const invalid = ref<
  "name" | "phone" | "coupon" | "number" | "expires" | "code"
>();
const normalizedCoupon = computed(() =>
  contact.value.coupon.trim().toUpperCase(),
);
const couponIsValid = computed(() => normalizedCoupon.value === demoCoupon);
const discount = computed(() =>
  couponDiscount(
    step.id === "details" ? normalizedCoupon.value : checkout.value.coupon,
    subtotal.value,
  ),
);
const canProceed = computed(
  () =>
    ready.value &&
    count.value > 0 &&
    (step.id !== "payment" || checkout.value.detailsConfirmed),
);
useSeoMeta({
  title: step.label,
  description: step.description,
  robots: "noindex, nofollow",
});

watch(
  ready,
  () => {
    if (!contact.value.coupon && checkout.value.coupon)
      contact.value.coupon = checkout.value.coupon;
  },
  { immediate: true },
);

async function setError(field: typeof invalid.value, text: string) {
  invalid.value = field;
  error.value = text;
  await focusInvalidField();
}

function clearError() {
  invalid.value = undefined;
  error.value = "";
}

async function saveDetails() {
  if (!canProceed.value) return;
  if (!contact.value.name.trim()) return setError("name", "請輸入姓名。");
  const phone = contact.value.phone.trim();
  const digits = phone.replace(/\D/g, "");
  if (!/^[\d+()\s-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
    return setError("phone", "請輸入有效的聯絡電話。");
  }
  if (normalizedCoupon.value && !couponIsValid.value) {
    return setError("coupon", "優惠碼無效。請使用示範優惠碼或清空此欄。");
  }
  confirmDetails(normalizedCoupon.value);
  await navigateTo("/checkout/payment");
}

function fillDemoCard() {
  Object.assign(card, {
    number: "4242 4242 4242 4242",
    expires: "12/39",
    code: "123",
  });
  clearError();
}

async function pay() {
  if (!canProceed.value) return;
  if (card.number.replace(/[\s-]/g, "") !== "4242424242424242") {
    return setError("number", "請使用示範卡號 4242 4242 4242 4242。");
  }
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expires.trim())) {
    return setError("expires", "請以 MM/YY 格式填寫有效日期。");
  }
  if (card.code.trim() !== "123")
    return setError("code", "請使用示範安全碼 123。");
  if (placeOrder()) {
    contact.value = { email: "", name: "", phone: "", coupon: "" };
    Object.assign(card, { number: "", expires: "", code: "" });
    await navigateTo("/checkout/complete");
  }
}
</script>

<template>
  <div
    class="shell flex min-h-[calc(100dvh-var(--spacing-header))] flex-col pt-5 pb-10 md:min-h-[calc(100dvh-var(--spacing-header-desktop))]"
  >
    <h1 class="sr-only">{{ step.label }}</h1>
    <ol
      class="relative -mx-[7.5px] mb-5 grid grid-cols-4 pt-3 before:absolute before:inset-x-[7.5px] before:top-[3px] before:border-t-2 before:border-accent md:mx-0 md:gap-[30px] md:before:inset-x-0 desktop:mb-7 desktop:w-[calc(100%-380px)]"
      aria-label="訂購步驟"
    >
      <li
        v-for="(entry, i) in steps"
        :key="entry.id"
        class="relative text-center text-[clamp(.75rem,3.74vw,.875rem)]/[1.5] font-light whitespace-nowrap before:absolute before:-top-3 before:left-1/2 before:-ml-1 before:size-2 before:rounded-full before:border before:border-accent before:bg-white data-[reached=true]:before:bg-accent aria-[current=step]:font-medium md:text-base"
        :data-reached="i <= index"
        :aria-current="i === index ? 'step' : undefined"
      >
        {{ entry.label }}
      </li>
    </ol>
    <div
      v-if="canProceed"
      class="flex flex-1 flex-col desktop:grid desktop:grid-cols-[minmax(0,1fr)_350px] desktop:grid-rows-[1fr_auto_auto] desktop:gap-x-[30px] desktop:[grid-template-areas:'lines_form'_'lines_totals'_'actions_actions']"
    >
      <CheckoutItems
        class="flex-1 content-start [grid-area:lines]"
        :class="isReview ? 'pb-6' : 'pb-12 max-desktop:order-1 max-desktop:pt-6'"
        :editable="isReview"
      />
      <form
        v-if="step.id === 'details'"
        id="checkout-form"
        class="pb-13 [grid-area:form]"
        @submit.prevent="saveDetails"
        @input="clearError"
      >
        <h2 class="text-xl/[1.5] font-medium">訂購人資訊</h2>
        <div class="mt-[13px] grid gap-5 desktop:mt-[17px]">
          <label class="field"
            >Email
            <input
              v-model="contact.email"
              type="email"
              required
              maxlength="100"
              autocomplete="email"
              placeholder="example@gmail.com"
            />
          </label>
          <label class="field"
            >姓名
            <input
              v-model="contact.name"
              required
              maxlength="64"
              autocomplete="name"
              placeholder="請輸入姓名"
              :aria-invalid="invalid === 'name' || undefined"
              :aria-describedby="invalid === 'name' ? 'checkout-error' : undefined"
            />
          </label>
          <label class="field"
            >聯絡電話
            <input
              v-model="contact.phone"
              type="tel"
              required
              maxlength="24"
              autocomplete="tel"
              placeholder="請輸入電話"
              :aria-invalid="invalid === 'phone' || undefined"
              :aria-describedby="invalid === 'phone' ? 'checkout-error' : undefined"
            />
          </label>
          <label class="field"
            >優惠碼
            <input
              v-model="contact.coupon"
              maxlength="12"
              placeholder="TG87526"
              autocomplete="off"
              :aria-invalid="invalid === 'coupon' || undefined"
              :aria-describedby="invalid === 'coupon' ? 'checkout-error' : undefined"
            />
          </label>
        </div>
        <p class="mt-1 text-right text-sm/[1.5] text-brand">
          {{ couponIsValid ? "優惠碼已生效" : "示範優惠碼 TG87526" }}
        </p>
        <p v-if="error" id="checkout-error" class="form-error" role="alert">
          {{ error }}
        </p>
      </form>
      <form
        v-if="step.id === 'payment'"
        id="checkout-form"
        class="pb-6 [grid-area:form]"
        autocomplete="off"
        @submit.prevent="pay"
        @input="clearError"
      >
        <h2 class="text-xl/[1.5] font-medium">付款資訊</h2>
        <div class="mt-[13px] grid gap-5 desktop:mt-[17px]">
          <label class="field"
            >信用卡帳號
            <input
              v-model="card.number"
              class="pt-[7px] font-roboto"
              inputmode="numeric"
              maxlength="23"
              required
              placeholder="Xxxx-xxxx-xxxx-xxxx"
              :aria-invalid="invalid === 'number' || undefined"
              :aria-describedby="invalid === 'number' ? 'checkout-error' : undefined"
            />
          </label>
          <label class="field"
            >有效日期
            <input
              v-model="card.expires"
              class="pt-[7px] font-roboto"
              maxlength="5"
              required
              placeholder="(MM/YY)"
              :aria-invalid="invalid === 'expires' || undefined"
              :aria-describedby="invalid === 'expires' ? 'checkout-error' : undefined"
            />
          </label>
          <label class="field"
            >安全碼
            <input
              v-model="card.code"
              class="pt-[7px] font-roboto"
              inputmode="numeric"
              maxlength="3"
              type="password"
              required
              placeholder="***"
              :aria-invalid="invalid === 'code' || undefined"
              :aria-describedby="invalid === 'code' ? 'checkout-error' : undefined"
            />
          </label>
        </div>
        <div class="mt-1 flex justify-between text-sm/6 text-muted">
          <p>示範付款，請使用測試卡。</p>
          <button type="button" class="plain-link" @click="fillDemoCard">
            填入示範卡
          </button>
        </div>
        <p v-if="error" id="checkout-error" class="form-error" role="alert">
          {{ error }}
        </p>
      </form>
      <dl
        class="grid gap-1 [grid-area:totals] desktop:gap-1.5 desktop:pb-3 [&_dd]:font-roboto [&_dd]:leading-none [&_dt]:font-medium [&>div]:flex [&>div]:items-baseline [&>div]:justify-between"
        :class="{
          'max-desktop:ml-auto max-desktop:w-[calc(50%-7.5px)] max-desktop:pb-3':
            isReview,
        }"
        aria-label="金額摘要"
      >
        <div :class="isReview ? 'text-xl/[1.5] font-medium' : 'font-light'">
          <dt>小計</dt>
          <dd>{{ newTaiwanDollars(subtotal) }}</dd>
        </div>
        <template v-if="!isReview">
          <div class="font-light">
            <dt>折扣</dt>
            <dd>-{{ newTaiwanDollars(discount) }}</dd>
          </div>
          <div class="text-xl/[1.5] font-medium max-desktop:mt-1">
            <dt>總金額</dt>
            <dd>{{ newTaiwanDollars(subtotal - discount) }}</dd>
          </div>
        </template>
      </dl>
      <div
        class="grid grid-cols-2 gap-[15px] [grid-area:actions] max-desktop:order-2 desktop:grid-cols-[minmax(0,1fr)_350px] desktop:gap-[30px]"
      >
        <NuxtLink
          v-if="!isReview"
          class="button button--outline desktop:w-40"
          :to="`/checkout/${steps[index - 1]!.id}`"
          >返回</NuxtLink
        >
        <NuxtLink v-if="isReview" class="button col-start-2" to="/checkout/details"
          >下一步</NuxtLink
        >
        <button
          v-else
          type="submit"
          class="button col-start-2"
          form="checkout-form"
        >
          下一步
        </button>
      </div>
    </div>
    <div v-else class="grid justify-items-start gap-3.5 pt-6">
      <p v-if="!ready">正在讀取購物車…</p>
      <template v-else-if="!count">
        <p>購物車目前沒有票券。</p>
        <NuxtLink class="button" to="/exhibitions"
          >瀏覽展覽</NuxtLink
        >
      </template>
      <template v-else>
        <p>請先填寫訂購資訊。</p>
        <NuxtLink class="button" to="/checkout/details"
          >填寫訂購資訊</NuxtLink
        >
      </template>
    </div>
  </div>
</template>
