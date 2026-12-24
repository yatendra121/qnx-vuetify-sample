# VqDataTable

A table that fetches its rows from your API, one page at a time, with server-side sorting. Wraps Vuetify's [`VDataTableServer`](https://vuetifyjs.com/en/api/v-data-table-server/).

For rows that your app already has, use Vuetify's [`VDataTable`](https://vuetifyjs.com/en/api/v-data-table/). It pages, sorts, and searches them in the browser.

## Live demo

<VDemo>
  <DataTableExample />
</VDemo>

The demo uses a mock API.

::: details View source code
<<< ../../../src/components/examples/data/DataTableExample.vue
:::

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `action` | `string` | required | URL to fetch from. See the [request and response](/guide/server-contract#vqdatatable). |
| `id` | `string` | generated | Links the table to a `VqTableFilter` or `useVqListControls`. See [The id](/components/data#the-id). |
| `search` | `string` | `undefined` | Sent as `search`. |
| `params` | `object` | `undefined` | Extra query values, such as `{ status: "active" }`. |
| `filterDebounce` | `number \| string` | `0` | Delay in ms before a changed filter or `search` is sent. |
| `page` | `number \| string` | `1` | The page, for `v-model:page`. |
| `itemsPerPage` | `number \| string` | `10` | Rows per page, for `v-model:items-per-page`. |
| `sortBy` | `{ key, order }[]` | `[]` | The sorting, for `v-model:sort-by`. |
| `modelValue` | `unknown[]` | `undefined` | The [selected rows](#selecting-rows), for `v-model`. |
| `keepSelection` | `boolean` | `false` | Keeps the selection when a filter, `search`, `params`, or `action` changes. |
| `serialNo` | `boolean` | `false` | Adds a first `#` column that numbers the rows across pages. |
| `loadingColor` | `string` | `"primary"` | Colour of the progress bar. |
| `method` | `HttpMethod` | `"GET"` | HTTP method. |

It also takes any `VDataTableServer` prop except `items` and `items-length`, such as `headers`, `show-select`, `item-value`, and `density`.

Changing any prop of the request fetches again. A new filter, `search`, `params`, `action`, or page size starts from page 1.

## Events

| Event | Payload | Fires when |
|-------|---------|------------|
| `error` | `unknown` | A page failed to load. |
| `update:modelValue` | `unknown[]` | The selection changed. |
| `update:page` | `number` | The table moved to another page. |

Every other event is `VDataTableServer`'s own.

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `error` | `{ error, retry, props }` | Replaces the message and Retry button shown when a page fails to load. |

Every other slot is `VDataTableServer`'s own, such as `item.<key>` for a cell and `item` for a whole row.

## Template ref

| Method | Description |
|--------|-------------|
| `reload()` | Fetches the current page again. |

## Example

```vue
<script setup>
import { ref } from "vue";
import { VqDataTable } from "@qnx/vuetify";

const search = ref("");

const headers = [
  { title: "Name", key: "name" },
  { title: "Email", key: "email" },
  { title: "Status", key: "status", sortable: false },
];
</script>

<template>
  <v-text-field v-model="search" label="Search" />

  <VqDataTable
    action="users"
    :headers="headers"
    :search="search"
    :filter-debounce="300"
    :sort-by="[{ key: 'name', order: 'asc' }]"
    serial-no
  >
    <template #item.status="{ item }">
      <v-chip :color="item.status === 'active' ? 'success' : 'error'" :text="item.status" />
    </template>
  </VqDataTable>
</template>
```

For several filter fields, use a [`VqTableFilter`](/components/data/vq-table-filter). For a typed `item`, use [`useVqDataTable`](/composables/use-vq-data-table).

## Selecting rows

With `show-select`, `v-model` holds the `item-value` of each selected row, its `id` by default. The selection is kept across pages and sorting. It is cleared when a filter, `search`, `params`, or `action` changes, unless you set `keep-selection`.

```vue
<script setup>
import { ref } from "vue";
import { VqDataTable } from "@qnx/vuetify";

const selected = ref([]);
const headers = [{ title: "Name", key: "name" }];
</script>

<template>
  <VqDataTable v-model="selected" action="users" :headers="headers" show-select />
  <p>{{ selected.length }} selected</p>
</template>
```

## When loading fails

The table shows a message with a Retry button. To show your own, use the `error` slot:

```vue
<script setup>
import { VqDataTable } from "@qnx/vuetify";

const headers = [{ title: "Name", key: "name" }];
</script>

<template>
  <VqDataTable action="users" :headers="headers">
    <template #error="{ props }">
      <v-alert type="error" text="Couldn't load the users.">
        <template #append>
          <v-btn v-bind="props" text="Try again" />
        </template>
      </v-alert>
    </template>
  </VqDataTable>
</template>
```

## Limitations

- `search` is sent to your API. It doesn't filter the rows on the page, as `VDataTable`'s does.
- The page and the sorting aren't kept in the URL. To keep them, bind `v-model:page`, `v-model:items-per-page`, and `v-model:sort-by` to the route's query.

<script setup>
import DataTableExample from '../../../src/components/examples/data/DataTableExample.vue'
</script>
