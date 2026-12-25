# VqRadioGroup

A group of radio buttons for a form. Wraps Vuetify's [`VRadioGroup`](https://vuetifyjs.com/en/api/v-radio-group/). Outside a form, use `VRadioGroup` itself.

## Props

None of its own. It takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VRadioGroup` prop, such as `label`, `inline`, and `color`.

## Example

Put `v-radio` components in it. The form stores the `value` of the selected one. To start with one selected, set it in the form's `initial-values`.

```vue
<script setup>
import { VqForm, VqRadioGroup, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  size: string().required("Choose a size"),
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
