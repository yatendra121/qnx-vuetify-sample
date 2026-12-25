<template>
  <p class="text-body-medium mb-3">Global registrations on this app, read from its component registry:</p>
  <div class="d-flex flex-wrap ga-2" data-testid="registered-components">
    <v-chip
      v-for="item in registered"
      :key="item.name"
      size="small"
      :color="item.installed ? 'success' : 'error'"
      variant="tonal"
    >
      {{ item.name }}
    </v-chip>
  </div>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance } from 'vue'
import * as library from '@qnx/vuetify'
import * as integrations from '@qnx/vuetify/integrations'
import { demoProps } from './demoProps'

const props = defineProps(demoProps)

const source = computed(() =>
  props.entry.importPath === '@qnx/vuetify' ? library : integrations
)
const appComponents = getCurrentInstance()?.appContext.components ?? {}
const registered = computed(() =>
  Object.keys(source.value)
    .filter((name) => name.startsWith('Vq'))
    .map((name) => ({ name, installed: name in appComponents }))
)
</script>
