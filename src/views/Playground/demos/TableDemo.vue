<template>
  <div v-if="helperCalls.length" class="d-flex flex-wrap align-center ga-2 mb-3">
    <v-btn
      v-for="helper in helperCalls"
      :key="helper.label"
      color="primary"
      size="small"
      variant="tonal"
      :data-testid="helper.testId"
      @click="run(helper)"
    >
      {{ helper.label }}
    </v-btn>
    <v-btn variant="text" size="small" data-testid="refetch" @click="remount++">Remount table</v-btn>
  </div>

  <ValuePanel v-if="entry.name === 'collectVqHeaders'" class="mb-3" title="collectVqHeaders(headers)" :value="columns" />

  <!-- Row actions report through the message queue. -->
  <VqMessageQueue v-if="itemAction" />

  <component
    :is="tableComponent"
    :id="tableId"
    :key="remount"
    v-model="selected"
    :action="mockAction('members', itemAction ? 'success' : config.mockMode, config.mockLatency)"
    :headers="columns"
    :sort-by="[{ key: String(config.sortKey ?? 'name'), order: (config.sortOrder ?? 'asc') as 'asc' | 'desc' }]"
    :show-select="!!itemAction"
    v-bind="tableProps"
    @update:options="onOptions"
    @update:page="log('update:page', $event)"
    @update:items-per-page="log('update:itemsPerPage', $event)"
    @update:sort-by="log('update:sortBy', $event)"
    @click:row="(event: unknown, row: any) => log('click:row', { item: row?.item })"
    @error="log('error', String($event))"
  >
    <template v-if="withSerial" #item="{ item, index }">
      <tr>
        <VqSerialNo :index="(options.page - 1) * options.itemsPerPage + index + 1" />
        <td>{{ (item as any).name }}</td>
        <td>{{ (item as any).email }}</td>
        <td>{{ (item as any).plan }}</td>
        <td>{{ (item as any).status }}</td>
      </tr>
    </template>
    <template v-if="itemAction" #item.actions="{ item }">
      <component
        :is="itemAction"
        :action="mockAction('members', config.mockMode, config.mockLatency)"
        :item-id="(item as any).id"
        v-bind="actionProps"
      />
    </template>
    <template v-for="slot in slotExamples" :key="slot.name" #[slot.name]="scope">
      <span class="playground-slot">{{ slot.name === 'item.status' ? (scope as any).value : slot.content }}</span>
    </template>
  </component>

  <p v-if="itemAction" class="text-body-small mt-2" data-testid="selected">
    Selected: {{ selected.join(', ') || 'none' }}
  </p>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import type { Component } from 'vue'
import {
  VqDataTable,
  VqDataTableItemAction,
  VqDatatableItemAction,
  VqMessageQueue,
  VqSerialNo,
  collectVqHeaders,
  deleteItemValue,
  updateItemKeyValue,
  updateItemValue,
  useVqDataTable,
  useVqListControls
} from '@qnx/vuetify'
import { demoProps } from './demoProps'
import { propsFromConfig } from '../utils/codegen'
import { mockAction } from '../utils/mockApi'
import ValuePanel from './ValuePanel.vue'

const props = defineProps(demoProps)

const HEADERS = [
  { title: 'Name', key: 'name' },
  { title: 'Email', key: 'email', sortable: false },
  { title: 'Plan', key: 'plan' },
  { title: 'Status', key: 'status' }
]

const typedTable = useVqDataTable<Record<string, string>>()
const tableComponent = computed(() =>
  props.entry.name === 'useVqDataTable' ? typedTable : VqDataTable
)
const withSerial = computed(() =>
  ['VqSerialNo', 'collectVqHeaders'].includes(props.entry.name)
)
const itemActions: Record<string, Component> = { VqDataTableItemAction, VqDatatableItemAction }
const itemAction = computed(() => itemActions[props.entry.name])
const columns = computed(() => {
  if (withSerial.value) return collectVqHeaders(HEADERS)
  if (itemAction.value) return [...HEADERS, { title: '', key: 'actions', sortable: false }]
  return HEADERS
})

const tableId = computed(() => String(props.config.id))
const remount = ref(0)
const selected = ref<string[]>([])
const options = reactive({
  page: Number(props.config.page ?? 1),
  itemsPerPage: Number(props.config.itemsPerPage ?? 5)
})

// For the row action entries the controls are the action's props, and the table keeps
// its defaults.
const configProps = computed(() => {
  const { id: _id, ...rest } = propsFromConfig(props.config, props.entry.controls)
  return rest
})
const tableProps = computed(() => (itemAction.value ? { itemsPerPage: 5 } : configProps.value))
const actionProps = computed(() => (itemAction.value ? configProps.value : {}))

const onOptions = (value: any) => {
  options.page = value.page
  options.itemsPerPage = value.itemsPerPage
  props.log('update:options', value)
}

interface HelperCall {
  label: string
  testId: string
  call: (id: string, rowId: string) => void
}

const replacement = (rowId: string) => ({
  id: rowId,
  name: 'Replaced row',
  email: 'replaced@example.com',
  plan: 'Premium',
  status: 'active'
})

const target = computed(() => String(props.config.targetId))
const helpers = computed<Record<string, HelperCall[]>>(() => ({
  updateItemKeyValue: [{
    label: `updateItemKeyValue('${tableId.value}', '${target.value}', 'status', 'updated')`,
    testId: 'apply-helper',
    call: (id, rowId) => updateItemKeyValue(id, rowId, 'status', 'updated')
  }],
  updateItemValue: [{
    label: `updateItemValue('${tableId.value}', '${target.value}', row)`,
    testId: 'apply-helper',
    call: (id, rowId) => updateItemValue(id, rowId, replacement(rowId))
  }],
  deleteItemValue: [{
    label: `deleteItemValue('${tableId.value}', '${target.value}')`,
    testId: 'apply-helper',
    call: (id, rowId) => deleteItemValue(id, rowId)
  }],
  useVqListControls: [
    { label: 'reload()', testId: 'controls-reload', call: (id) => useVqListControls(id).reload() },
    { label: 'reset()', testId: 'controls-reset', call: (id) => useVqListControls(id).reset() },
    {
      label: `updateItem('${target.value}', 'status', 'updated')`,
      testId: 'controls-update-key',
      call: (id, rowId) => useVqListControls(id).updateItem(rowId, 'status', 'updated')
    },
    {
      label: `updateItem('${target.value}', row)`,
      testId: 'controls-update-row',
      call: (id, rowId) => useVqListControls(id).updateItem(rowId, replacement(rowId))
    },
    {
      label: `removeItem('${target.value}')`,
      testId: 'controls-remove',
      call: (id, rowId) => useVqListControls(id).removeItem(rowId)
    }
  ]
}))
const helperCalls = computed(() => helpers.value[props.entry.name] ?? [])

const run = (helper: HelperCall) => {
  try {
    helper.call(tableId.value, target.value)
    props.log(helper.label)
  } catch (error) {
    props.log(`${helper.label} threw`, String(error))
  }
}
</script>
