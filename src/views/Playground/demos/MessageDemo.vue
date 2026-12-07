<template>
  <div class="d-flex flex-wrap ga-2">
    <v-btn
      v-for="kind in KINDS"
      :key="kind"
      :color="kind"
      size="small"
      variant="tonal"
      :data-testid="`message-${kind}`"
      @click="show(kind)"
    >
      message.{{ kind }}()
    </v-btn>
    <v-btn size="small" variant="text" data-testid="message-burst" @click="burst">Queue three</v-btn>
  </div>
  <p class="text-body-small text-medium-emphasis mt-3">
    The snackbar is fixed to the window, so it shows at the edge of the page, not inside this preview.
  </p>

  <VqMessageQueue v-bind="queueProps" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { VqMessageQueue, useMessageInstance } from '@qnx/vuetify'
import { demoProps } from './demoProps'
import { propsFromConfig } from '../utils/codegen'

const props = defineProps(demoProps)

const KINDS = ['success', 'info', 'warning', 'error'] as const
const message = useMessageInstance()

const queueProps = computed(() => propsFromConfig(props.config, props.entry.controls))

const show = (kind: (typeof KINDS)[number]) => {
  const text = String(props.config.text || `A ${kind} message`)
  message[kind](text)
  props.log(`message.${kind}()`, text)
}

const burst = () => {
  message.success('First of three')
  message.info('Second of three')
  message.warning('Third of three')
  props.log('three messages queued')
}
</script>
