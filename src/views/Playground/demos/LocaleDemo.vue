<template>
  <div class="d-flex flex-wrap ga-2 mb-4">
    <v-btn v-if="entry.name === 'setVqLocale'" color="primary" data-testid="apply-locale" @click="apply">
      setVqLocale(values)
    </v-btn>
    <v-btn v-else color="primary" variant="tonal" data-testid="apply-sample-locale" @click="apply">
      Change the labels first
    </v-btn>
    <v-btn variant="text" data-testid="reset-locale" @click="reset">resetVqLocale()</v-btn>
  </div>

  <VqForm id="playground-locale-form" :action="mockAction('members')">
    <VqSubmitBtn />
  </VqForm>
  <VqList id="playground-locale-list" class="mt-3" :action="mockAction('members')" :items-per-page="2">
    <template #default="{ items }">
      <v-list-item v-for="item in items as any[]" :key="item.id" :title="item.name" />
      <VqListLoadMoreBtn class="ma-2" />
    </template>
  </VqList>

  <!-- confirmTitle, confirmDeleteDescription, confirm, cancel, deleteTooltip; the result
       message shows in the queue, with close / next. -->
  <div class="d-flex align-center ga-2 mt-3">
    <span class="text-body-medium">Row action:</span>
    <VqDataTableItemAction :action="mockAction('members', 'server')" item-id="m-01" />
  </div>
  <!-- requestErrorMessage and retry: this list's endpoint always fails. -->
  <VqList id="playground-locale-failing" class="mt-3" :action="mockAction('members', 'server')" :items-per-page="2" />
  <VqMessageQueue />
</template>

<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import {
  VqDataTableItemAction,
  VqForm,
  VqList,
  VqListLoadMoreBtn,
  VqMessageQueue,
  VqSubmitBtn,
  resetVqLocale,
  setVqLocale
} from '@qnx/vuetify'
import { demoProps } from './demoProps'
import { mockAction } from '../utils/mockApi'

const props = defineProps(demoProps)

const apply = () => {
  const overrides = Object.fromEntries(
    Object.entries(props.config).filter(([, value]) => value !== '')
  )
  setVqLocale(overrides)
  props.log('setVqLocale', overrides)
}

const reset = () => {
  resetVqLocale()
  props.log('resetVqLocale')
}

onBeforeUnmount(() => resetVqLocale())
</script>
