# VqDataTable

A table that fetches its rows from your API, with server-side pagination and sorting. Wraps Vuetify's `VDataTableServer`.

## Live demo

<VDemo>
  <DataTableExample />
</VDemo>

The demo uses an in-browser mock API.

::: details View source code
<<< ../../../src/components/examples/data/DataTableExample.vue
:::

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | generated | Needed only to link the table: a `VqTableFilter` with the same `id` filters it, and [`useVqListControls(id)`](/composables/use-vq-list-controls) reloads it or changes its rows. |
| `action` | `string` | required | URL to fetch from. See the [Server Contract](/guide/server-contract#vqdatatable). A change refetches from page 1. |
| `method` | `HttpMethod` | `"GET"` | HTTP method. |
| `page` | `number \| string` | `1` | Page shown first. A later change moves the table to that page. |
| `itemsPerPage` | `number \| string` | `10` | Rows per page. |
| `sortBy` | `{ key, order }[]` | `[]` | Starting sort. The user can change it from the column headers. |
| `search` | `string` | `undefined` | Sent as `search`. A change refetches from page 1, after `filterDebounce`. |
| `params` | `object` | `undefined` | Extra query values sent with every request, such as `{ status: "active" }`. A change refetches from page 1. |
| `filterDebounce` | `number \| string` | `0` | Delay in ms before a filter or `search` change refetches. |
| `serialNo` | `boolean` | `false` | Adds a first `#` column numbering the rows across pages. Needs `headers`. |
| `loadingColor` | `string` | `"primary"` | Colour of the progress bar while a page loads. |
| `modelValue` | `unknown[]` | `undefined` | The selected rows' `item-value`s, for `v-model` with `show-select`. |
| `keepSelection` | `boolean` | `false` | Keeps the selection when a filter, `search`, `params` or `action` changes. By default it's cleared then. |

Any other attribute goes to [`VDataTableServer`](https://vuetifyjs.com/api/v-data-table-server), including `headers`, `show-select` and `item-value`. `filterDebounce` and `loadingColor` can also be set app-wide with `createVuetify({ defaults: { VqDataTable: { ... } } })`.

## Events

| Event | Payload | Fires when |
|-------|---------|------------|
| `error` | `unknown` | A request failed. A request superseded by a newer one doesn't emit. |
| `update:modelValue` | `unknown[]` | The selection changed. |

Other listeners go to `VDataTableServer`, such as `@update:options`.

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `error` | `VqLoadErrorSlotProps` | Replaces the message and Retry button shown when a page fails to load. Gets `{ error, retry, props }`. |

Every other slot goes to `VDataTableServer`. The one you'll use most is `item`, which renders a row:

| Slot prop | Description |
|-----------|-------------|
| `item` | The row object from your API. |
| `index` | The row's position on the current page, starting at `0`. |

For an action button in each row, see [`VqDataTableItemAction`](/components/data/vq-data-table-item-action).

## Basic example

```vue
<script setup>
import { VqDataTable } from "@qnx/vuetify";

const headers = [
  { title: "Name", key: "name" },
  { title: "Email", key: "email" },
];
</script>

<template>
  <VqDataTable action="users" :headers="headers" serial-no />
</template>
```

Without an `item` slot, cells come from each header's `key`, and `serial-no` adds the `#` column.

## Custom rows and filters

With an `item` slot, render [`VqSerialNo`](/components/data/vq-serial-no) yourself.

```vue
<script setup>
import { VqDataTable, VqSerialNo, VqTableFilter, VqTextField, collectVqHeaders } from "@qnx/vuetify";

const headers = collectVqHeaders([
  { title: "Name", key: "name" },
  { title: "Status", key: "status" },
]);
</script>

<template>
  <VqTableFilter id="members">
    <VqTextField name="search" label="Search" />
  </VqTableFilter>

  <VqDataTable
    id="members"
    action="members"
    :headers="headers"
    :items-per-page="20"
    :sort-by="[{ key: 'status', order: 'desc' }]"
  >
    <template #item="{ item }">
      <tr>
        <VqSerialNo />
        <td>{{ item.name }}</td>
        <td>
          <v-chip :color="item.status === 'active' ? 'success' : 'error'">{{ item.status }}</v-chip>
        </td>
      </tr>
    </template>
  </VqDataTable>
</template>
```

For a typed `item`, see [`useVqDataTable`](/composables/use-vq-data-table).

<script setup>
import DataTableExample from '../../../src/components/examples/data/DataTableExample.vue'
</script>
