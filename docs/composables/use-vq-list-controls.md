# useVqListControls

Controls a `VqDataTable` or `VqList` by its `id`, from anywhere in the app: reloads it, or changes rows it has already loaded.

## Parameters

| Param | Type | Description |
|-------|------|-------------|
| `id` | `string` | The `id` of the table or list. |

Pass the row type to have keys and values checked: `useVqListControls<User>("users")`. Call it in `setup` or in a store action.

## Returns

| Method | Description |
|--------|-------------|
| `reload()` | Fetches again. A table stays on its page. |
| `reset()` | Fetches again from page 1. It doesn't clear a `VqTableFilter`, which has a [`reset()`](/components/data/vq-table-filter#template-ref) of its own. |
| `updateItem(itemId, key, value)` | Changes one key of a loaded row. |
| `updateItem(itemId, row)` | Replaces a loaded row. |
| `removeItem(itemId)` | Removes a loaded row, and unselects it. |

Rows are found by the `item-value` of the table or list, or by their `id`.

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
