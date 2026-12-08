# VqRadioGroup

A validated group of radio buttons. Wraps Vuetify's `VRadioGroup` and binds to the parent form by `name`. Put `v-radio` components in it; each gives its `value`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VRadioGroup`](https://vuetifyjs.com/api/v-radio-group), including `label`, `inline`, and `color`.

## Model

`v-model` is optional. It holds the `value` of the radio that is on, the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqRadioGroup } from "@qnx/vuetify";

const value = ref(null);
</script>

<template>
  <VqForm action="profile">
    <VqRadioGroup v-model="value" name="billing" label="Billing">
      <v-radio label="Monthly" value="monthly" />
      <v-radio label="Yearly" value="yearly" />
    </VqRadioGroup>
  </VqForm>
  <p>Current value: {{ value }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes, from the input or from the form. Other listeners and slots go to `VRadioGroup`. An `error-messages` attribute is shown after the validation error.

## Required choice

Nothing is picked until the user chooses, so a required rule shows its message on submit.

```vue
<script setup>
import { VqForm, VqRadioGroup, VqSubmitBtn } from "@qnx/vuetify";
import { mixed, object } from "yup";

const schema = object({
  size: mixed().required("Choose a size"),
});
</script>

<template>
  <VqForm action="orders" :validation-schema="schema">
    <VqRadioGroup name="size" label="Size" inline>
      <v-radio label="Small" value="s" />
      <v-radio label="Medium" value="m" />
      <v-radio label="Large" value="l" />
    </VqRadioGroup>
    <VqSubmitBtn />
  </VqForm>
</template>
```

To start with a radio on, give the form an `initial-values` entry for `name`.
