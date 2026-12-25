# VqDataTableItemAction

A button for one row that asks for confirmation, sends a request, and reloads the table or list it is in. By default it deletes the row. Wraps Vuetify's [`VBtn`](https://vuetifyjs.com/en/api/v-btn/).

Use it for an action that needs only a yes. For one with a form, such as an edit, open a dialog of your own, and reload the table with [`useVqListControls`](/composables/use-vq-list-controls).

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `action` | `string` | required | URL of the request. `/{itemId}` is added to it. |
| `itemId` | `string \| number` | required | Id of the row. |
| `method` | `HttpMethod` | `"DELETE"` | HTTP method. |
| `icon` | a Vuetify icon | a delete icon | Icon of the button. |
| `tooltip` | `string` | `"Delete"` | Tooltip and accessible label of the button. |
| `title` | `string` | `"Confirmation"` | Title of the dialog. |
| `description` | `string` | `"Are you sure you want to delete this record?"` | Text of the dialog. |
| `dialogProps` | `object` | `undefined` | Props for the dialog, a [`VDialog`](https://vuetifyjs.com/en/api/v-dialog/), such as `{ maxWidth: 600 }`. It is 400px wide by default. |
| `listId` | `string` | the one around it | `id` of the table or list to reload, for a button outside it. |

It also takes any `VBtn` prop, such as `color`, `size`, and `disabled`. The default texts come from the [locale](/composables/set-vq-locale).

## Events

| Event | Payload | Fires when |
|-------|---------|------------|
| `success` | [`ApiResponse`](/guide/api-responses#reading-a-response) | The request succeeded. |
| `error` | `unknown` | The request failed. |

You don't need them for the message or the reload:

- On success, the dialog closes, the response's `message` is shown, and the table or list reloads.
- On failure, the error is shown, and the dialog stays open.

The messages show in a [`VqMessageQueue`](/components/feedback/vq-message-queue), which you mount once in your app.

The request has no body. When your API needs one, [send your own request](/guide/api-responses#sending-your-own-request).

## Example

To do something other than delete, set `method`, `icon`, and the texts:

```vue
<script setup>
import { VqDataTable, VqDataTableItemAction } from "@qnx/vuetify";

const headers = [
  { title: "Name", key: "name" },
  { title: "", key: "actions", sortable: false },
];
</script>

<template>
  <VqDataTable action="members" :headers="headers">
    <template #item.actions="{ item }">
      <!-- DELETE members/7 -->
      <VqDataTableItemAction action="members" :item-id="item.id" color="error" />

      <!-- POST members/archive/7 -->
      <VqDataTableItemAction
        action="members/archive"
        :item-id="item.id"
        method="POST"
        icon="mdi-archive"
        tooltip="Archive"
        title="Archive member"
        :description="`${item.name} will be hidden from the list.`"
      />
    </template>
  </VqDataTable>
</template>
```
