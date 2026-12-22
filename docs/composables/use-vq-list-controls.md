# useVqListControls

Controls the `VqDataTable` or `VqList` with a given `id` from anywhere in the app: refetch it, or change rows it has already loaded without refetching. Call it where Pinia is active, such as in `setup`.

## Parameters

| Param | Type | Description |
|-------|------|-------------|
| `id` | `string` | The `id` of the table or list. |

Pass the row type to have keys suggested and values checked: `useVqListControls<User>("users")`.

## Returns

| Method | Description |
|--------|-------------|
| `reload()` | Refetches. A table stays on its page. |
| `reset()` | Refetches from page 1. It doesn't clear the fields of a `VqTableFilter`; the filter's own [`reset()`](/components/data/vq-table-filter#clearing-the-filter) does. |
| `updateItem(itemId, row)` | Replaces a loaded row. |
| `updateItem(itemId, key, value)` | Sets one key of a loaded row. |
| `removeItem(itemId)` | Removes a loaded row, and drops it from the selection. |

They work on tables and lists, with or without a `VqTableFilter`. Since 1.0.0-beta.2, `reload()` and `reset()` warn in the console when no table or list has that `id`.

Rows are found by the `item-value` of their table or list, else by their `id` key. Ids match loosely: `"7"`, such as a route param, finds the row whose id is the number `7`. When no row matches, nothing changes and an error naming the id and the list is logged.

## Example

```vue
<script setup>
import { VqDataTable, useVqListControls } from "@qnx/vuetify";
import { useAsyncAxios } from "@qnx/composables";

const headers = [
  { title: "Name", key: "name" },
  { title: "Status", key: "status" },
  { title: "", key: "actions", sortable: false },
];

const users = useVqListControls("users");

const deactivate = async (user) => {
  await useAsyncAxios(`users/${user.id}/status`, { method: "PUT", data: { status: "inactive" } });
  users.updateItem(user.id, "status", "inactive");
};
</script>

<template>
  <v-btn prepend-icon="mdi-refresh" @click="users.reload()">Refresh</v-btn>

  <VqDataTable id="users" action="users" :headers="headers">
    <template #item.actions="{ item }">
      <v-btn variant="text" @click="deactivate(item)">Deactivate</v-btn>
    </template>
  </VqDataTable>
</template>
```

To delete a row with a confirmation dialog, use [`VqDataTableItemAction`](/components/data/vq-data-table-item-action), which reloads the table for you.

::: info Replaces
`useFormFilterRepository`, `updateItemKeyValue`, `updateItemValue` and `deleteItemValue`, which 1.0.0-beta.2 removes. See [what to write instead](/composables/#removed-in-1-0-0-beta-2).
:::
