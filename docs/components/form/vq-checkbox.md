# VqCheckbox

A checkbox for a form. Wraps Vuetify's [`VCheckbox`](https://vuetifyjs.com/en/api/v-checkbox/). Outside a form, use `VCheckbox` itself.

## Props

None of its own. It takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VCheckbox` prop, such as `label`, `color`, `true-value`, and `false-value`.

## Value

`true` or `false`, or its `true-value` and `false-value`. An untouched checkbox is sent as `false`.

Checkboxes with the same `name`, each with a `value`, store an array of the checked values. Give the form an empty array to start with.

## Example

A box that must be checked needs `oneOf([true])`, because an unchecked one is `false` rather than empty.

```vue
<script setup>
import { VqForm, VqCheckbox, VqSubmitBtn } from "@qnx/vuetify";
import { array, boolean, object } from "yup";

const schema = object({
  days: array().min(1, "Choose at least one day"),
  terms: boolean().oneOf([true], "Accept the terms to continue"),
});
</script>

<template>
  <VqForm action="bookings" :validation-schema="schema" :initial-values="{ days: [] }">
    <VqCheckbox name="days" label="Saturday" value="sat" hide-details />
    <VqCheckbox name="days" label="Sunday" value="sun" />
    <VqCheckbox name="terms" label="I accept the terms" />
    <VqSubmitBtn />
  </VqForm>
</template>
```
