<script setup lang="ts">
import {
  datePeriod,
  exhibitionPath,
  newTaiwanDollars,
  ticketLabel,
  ticketPrice,
} from "~/data/exhibitions";
defineProps<{ editable?: boolean }>();
const { items, updateQuantity } = useTicketCart();
</script>

<template>
  <ul class="grid gap-5" aria-label="購物車票券">
    <li
      v-for="item in items"
      :key="item.key"
      class="relative grid grid-cols-[min(50%-7.5px,240px)_auto_minmax(0,1fr)] items-center gap-y-[3px] desktop:grid-cols-[minmax(0,160px)_160px_minmax(280px,1fr)] desktop:gap-x-[30px]"
    >
      <ExhibitImage
        class="row-span-3 h-21 w-full object-cover"
        :name="item.exhibition.image"
        sizes="(min-width: 480px) 240px, 50vw"
      />
      <NuxtLink
        class="col-span-2 ml-[15px] font-bold wrap-anywhere no-underline hover:underline desktop:col-span-1 desktop:ml-0"
        :class="{ 'max-desktop:mr-7': editable }"
        :to="exhibitionPath(item.exhibition.id)"
        >{{ item.exhibition.title }}</NuxtLink
      >
      <p
        class="col-span-2 col-start-2 ml-[15px] font-roboto font-medium desktop:col-span-1 desktop:ml-0"
      >
        {{ datePeriod(item.exhibition) }}
      </p>
      <p class="col-start-2 ml-[15px] flex gap-1 text-muted desktop:ml-0">
        {{ ticketLabel(item.type) }}
        <span
          class="font-roboto text-xl/6 font-bold text-ink desktop:hidden"
          >{{ item.quantity }}</span
        >
      </p>
      <p
        class="justify-self-end font-roboto text-xl/6 font-bold desktop:col-start-3 desktop:row-span-3 desktop:row-start-1 desktop:justify-self-start desktop:pt-[3px]"
      >
        {{ newTaiwanDollars(ticketPrice(item.exhibition, item.type)) }}
      </p>
      <QuantityControl
        v-if="editable"
        class="col-start-3 row-span-3 row-start-1 justify-self-center pt-[3px] text-xl/6 max-desktop:hidden"
        :quantity="item.quantity"
        :label="`${item.exhibition.title} ${ticketLabel(item.type)}張數`"
        @change="updateQuantity(item.exhibitionId, item.type, $event)"
      />
      <p
        v-else
        class="col-start-3 row-span-3 row-start-1 w-40 pt-[3px] text-right font-roboto text-xl/6 font-bold max-desktop:hidden"
      >
        {{ item.quantity }}
      </p>
      <button
        v-if="editable"
        type="button"
        class="absolute -top-1 -right-1 grid size-8 place-items-center hover:text-accent desktop:top-[27px]"
        :aria-label="`移除 ${item.exhibition.title} ${ticketLabel(item.type)}`"
        @click="updateQuantity(item.exhibitionId, item.type, 0)"
      >
        <MaterialIcon name="close" />
      </button>
    </li>
  </ul>
</template>
