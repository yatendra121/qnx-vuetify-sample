# Data Components

Tables and lists that fetch their pages from your API. See the [Server Contract](/guide/server-contract) for the requests and responses.

| Component | Description |
|-----------|-------------|
| [`VqDataTable`](/components/data/vq-data-table) | A table with server-side pages and sorting |
| [`VqDataTableItemAction`](/components/data/vq-data-table-item-action) | A row button with a confirmation dialog, such as delete |
| [`VqSerialNo`](/components/data/vq-serial-no) | A row number cell, for rows you render yourself |
| [`VqList`](/components/data/vq-list) | A list that adds each page to the ones it has |
| [`VqListLoadMoreBtn`](/components/data/vq-list-load-more-btn) | A Load more button you place yourself |
| [`VqTableFilter`](/components/data/vq-table-filter) | A filter form for a table or list |

## The id

A table or list needs an `id` only when something else has to find it:

- a [`VqTableFilter`](/components/data/vq-table-filter) with the same `id` filters it
- [`useVqListControls(id)`](/composables/use-vq-list-controls) reloads it, or changes its rows, from anywhere in the app

```vue
<script setup>
import { VqList, VqTableFilter, VqTextField } from "@qnx/vuetify";
</script>

<template>
  <VqTableFilter id="posts">
    <VqTextField name="search" label="Search" />
  </VqTableFilter>

  <VqList id="posts" action="posts" item-title="title" item-value="id" />
</template>
```
