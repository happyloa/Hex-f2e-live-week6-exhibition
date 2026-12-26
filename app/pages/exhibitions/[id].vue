<script setup lang="ts">
import {
  datePeriod,
  exhibitionPath,
  findExhibition,
  newTaiwanDollars,
  ticketPrice,
  ticketTypes,
  type TicketType,
} from "~/data/exhibitions";

definePageMeta({ key: (route) => route.path });
const route = useRoute();
const item = findExhibition(route.params.id)!;
if (!item) throw createError({ statusCode: 404, message: "找不到展覽", fatal: true });
const { add, openCart, ready: cartReady } = useTicketCart();
const { ids, toggle, ready: favoritesReady } = useFavorites();
const quantity = ref(1);
const type = ref<TicketType>("full");
const saved = computed(() => ids.value.includes(item.id));
const shareNotice = ref("");
const shareUrl = ref("");
const unitPrice = computed(() => ticketPrice(item, type.value));
const isSignatureShow = item.id === "taiwan-design";
useSeoMeta({
  title: item.title,
  description: item.description,
  ogTitle: item.title,
  ogDescription: item.description,
});

async function copyLink() {
  const url = new URL(exhibitionPath(item.id), window.location.origin).href;
  try {
    await navigator.clipboard.writeText(url);
    shareNotice.value = "展覽連結已複製。";
  } catch {
    shareNotice.value = "請複製下方的展覽連結。";
    shareUrl.value = url;
  }
}

function buy(event: Event) {
  add(item.id, type.value, quantity.value);
  openCart(event);
}
</script>

<template>
  <div class="shell pt-11 wide:pt-20">
    <div class="grid gap-x-[30px] gap-y-[38px] wide:grid-cols-2">
      <section aria-labelledby="detail-title">
        <div class="relative">
          <ExhibitImage
            class="h-64 w-full object-cover"
            :name="item.image"
            :alt="item.alt"
            sizes="(min-width: 900px) 540px, max(384px, 100vw - 30px)"
            priority
          />
          <DateColumn
            class="absolute top-1/2 right-0 hidden w-[65px] -translate-y-1/2 text-white [text-shadow:0_0_8px_black,0_1px_2px_black] wide:block"
            aria-hidden="true"
            :exhibition="item"
          />
        </div>
        <div class="mt-2 flex flex-wrap items-center gap-x-2">
          <h1 id="detail-title" class="text-xl/[1.5] font-bold">
            {{ item.title }}
          </h1>
          <FacebookShare :exhibition="item" />
          <button
            class="-ml-2 grid size-6 place-items-center hover:text-accent"
            type="button"
            aria-label="複製展覽連結"
            @click="copyLink"
          >
            <MaterialIcon name="link" :size="20" />
          </button>
          <p class="ml-auto font-roboto font-medium wide:sr-only">
            {{ datePeriod(item) }}
          </p>
        </div>
        <p class="mt-1 font-roboto font-light">{{ item.description }}</p>
        <p v-if="shareNotice" class="mt-1.5 text-sm text-brand" role="status">
          {{ shareNotice }}
        </p>
        <label v-if="shareUrl" class="field"
          ><span class="sr-only">展覽連結</span
          ><input
            :value="shareUrl"
            readonly
            @focus="($event.target as HTMLInputElement).select()"
        /></label>
      </section>
      <section
        id="tickets"
        class="grid content-start gap-x-[30px] gap-y-[38px] text-center wide:grid-cols-2 wide:gap-y-[42px]"
        aria-labelledby="ticket-title"
      >
        <h2 id="ticket-title" class="sr-only">選擇票券</h2>
        <div class="wide:h-64 wide:pt-[86px]">
          <QuantityControl
            class="gap-x-[30px] text-[2.5rem]/[1.5]"
            :quantity="quantity"
            label="選擇票券張數"
            :disabled="!cartReady"
            @change="quantity = $event"
          />
          <p class="mt-[18px] font-light">張</p>
        </div>
        <div
          class="relative wide:h-64 wide:pt-[86px] wide:before:absolute wide:before:inset-y-0 wide:before:-left-[15px] wide:before:border-l wide:before:border-divider"
        >
          <p
            class="font-roboto text-[2.5rem]/[1.5] font-bold"
            aria-live="polite"
          >
            {{ newTaiwanDollars(unitPrice * quantity) }}
          </p>
          <fieldset class="mt-[18px]" :disabled="!cartReady">
            <legend class="mx-auto font-light">票種</legend>
            <div class="mt-2 flex justify-center">
              <label
                v-for="ticket in ticketTypes"
                :key="ticket.id"
                class="w-[65px] cursor-pointer"
              >
                <input
                  v-model="type"
                  class="peer sr-only"
                  type="radio"
                  name="ticket-type"
                  :value="ticket.id"
                />
                <span
                  class="block border-b border-transparent pb-[3px] transition-colors peer-checked:border-accent peer-focus-visible:outline-2 peer-focus-visible:outline-accent hover:text-accent"
                  >{{ ticket.label }}</span
                >
              </label>
            </div>
          </fieldset>
        </div>
        <div class="grid grid-cols-2 gap-[15px] wide:col-span-2 wide:gap-[30px]">
          <button
            class="button button--outline"
            type="button"
            :aria-pressed="saved"
            :disabled="!favoritesReady"
            @click="toggle(item.id)"
          >
            {{ saved ? "已收藏展覽" : "收藏展覽" }}
          </button>
          <button
            class="button"
            type="button"
            :disabled="!cartReady"
            @click="buy"
          >
            購買票券
          </button>
        </div>
      </section>
    </div>
    <section
      v-if="isSignatureShow"
      class="grid gap-x-[30px] gap-y-4 pt-10 wide:grid-cols-[350px_minmax(0,1fr)] wide:gap-y-8"
      aria-labelledby="story-title"
    >
      <div v-reveal class="max-wide:pb-1 wide:col-start-2 wide:row-start-2">
        <h2 id="story-title" class="text-xl/[1.5] font-bold">藝饗宴</h2>
        <p class="mt-1 font-roboto text-xl/[1.5]">
          Celebration of Style and Art
        </p>
        <p class="mt-3 indent-8 font-light text-muted">
          匯集美、日、臺等地的藝術家與時尚設計師的作品。以跨界跨域的潮流文化為軸心，結合街頭塗鴉、時尚文化、名牌符號等，藉由各自特殊的表現語彙，傳達對社會當下流行文化的自我反嘲。然而這些深受大眾喜愛的藝術家，也讓「時尚」的概念不再扁平單一，相反的，他們展現了對社會更具魅力的反思，也提出了對於潮文化的自我觀點。
        </p>
        <p class="mt-6 font-light text-muted wide:mt-4">
          從臺灣前輩藝術家林淵、國際知名的超扁平藝術家村上隆、臺灣彩繪雕塑家洪易、以及當代新玩具雕塑代表 Kaws
          等，都受到許多收藏家的喜愛，同時也是當代藝術史上重要的一員。在這個展區，向藏家借展的作品都是一時之選，也反映出街頭藝術發展的某一種共性。另外，在與時尚跨界的藝術表現上，有永遠嘲諷時尚卻很時尚的藝術家 Death NYC、臺灣新銳服裝設計師吳日云、尋找鎂光燈背後那真實藝術家身分的郭彥甫、年輕雕塑家賴冠仲、橫跨藝術與時尚設計師雙重身分的雙人組陳薇與李崇德、創造出療癒角色俊寶 Zunbo
          的韓國設計團隊 Sakubo，以及日本藝術家喜久田尚美、南館麻美子等。展區透過空間的裝置與時尚語彙，完美詮釋了藝術、設計與潮流文化的多元樣貌。
        </p>
      </div>
      <ExhibitImage
        name="geometry"
        class="h-[400px] w-full object-cover wide:col-span-2 wide:row-start-1"
        sizes="(min-width: 1158px) 1110px, max(711px, 100vw - 30px)"
        preload-media="(min-width: 900px)"
        alt="由金屬三角面組成的建築立面"
      />
      <ExhibitImage
        name="architecture"
        class="h-[559px] w-full object-cover wide:col-start-1 wide:row-start-2"
        sizes="(min-width: 900px) 635px, max(635px, 100vw - 30px)"
        alt="交錯的白色鋼構與展場樓梯"
      />
    </section>
    <section v-else v-reveal class="pt-10" aria-labelledby="info-title">
      <h2 id="info-title" class="text-xl/[1.5] font-bold">展覽資訊</h2>
      <dl class="mt-3 flex flex-wrap gap-x-6 gap-y-3 [&_dt]:font-bold">
        <div>
          <dt>展覽期間</dt>
          <dd class="font-roboto">{{ datePeriod(item) }}</dd>
        </div>
        <div>
          <dt>展覽地點</dt>
          <dd>{{ item.venue }}</dd>
        </div>
      </dl>
    </section>
  </div>
  <LazyRecommendations
    :exclude="item.id"
    swipe-on-mobile
    :hydrate-on-visible="{ rootMargin: '250px' }"
  />
</template>
