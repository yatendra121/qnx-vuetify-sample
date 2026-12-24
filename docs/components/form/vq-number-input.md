# VqNumberInput

A number input with + and − buttons for a form. Wraps Vuetify's [`VNumberInput`](https://vuetifyjs.com/en/api/v-number-input/). Outside a form, use `VNumberInput` itself.

## Props

None of its own. It takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VNumberInput` prop, such as `label`, `min`, `max`, `step`, `precision`, and `control-variant`.

## Value

A `number`, not the text typed. It is kept between `min` and `max`. A cleared field is `null`, and an untouched one is left out of the values.

## Example

`precision` is the number of decimals, and `step` is how much the buttons add.

```vue
<script setup>
import { VqForm, VqNumberInput, VqSubmitBtn } from "@qnx/vuetify";
import { number, object } from "yup";

const schema = object({
  weight: number().required("Enter the weight"),
});
</script>

<template>
  <VqForm action="measurements" :validation-schema="schema">
    <VqNumberInput name="weight" label="Weight (kg)" :min="30" :max="200" :step="0.5" :precision="1" />
    <VqSubmitBtn />
  </VqForm>
</template>
```
