# VqTableFilter

A filter form for the `VqDataTable` or `VqList` with the same `id`. Changing a field fetches the first page again, with the form's values in the query.

For a single search field, the table's or list's own `search` prop is simpler.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | required | The `id` of the table or list. |
| `validOnly` | `boolean` | `false` | Sends only valid values. While a field has an error, the last valid values are kept. |
| `validateOn` | `"input" \| "blur" \| "submit"` | `"submit"` | When the fields validate. With `valid-only`, use `"input"` or `"blur"` so that the user sees the error. |

It also takes the props of vee-validate's [`Form`](https://vee-validate.logaretm.com/v4/api/form/), such as `initial-values` and `validation-schema`.

## Slots

| Slot | Description |
|------|-------------|
| `default` | The filter fields: any [form field](/components/form#fields). |

## Template ref

| Method | Description |
|--------|-------------|
| `reset()` | Puts the starting values back, and fetches again. A `type="reset"` button in the filter does the same. |

## Example

The starting values are in the first request. `filter-debounce` on the table waits for a pause in typing, instead of sending a request for each key.

```vue
<script setup>
import { VqDataTable, VqSelect, VqTableFilter, VqTextField } from "@qnx/vuetify";

const headers = [
  { title: "Name", key: "name" },
  { title: "Status", key: "status" },
];
</script>

<template>
  <VqTableFilter id="users" :initial-values="{ status: 'active' }">
    <VqTextField name="search" label="Search" />
    <VqSelect name="status" label="Status" :items="['active', 'archived']" clearable />
    <v-btn type="reset">Clear</v-btn>
  </VqTableFilter>

  <VqDataTable id="users" action="users" :headers="headers" :filter-debounce="300" />
</template>
```

Put all the fields in one filter: a table or list takes the values of only one. They are gone once the filter leaves the page, so to keep them, save them yourself and pass them as `initial-values`.

## Only valid values

```vue
<script setup>
import { VqList, VqTableFilter, VqTextField } from "@qnx/vuetify";

const minLength = (value) => !value || value.length >= 3 || "Type at least 3 characters";
</script>

<template>
  <VqTableFilter id="posts" valid-only validate-on="input">
    <VqTextField name="search" label="Search" :rules="[minLength]" />
  </VqTableFilter>

  <VqList id="posts" action="posts" item-title="title" item-value="id" />
</template>
```
