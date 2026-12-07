# VqColorPicker

A validated color input. Wraps Vuetify's `VColorInput`: a text field that opens a color picker in a menu.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VColorInput`](https://vuetifyjs.com/api/v-color-input): text field props such as `label` and `variant`, and picker props such as `mode`, `swatches` and `hide-canvas`. The menu has OK and Cancel buttons; `hide-actions` applies the color as it changes instead.

## Model

`v-model` is optional. It holds a color string such as `#1867C0`, the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqColorPicker } from "@qnx/vuetify";

const brandColor = ref("#1867C0");
</script>

<template>
  <VqForm action="profile">
    <VqColorPicker v-model="brandColor" name="brandColor" label="Brand color" />
  </VqForm>
  <p>Current value: {{ brandColor }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes. Other listeners and slots go to `VColorInput`.

## Value

A string such as `#FF0000`.

::: info Changed in 1.0
The picker was a `VColorPicker` in a menu or dialog, set by a `type` prop. It's now `VColorInput`, without `type`.
:::

## Example

```vue
<script setup>
import { VqForm, VqColorPicker, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  brandColor: string().required("Brand color is required"),
});
</script>

<template>
  <VqForm action="branding" method="PUT" :validation-schema="schema">
    <VqColorPicker name="brandColor" label="Brand color" />
    <VqSubmitBtn>Save</VqSubmitBtn>
  </VqForm>
</template>
```

## Without the canvas

```vue
<template>
  <VqColorPicker name="themeColor" label="Theme color" hide-canvas hide-actions />
</template>
```
