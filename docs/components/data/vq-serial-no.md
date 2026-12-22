# VqSerialNo

A table cell that shows a row number. It renders a `<td>` for use in an `item` slot of `VqDataTable`.

::: tip Without an item slot
`<VqDataTable serial-no>` adds a numbered `#` column by itself, counting across pages. Use `VqSerialNo` only when you render the rows yourself.
:::

## Props

None. It numbers the row across pages: with 10 rows per page, page 2 starts at 11.

## Example

Pair it with [`collectVqHeaders`](/composables/collect-vq-headers) for the `#` header.

```vue
<script setup>
import { VqDataTable, VqSerialNo, collectVqHeaders } from "@qnx/vuetify";

const headers = collectVqHeaders([{ title: "Name", key: "name" }]);
</script>

<template>
  <VqDataTable action="users" :headers="headers">
    <template #item="{ item }">
      <tr>
        <VqSerialNo />
        <td>{{ item.name }}</td>
      </tr>
    </template>
  </VqDataTable>
</template>
```

::: warning Changed in 1.0.0-beta.2
The `index` prop is gone: `<VqSerialNo :index="index + 1" />` is `<VqSerialNo />`. It works in the `item` slot of a table only. Anywhere else, write `<td>{{ index + 1 }}</td>`.
:::
