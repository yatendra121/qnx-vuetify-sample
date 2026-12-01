# VqDatatableItemAction

An icon button for a table row. It asks for confirmation, sends a request for the row to `{action}/{itemId}`, shows the response's message, and reloads the table with the same `id`.

It's a named export and isn't registered by the plugin, so import it where you use it. Messages need a mounted [`VqMessageQueue`](/composables/use-message-instance).

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | Required | The `id` of the table or list to reload. |
| `action` | `string` | `"user/change-status"` | URL of the request; `/{itemId}` is appended. |
| `method` | `string` | `"PUT"` | HTTP method. |
| `item-id` | `string \| number` | `"0"` | The row's id. |
| `title` | `string` | Locale's `confirmTitle` | Dialog title. |
| `description` | `string` | Locale's `confirmDeleteDescription` | Dialog text. |
| `tooltip` | `string` | Locale's `changeStatusTooltip` | Tooltip and accessible label. |
| `icon` | `string` | A delete icon | Button icon. |

Other attributes, such as `color` and `size`, go to the button.

## Example

```vue
<script setup>
import { VqDataTable, VqDatatableItemAction } from "@qnx/vuetify";

const headers = [
  { title: "Name", key: "name" },
  { title: "", key: "actions", sortable: false },
];
</script>

<template>
  <VqDataTable id="users" action="users" :headers="headers">
    <template #item.actions="{ item }">
      <VqDatatableItemAction id="users" action="users" method="DELETE" :item-id="item.id" />
    </template>
  </VqDataTable>
</template>
```
