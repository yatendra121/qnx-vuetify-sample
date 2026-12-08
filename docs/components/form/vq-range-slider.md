# VqRangeSlider

A validated range slider with two ends. Wraps Vuetify's `VRangeSlider` and binds to the parent form by `name`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VRangeSlider`](https://vuetifyjs.com/api/v-range-slider), including `min`, `max`, `step`, `strict`, and `thumb-label`.

## Model

`v-model` is optional. It holds `[start, end]`, the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqRangeSlider } from "@qnx/vuetify";

const value = ref([20, 80]);
</script>

<template>
  <VqForm action="profile">
    <VqRangeSlider v-model="value" name="price" label="Price" thumb-label />
  </VqForm>
  <p>Current value: {{ value }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes, from the input or from the form. Other listeners and slots go to `VRangeSlider`. An `error-messages` attribute is shown after the validation error.

## Value

It starts at `[min, max]` (`[0, 100]` by default) when the form has no value for it, so an untouched range is submitted as the full range. An `initial-values` entry wins.

## As a table filter

In a [`VqTableFilter`](/components/data/vq-table-filter), moving either end reloads the table. The range is sent as `price[0]` and `price[1]` in the query string.

```vue
<template>
  <VqTableFilter id="products">
    <VqRangeSlider name="price" label="Price" :max="500" :step="10" thumb-label />
  </VqTableFilter>
  <VqDataTable id="products" action="products" :headers="headers" />
</template>
```
