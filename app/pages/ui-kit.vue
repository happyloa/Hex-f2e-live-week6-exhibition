<script setup lang="ts">
import { findExhibition } from "~/data/exhibitions";
import { materialIcons } from "~/data/materialIcons";

const description = "整理網站使用的色票、字型、圖示與共用元件。";
useSeoMeta({ title: "UI Kit", description });

const palettes = [
  {
    title: "主要顏色",
    columns: "md:grid-cols-4",
    colors: [
      { token: "brand", value: "#630834", use: "站名、外框與文字選取" },
      { token: "accent", value: "#E31277", use: "主要按鈕、目前分類與焦點外框" },
      { token: "accent-hover", value: "#B90654", use: "滑鼠移到主要按鈕時" },
      { token: "ink", value: "#000000", use: "內文與購物車底色" },
      { token: "muted", value: "#707070", use: "選單與次要文字" },
      { token: "surface", value: "#EFEFEF", use: "首頁特展卡片底色" },
      { token: "line", value: "#CED4DA", use: "欄位與區塊外框" },
      { token: "divider", value: "#707070", use: "頁首與分類列的分隔線" },
    ],
  },
  {
    title: "背景與捲軸",
    columns: "md:grid-cols-3 wide:grid-cols-6",
    colors: [
      { token: "hero-bg", value: "#171719", use: "首頁主視覺" },
      { token: "newsletter-bg", value: "#1C1C1C", use: "電子報區塊" },
      { token: "live-panel", value: "#190014CC", use: "直播回顧，80% 不透明" },
      { token: "scroll-thumb", value: "#8B3C60", use: "頁面捲軸" },
      { token: "scroll-track", value: "#F7EAF0", use: "頁面捲軸的底色" },
      { token: "scroll-track-dark", value: "#E9ECEF", use: "購物車捲軸的底色" },
    ],
  },
];

const typeScale = [
  {
    sample: "NT$350",
    classes: "font-roboto text-[2.5rem]/[1.5] font-bold",
    size: "40 / 60",
    use: "票價與張數，Roboto 粗體",
  },
  {
    sample: "高雄設計節",
    classes: "text-[1.75rem]/[1.5] font-bold wide:text-4xl/[1.5]",
    size: "36 / 54，窄版 28 / 42",
    use: "展覽列表的名稱，粗體",
  },
  {
    sample: "熱門特展",
    classes: "section-heading",
    size: "32 / 48",
    use: "頁面與區段標題，粗體",
  },
  {
    sample: "快訂閱我們！",
    classes: "text-2xl/[1.5] font-bold",
    size: "24 / 36",
    use: "手機電子報標題，粗體",
  },
  {
    sample: "2020 台味設計展",
    classes: "text-xl/[1.5] font-bold",
    size: "20 / 30",
    use: "卡片與展覽詳情的名稱，粗體",
  },
  {
    sample: "購買票券",
    classes: "",
    size: "16 / 24",
    use: "內文、按鈕、選單與欄位",
  },
  {
    sample: "請輸入顯示名稱。",
    classes: "text-sm",
    size: "14 / 20",
    use: "錯誤文字與輔助資訊",
  },
  {
    sample: "Sign in",
    classes: "font-roboto text-xs/[1.5]",
    size: "12 / 18",
    use: "手機頁尾連結，Roboto",
  },
];

const buttons = [
  { label: "主要", classes: "button" },
  { label: "次要", classes: "button button--outline" },
  { label: "首頁特展", classes: "button button--brand" },
  { label: "深色背景", classes: "button button--light", dark: true },
];

const resources = [
  { label: "Material Icons", href: "https://fonts.google.com/icons" },
  { label: "Roboto", href: "https://fonts.google.com/specimen/Roboto" },
  {
    label: "Noto Sans TC",
    href: "https://fonts.google.com/noto/specimen/Noto+Sans+TC",
  },
  {
    label: "Unsplash 參考攝影集",
    href: "https://unsplash.com/collections/62248220/exhibinection",
  },
];

const exhibition = findExhibition("taiwan-design")!;
const quantity = ref(1);
</script>

<template>
  <div
    class="shell grid gap-12 py-[clamp(30px,6vw,72px)] [&_h2]:text-2xl/[1.5] [&_h2]:font-bold [&>section]:border-t-2 [&>section]:border-brand [&>section]:pt-3"
  >
    <header class="grid gap-2">
      <h1 class="section-heading">UI Kit</h1>
      <p>{{ description }}</p>
    </header>

    <section aria-labelledby="colors-title">
      <h2 id="colors-title">色票</h2>
      <template v-for="palette in palettes" :key="palette.title">
        <h3 class="mt-5 mb-3 text-muted">{{ palette.title }}</h3>
        <ul
          class="grid grid-cols-2 gap-x-[15px] gap-y-6 wide:gap-x-[30px]"
          :class="palette.columns"
        >
          <li v-for="color in palette.colors" :key="color.token">
            <div
              class="h-20 border border-line"
              :style="{ backgroundColor: `var(--color-${color.token})` }"
            />
            <p class="mt-2 font-roboto font-bold">{{ color.token }}</p>
            <p class="font-roboto">{{ color.value }}</p>
            <p class="text-sm text-muted">{{ color.use }}</p>
          </li>
        </ul>
      </template>
    </section>

    <section aria-labelledby="type-title">
      <h2 id="type-title">字型</h2>
      <dl class="mt-5 grid gap-x-[30px] gap-y-5 md:grid-cols-3 [&_dt]:text-xl/[1.5]">
        <div>
          <dt>Noto Sans TC</dt>
          <dd class="text-muted">標題、按鈕、選單與欄位</dd>
        </div>
        <div>
          <dt class="font-roboto">Roboto</dt>
          <dd class="text-muted">展覽說明、日期、價格與數字</dd>
        </div>
        <div>
          <dt class="font-logo">Arial</dt>
          <dd class="text-muted">站名</dd>
        </div>
      </dl>
      <h3 class="mt-8 mb-3 text-muted">字級與行高（px）</h3>
      <ul class="divide-y divide-line border-y border-line">
        <li
          v-for="type in typeScale"
          :key="type.size"
          class="grid gap-x-[30px] py-3 md:grid-cols-[minmax(0,1fr)_190px_250px] md:items-center"
        >
          <p :class="type.classes">{{ type.sample }}</p>
          <p class="font-roboto max-md:mt-1">{{ type.size }}</p>
          <p class="text-sm text-muted">{{ type.use }}</p>
        </li>
      </ul>
    </section>

    <section aria-labelledby="icons-title">
      <h2 id="icons-title">標誌與圖示</h2>
      <div class="mt-5 flex flex-wrap items-center gap-x-[30px] gap-y-4">
        <p class="font-logo text-[1.375rem]/none text-brand md:text-2xl/none">
          EXHIBINECTION
        </p>
        <img
          src="/images/brand/favicon.webp"
          width="64"
          height="64"
          alt="瀏覽器分頁圖示"
          loading="lazy"
        />
      </div>
      <ul class="mt-6 grid grid-cols-4 gap-y-5 md:grid-cols-8">
        <li
          v-for="(_, name) in materialIcons"
          :key="name"
          class="grid justify-items-start gap-1"
        >
          <MaterialIcon :name="name" />
          <span class="font-roboto text-sm text-muted">{{ name }}</span>
        </li>
      </ul>
    </section>

    <section aria-labelledby="components-title">
      <h2 id="components-title">元件</h2>
      <p class="mt-1">按鈕只展示樣式，不會更動購物車或收藏。</p>
      <div class="mt-5 grid gap-x-[30px] gap-y-8 md:grid-cols-2 desktop:grid-cols-3">
        <div>
          <h3 class="mb-3 text-muted">按鈕</h3>
          <ul class="grid gap-4">
            <li v-for="button in buttons" :key="button.label">
              <p class="mb-1 text-sm">{{ button.label }}</p>
              <div
                class="grid grid-cols-2 gap-[15px]"
                :class="{ 'bg-hero-bg p-3 text-white': button.dark }"
              >
                <button :class="button.classes" type="button">購買票券</button>
                <button :class="button.classes" type="button" disabled>
                  停用
                </button>
              </div>
            </li>
          </ul>
        </div>
        <div class="grid content-start gap-8">
          <div>
            <h3 class="mb-3 text-muted">表單欄位</h3>
            <div class="grid gap-4">
              <label class="field">
                顯示名稱
                <input maxlength="32" autocomplete="off" />
              </label>
              <div class="grid gap-1">
                <label class="field">
                  聯絡電話
                  <input
                    type="tel"
                    value="123"
                    autocomplete="off"
                    aria-invalid="true"
                    aria-describedby="phone-error"
                  />
                </label>
                <p id="phone-error" class="form-error">請輸入有效的聯絡電話。</p>
              </div>
            </div>
          </div>
          <div>
            <h3 class="mb-3 text-muted">張數</h3>
            <QuantityControl
              class="-ml-2.5 text-xl/6"
              :quantity="quantity"
              label="示範張數"
              @change="quantity = $event"
            />
          </div>
          <div>
            <h3 class="mb-3 text-muted">文字連結</h3>
            <NuxtLink class="plain-link" to="/exhibitions">瀏覽展覽</NuxtLink>
          </div>
        </div>
        <div>
          <h3 class="mb-3 text-muted">展覽卡片</h3>
          <ExhibitionCard class="max-w-[350px]" :exhibition="exhibition" />
        </div>
      </div>
    </section>

    <section aria-labelledby="resources-title">
      <h2 id="resources-title">設計資源</h2>
      <ul class="mt-3 flex flex-wrap gap-x-6 gap-y-3">
        <li v-for="resource in resources" :key="resource.href">
          <a class="plain-link" :href="resource.href">{{ resource.label }}</a>
        </li>
      </ul>
    </section>
  </div>
</template>
