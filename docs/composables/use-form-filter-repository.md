# useVqListControls and useFormFilterRepository

Refetches a `VqDataTable` or `VqList` from outside it, with or without a `VqTableFilter`. Call them where Pinia is active, such as in `setup`.

Use `useVqListControls` unless you already have the filter key. The two differ only in what they take:

| Composable | Param | Example |
|------------|-------|---------|
| `useVqListControls(id)` | The table's or list's `id` | `useVqListControls("posts")` |
| `useFormFilterRepository(formKey)` | The `id` followed by `_filter` | `useFormFilterRepository("posts_filter")` |

## Returns

| Method | `VqDataTable` | `VqList` |
|--------|---------------|----------|
| `reload()` | Refetches the current page. | Refetches from page 1. |
| `reset()` | Returns to page 1 and fetches it. | Refetches from page 1. |

Neither clears a filter's fields.

## Refreshing a list

```vue
<script setup>
import { VqList, VqTextField, VqTableFilter, useVqListControls } from "@qnx/vuetify";

const { reload } = useVqListControls("posts");
</script>

<template>
  <VqTableFilter id="posts">
    <VqTextField name="search" label="Search" />
  </VqTableFilter>

  <v-btn prepend-icon="mdi-refresh" @click="reload">Refresh</v-btn>

  <VqList id="posts" action="posts">
    <template #default="{ items }">
      <v-list-item v-for="post in items" :key="post.id" :title="post.title" />
    </template>
  </VqList>
</template>
```

## Refreshing a table

```vue
<script setup>
import { VqDataTable, useVqListControls } from "@qnx/vuetify";

const headers = [{ title: "Name", key: "name" }];
const { reload } = useVqListControls("users");
</script>

<template>
  <v-btn prepend-icon="mdi-refresh" @click="reload">Refresh</v-btn>
  <VqDataTable id="users" action="users" :headers="headers" />
</template>
```
