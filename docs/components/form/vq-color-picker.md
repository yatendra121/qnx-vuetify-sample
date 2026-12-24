# VqColorPicker

A color input for a form: a text field with a color picker in a menu. Wraps Vuetify's [`VColorInput`](https://vuetifyjs.com/en/api/v-color-input/). Outside a form, use `VColorInput` itself.

## Props

None of its own. It takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VColorInput` prop, such as `label`, `mode`, `show-swatches`, and `hide-canvas`.

The menu has OK and Cancel buttons. With `hide-actions`, the value changes as the user picks.

## Example

The form stores a color string, such as `#FF0000`.

```vue
<script setup>
import { VqForm, VqColorPicker, VqSubmitBtn } from "@qnx/vuetify";
</script>

<template>
  <VqForm action="branding" method="PUT" :initial-values="{ primary: '#1867C0' }">
    <VqColorPicker name="primary" label="Primary color" />
    <VqColorPicker name="accent" label="Accent color" show-swatches hide-canvas hide-actions />
    <VqSubmitBtn>Save</VqSubmitBtn>
  </VqForm>
</template>
```
