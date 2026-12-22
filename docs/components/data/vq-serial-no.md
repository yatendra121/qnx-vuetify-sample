# VqSerialNo

A table cell with the row's number, counted across pages. Use it to start a row that you render yourself in the `item` slot of a [`VqDataTable`](/components/data/vq-data-table).

If you don't use the `item` slot, you don't need it: `serial-no` on the table is enough.

## Props

None.

## Example

`serial-no` adds the `#` column to the headers, and `VqSerialNo` fills it.

```vue
<script setup>
import { VqDataTable, VqSerialNo } from "@qnx/vuetify";

const headers = [
  { title: "Name", key: "name" },
  { title: "Email", key: "email" },
];
</script>

<template>
  <VqDataTable action="users" :headers="headers" serial-no>
    <template #item="{ item }">
      <tr>
        <VqSerialNo />
        <td>{{ item.name }}</td>
        <td>{{ item.email }}</td>
      </tr>
    </template>
  </VqDataTable>
</template>
```
