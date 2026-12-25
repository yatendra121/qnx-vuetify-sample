<template>
  <MemberForm
    :action="mockAction('members', config.mockMode, config.mockLatency)"
    :method="String(config.method)"
    @success="log('success', $event)"
    @error="log('error', $event)"
    @request-error="log('requestError', { message: $event.message })"
  >
    <VqTextField name="name" label="Name" />
    <VqTextField name="email" label="Email" />
    <div class="d-flex flex-wrap ga-2 mb-3">
      <VqSubmitBtn text="Save" />
      <v-btn variant="tonal" data-testid="reset-values" @click="resetToSample">reset({ values })</v-btn>
      <v-btn variant="text" data-testid="change-initial" @click="changeInitial">Change initialValues ref</v-btn>
      <v-btn variant="text" data-testid="reset-form" @click="clear">reset()</v-btn>
    </div>
    <FormBridge v-slot="{ form }">
      <ValuePanel title="Form state" :value="{ values: form.values, errors: form.errors.value }" />
    </FormBridge>
  </MemberForm>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { VqSubmitBtn, VqTextField, useVqForm } from '@qnx/vuetify'
import { object, string } from 'yup'
import { demoProps } from './demoProps'
import { mockAction } from '../utils/mockApi'
import FormBridge from './FormBridge.vue'
import ValuePanel from './ValuePanel.vue'

const props = defineProps(demoProps)

const initialValues = ref({ name: '', email: '' })
const { wrapper: MemberForm, reset } = useVqForm({
  id: String(props.config.id),
  validationSchema: object({ name: string().required(), email: string().email() }),
  initialValues
})

const SAMPLE = { name: 'Asha Rao', email: 'asha@example.com' }
reset({ values: SAMPLE })

const resetToSample = () => {
  reset({ values: SAMPLE })
  props.log('reset', SAMPLE)
}
const changeInitial = () => {
  initialValues.value = { name: 'Ben Silva', email: 'ben@example.com' }
  props.log('initialValues changed', initialValues.value)
}
const clear = () => {
  reset()
  props.log('reset')
}
</script>
