<template>
  <!-- Real-app usage of the exports the playground doesn't cover, against the mock API. -->
  <div class="d-flex flex-column ga-6" data-testid="consumer-check">
    <VqMessageQueue />

    <section>
      <h2 class="text-title-large mb-2">Members table with row actions</h2>
      <VqTableFilter :id="tableId">
        <VqTextField name="search" label="Search" hide-details />
      </VqTableFilter>
      <VqDataTable
        :id="tableId"
        ref="table"
        v-model="selected"
        :action="members"
        :headers="headers"
        :items-per-page="5"
        show-select
        serial-no
      >
        <template #item.actions="{ item }">
          <VqDataTableItemAction :action="members" :item-id="item.id" />
          <VqDataTableItemAction
            :action="`${members}/status`"
            :item-id="item.id"
            method="PUT"
            icon="mdi-account-off"
            tooltip="Deactivate"
            description="Deactivate this member?"
          />
        </template>
      </VqDataTable>
      <div class="d-flex flex-wrap ga-2 mt-2">
        <v-btn data-testid="table-reload" @click="table?.reload()">Reload</v-btn>
        <v-btn data-testid="rename-first" @click="renameFirst">Rename first row</v-btn>
        <v-btn data-testid="remove-first" @click="removeFirst">Remove first row</v-btn>
        <v-btn data-testid="toast" @click="message.success('Saved from code')">Toast</v-btn>
      </div>
      <p data-testid="selected">Selected: {{ selected.join(',') }}</p>
    </section>

    <section>
      <h2 class="text-title-large mb-2">Infinite list</h2>
      <VqList ref="list" :action="members" :items-per-page="10" infinite :infinite-props="{ height: 240 }">
        <template #default="{ items }">
          <v-list-item v-for="item in items" :key="item.id" :title="item.name" />
        </template>
      </VqList>
    </section>

    <section>
      <h2 class="text-title-large mb-2">Typed form</h2>
      <MemberForm v-slot="{ values, errors, loading }" :action="members" @success="saved = $event.getMessage() ?? ''">
        <VqTextField v-model="name" name="name" label="Name" />
        <VqCheckbox name="active" label="Active" />
        <VqDatePicker name="joinedOn" label="Joined on" />
        <VqTimePicker name="startsAt" label="Starts at" />
        <VqAutocomplete name="plan" label="Plan" :items="['Basic', 'Standard', 'Premium']" clearable />
        <VqAutocomplete
          name="referrerId"
          label="Referred by"
          :action="members"
          :params="{ plan: values.plan }"
          server-search
          item-title="name"
          item-value="id"
        />
        <VqSubmitBtn />
        <p data-testid="form-state">{{ values.name }} | {{ errors.name ?? '' }} | {{ loading }}</p>
      </MemberForm>
      <p data-testid="saved">{{ saved }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref, useTemplateRef } from 'vue'
import {
  VqAutocomplete,
  VqCheckbox,
  VqDataTable,
  VqDataTableItemAction,
  VqDatePicker,
  VqList,
  VqMessageQueue,
  VqSubmitBtn,
  VqTableFilter,
  VqTextField,
  VqTimePicker,
  useMessageInstance,
  useVqForm,
  useVqListControls
} from '@qnx/vuetify'
import { object, string } from 'yup'
import { installMockApi, mockAction, type MockMember } from './Playground/utils/mockApi'

onBeforeUnmount(installMockApi(() => {}))

const members = mockAction('members', 'success', 100)
const tableId = 'consumer-members'
const headers = [
  { title: 'Name', key: 'name' },
  { title: 'Plan', key: 'plan' },
  { title: 'Status', key: 'status' },
  { title: '', key: 'actions', sortable: false }
]

const selected = ref<string[]>([])
const table = useTemplateRef<VqDataTable>('table')
const list = useTemplateRef<VqList>('list')
const message = useMessageInstance()

const controls = useVqListControls<MockMember>(tableId)
// The mock's first row.
const renameFirst = () => controls.updateItem('m-01', 'name', 'Renamed')
const removeFirst = () => controls.removeItem('m-01')

interface MemberValues {
  name: string
  active: boolean
  joinedOn: string
  startsAt: string
  plan: string
  referrerId: string
}
const { wrapper: MemberForm } = useVqForm<MemberValues>({
  validationSchema: object({ name: string().required() })
})
const name = ref('Asha')
const saved = ref('')

defineExpose({ list })
</script>
