# Data Components

Components that fetch from your API. See the [Server Contract](/guide/server-contract) for the response shape they need.

| Component | Description |
|-----------|-------------|
| [`VqDataTable`](/components/data/vq-data-table) | Server-side paginated table |
| [`VqDataTableItemAction`](/components/data/vq-data-table-item-action) | Confirmed row action, such as delete |
| [`VqSerialNo`](/components/data/vq-serial-no) | Row number cell |
| [`VqList`](/components/data/vq-list) | List that appends each page it fetches |
| [`VqListLoadMoreBtn`](/components/data/vq-list-load-more-btn) | Load more button you place yourself in a `VqList` |
| [`VqTableFilter`](/components/data/vq-table-filter) | Filter form paired to a table or list by `id` |

Related helpers: [`useVqDataTable`](/composables/use-vq-data-table), [`useVqList`](/composables/use-vq-list), [`useVqListControls`](/composables/use-vq-list-controls), and [`collectVqHeaders`](/composables/collect-vq-headers).

## How the id works

A table or list keeps its rows under its `id`, which is generated when you don't set one. `VqTableFilter` stores its values under the same `id`, so the two find each other wherever they are on the page. [`useVqListControls`](/composables/use-vq-list-controls) uses it too.

```vue
<script setup>
import { VqList, VqTableFilter, VqTextField } from "@qnx/vuetify";
</script>

<template>
  <VqTableFilter id="posts">
    <VqTextField name="search" label="Search" />
  </VqTableFilter>

  <VqList id="posts" action="posts" :items-per-page="15">
    <template #default="{ items }">
      <v-list-item v-for="post in items" :key="post.id" :title="post.title" />
    </template>
  </VqList>
</template>
```

The list shows its own Load more button below the items until every page is loaded.
