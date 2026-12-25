# VqSwitch

A switch for a form. Wraps Vuetify's [`VSwitch`](https://vuetifyjs.com/en/api/v-switch/). Outside a form, such as for a setting that is saved at once, use `VSwitch` itself.

## Props

None of its own. It takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VSwitch` prop, such as `label`, `color`, `inset`, `true-value`, and `false-value`.

## Value

`true` or `false`, or its `true-value` and `false-value`. An untouched switch is sent as `false`.

## Example

```vue
<script setup>
import { VqForm, VqSwitch, VqSubmitBtn } from "@qnx/vuetify";
</script>

<template>
  <VqForm action="settings" method="PUT">
    <VqSwitch name="notifications" label="Email me about new classes" />
    <VqSwitch name="profile" label="Public profile" true-value="public" false-value="private" />
    <VqSubmitBtn>Save</VqSubmitBtn>
  </VqForm>
</template>
```
