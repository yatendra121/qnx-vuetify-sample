<template>
  <ClientOnly>
    <v-app :theme="isDark ? 'dark' : 'light'" style="display: contents">
      <!-- vp-raw keeps VitePress's styles out, see config.mts. -->
      <div class="vp-raw">
        <slot />
      </div>
    </v-app>
  </ClientOnly>
</template>

<script setup lang="ts">
import { useData } from 'vitepress'
const { isDark } = useData()
</script>
