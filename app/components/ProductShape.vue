<script setup lang="ts">
import type { ProductShape } from "~/types";

const props = defineProps<{
  shape: ProductShape;
  color: string;
  size?: number;
}>();

const sz = computed(() => props.size ?? 80);
</script>

<template>
  <svg
    :width="sz"
    :height="sz"
    :viewBox="`0 0 ${sz} ${sz}`"
    xmlns="http://www.w3.org/2000/svg"
    class="block"
  >
    <!-- ring -->
    <template v-if="shape === 'ring'">
      <circle
        :cx="sz / 2"
        :cy="sz / 2"
        :r="sz * 0.35"
        :stroke="color"
        :stroke-width="sz * 0.09"
        fill="none"
      />
    </template>

    <!-- diamond (outline) -->
    <template v-else-if="shape === 'diamond'">
      <polygon
        :points="`${sz / 2},${sz * 0.1} ${sz * 0.9},${sz / 2} ${sz / 2},${sz * 0.9} ${sz * 0.1},${sz / 2}`"
        :stroke="color"
        :stroke-width="sz * 0.06"
        fill="none"
        stroke-dasharray="6 4"
      />
    </template>

    <!-- smallDiamond (filled) -->
    <template v-else-if="shape === 'smallDiamond'">
      <polygon
        :points="`${sz / 2},${sz * 0.15} ${sz * 0.85},${sz / 2} ${sz / 2},${sz * 0.85} ${sz * 0.15},${sz / 2}`"
        :fill="color"
      />
    </template>

    <!-- stripes -->
    <template v-else-if="shape === 'stripes'">
      <rect
        :x="sz * 0.1"
        :y="sz * 0.28"
        :width="sz * 0.8"
        :height="sz * 0.12"
        :fill="color"
        rx="3"
      />
      <rect
        :x="sz * 0.1"
        :y="sz * 0.46"
        :width="sz * 0.8"
        :height="sz * 0.12"
        :fill="color"
        rx="3"
      />
      <rect
        :x="sz * 0.1"
        :y="sz * 0.64"
        :width="sz * 0.8"
        :height="sz * 0.12"
        :fill="color"
        rx="3"
      />
    </template>

    <!-- stack (two overlapping squares) -->
    <template v-else-if="shape === 'stack'">
      <rect
        :x="sz * 0.08"
        :y="sz * 0.28"
        :width="sz * 0.5"
        :height="sz * 0.5"
        :fill="color"
        rx="6"
        opacity="0.5"
      />
      <rect
        :x="sz * 0.32"
        :y="sz * 0.22"
        :width="sz * 0.5"
        :height="sz * 0.5"
        :fill="color"
        rx="6"
      />
    </template>

    <!-- dots -->
    <template v-else-if="shape === 'dots'">
      <circle
        v-for="(d, i) in [
          [sz * 0.28, sz * 0.28],
          [sz * 0.5, sz * 0.22],
          [sz * 0.72, sz * 0.28],
          [sz * 0.22, sz * 0.5],
          [sz * 0.5, sz * 0.5],
          [sz * 0.78, sz * 0.5],
          [sz * 0.28, sz * 0.72],
          [sz * 0.5, sz * 0.78],
          [sz * 0.72, sz * 0.72],
        ]"
        :key="i"
        :cx="d[0]"
        :cy="d[1]"
        :r="sz * 0.06"
        :fill="color"
      />
    </template>
  </svg>
</template>
