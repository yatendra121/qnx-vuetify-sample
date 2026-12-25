# VqSlider

A slider for a form. Wraps Vuetify's [`VSlider`](https://vuetifyjs.com/en/api/v-slider/). Outside a form, use `VSlider` itself. For a range with two ends, use [`VqRangeSlider`](/components/form/vq-range-slider).

## Props

None of its own. It takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VSlider` prop, such as `label`, `min`, `max`, `step`, and `thumb-label`.

## Value

A `number`. It starts at `min` (0 by default) unless the form's `initial-values` have one, so an untouched slider is sent as it shows. For a number that the user may leave empty, use [`VqNumberInput`](/components/form/vq-number-input).

## Example

```vue
<script setup>
import { VqForm, VqSlider, VqSubmitBtn } from "@qnx/vuetify";
</script>

<template>
  <VqForm action="settings" :initial-values="{ volume: 40 }">
    <VqSlider name="volume" label="Volume" :step="5" thumb-label />
    <VqSubmitBtn>Save</VqSubmitBtn>
  </VqForm>
</template>
```
