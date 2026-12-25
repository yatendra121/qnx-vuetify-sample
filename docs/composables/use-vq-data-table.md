# useVqDataTable

Returns [`VqDataTable`](/components/data/vq-data-table) typed for your rows, so that slots such as `item.name` get your row type. It works exactly like `VqDataTable`.

## Type Parameter

`useVqDataTable<TItem>()`, where `TItem` is the type of a row. The props that take a function of a row, such as `item-value` and `row-props`, are typed too.

## Returns

The component, a `VqDataTableComponent<TItem>`. Call it in `<script setup>`, and use the result in the template.

## Example

```vue
<script setup lang="ts">
import { useVqDataTable } from "@qnx/vuetify";

interface User {
  id: number;
  name: string;
  status: "active" | "inactive";
}

const UserTable = useVqDataTable<User>();

const headers = [
  { title: "Name", key: "name" },
  { title: "Status", key: "status" },
];
</script>

<template>
  <UserTable action="users" :headers="headers">
    <template #item.status="{ item }">
      <v-chip :color="item.status === 'active' ? 'success' : 'error'" :text="item.status" />
    </template>
  </UserTable>
</template>
```
