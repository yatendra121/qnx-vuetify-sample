# VqRangeSlider

A slider with two ends for a form. Wraps Vuetify's [`VRangeSlider`](https://vuetifyjs.com/en/api/v-range-slider/). Outside a form, use `VRangeSlider` itself.

## Props

None of its own. It takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VRangeSlider` prop, such as `label`, `min`, `max`, `step`, `strict`, and `thumb-label`.

## Value

`[start, end]`. It starts at `[min, max]` (`[0, 100]` by default) unless the form's `initial-values` have one, so an untouched range is sent in full.

## Example

In a [`VqTableFilter`](/components/data/vq-table-filter), moving either end reloads the table. The range is sent as `price[0]` and `price[1]`.

```vue
<script setup>
import { VqDataTable, VqRangeSlider, VqTableFilter } from "@qnx/vuetify";

const headers = [
  { title: "Name", key: "name" },
  { title: "Price", key: "price" },
];
</script>

<template>
  <VqTableFilter id="products">
    <VqRangeSlider name="price" label="Price" :max="500" :step="10" thumb-label />
  </VqTableFilter>

  <VqDataTable id="products" action="products" :headers="headers" :filter-debounce="300" />
</template>
```
