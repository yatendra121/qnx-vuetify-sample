# VqSlider

A validated slider. Wraps Vuetify's `VSlider` and binds to the parent form by `name`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VSlider`](https://vuetifyjs.com/api/v-slider), including `min`, `max`, `step`, `thumb-label`, and `show-ticks`.

## Model

`v-model` is optional. It holds a `number`, the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqSlider } from "@qnx/vuetify";

const value = ref(50);
</script>

<template>
  <VqForm action="profile">
    <VqSlider v-model="value" name="intensity" label="Intensity" thumb-label />
  </VqForm>
  <p>Current value: {{ value }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes, from the input or from the form. Other listeners and slots go to `VSlider`. An `error-messages` attribute is shown after the validation error.

## Value

A slider always shows a value, so it starts at `min` (0 by default) when the form has no value for it, and an untouched slider is submitted as it shows. An `initial-values` entry wins.

```vue
<script setup>
import { VqForm, VqSlider, VqSubmitBtn } from "@qnx/vuetify";
import { number, object } from "yup";

const schema = object({
  volume: number().min(10, "Use at least 10"),
});
</script>

<template>
  <VqForm action="settings" :validation-schema="schema">
    <VqSlider name="volume" label="Volume" :step="5" thumb-label="always" />
    <VqSubmitBtn />
  </VqForm>
</template>
```

For a range with two ends, use [`VqRangeSlider`](/components/form/vq-range-slider).
