# VqDataTableItemAction

A row button that asks for confirmation, sends a request for that row, shows the server's message, and reloads the table. By default it deletes the row.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `action` | `string` | required | URL of the request. `/{itemId}` is appended. |
| `itemId` | `string \| number` | required | Id of the row, appended to `action` URL-encoded. |
| `method` | `HttpMethod` | `"DELETE"` | HTTP method. Set it, with `icon` and `tooltip`, for an action other than delete. |
| `id` | `string` | the enclosing table or list | `id` of the `VqDataTable` or `VqList` to reload once the request succeeds. |
| `title` | `string` | locale `confirmTitle` | Title of the confirmation dialog. |
| `description` | `string` | locale `confirmDeleteDescription` | Text of the confirmation dialog. |
| `icon` | `string` | a delete icon | Icon of the button. |
| `tooltip` | `string` | locale `deleteTooltip` | Tooltip and accessible label of the button. |
| `dialogProps` | `object` | `{ maxWidth: 400 }` | Props for the confirmation `VDialog`, merged over the default `maxWidth: 400`, such as `{ maxWidth: 600 }`. |

Any other attribute goes to the button, a [`VBtn`](https://vuetifyjs.com/api/v-btn). It defaults to `color="primary"`, `variant="text"` and `density="comfortable"`, so it fits a compact row.

## Behaviour

1. Clicking the button opens a confirmation dialog, announced to screen readers as an `alertdialog`.
2. Confirm sends the request. Clicking it again while the request runs does nothing.
3. On success the dialog closes, the response's `message` is shown through [`VqMessageQueue`](/components/feedback/vq-message-queue), and the table or list reloads. A deleted row also leaves the selection.
4. On failure the error is shown through `VqMessageQueue`, and the dialog stays open.
5. When the dialog closes, focus goes back to the button.

Mount a `VqMessageQueue` somewhere in the app to see the messages.

## Example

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
      <VqDataTableItemAction action="members" :item-id="item.id" />
    </template>
  </VqDataTable>
</template>
```

## Another action

```vue
<script setup>
import { VqDataTableItemAction } from "@qnx/vuetify";

defineProps({ member: { type: Object, required: true } });
</script>

<template>
  <VqDataTableItemAction
    action="members/archive"
    :item-id="member.id"
    method="POST"
    icon="mdi-archive"
    tooltip="Archive"
    title="Archive member"
    description="The member will be hidden from the list."
  />
</template>
```

::: info Deprecated name
`VqDatatableItemAction`, with a lower-case `t`, is still exported as an alias of `VqDataTableItemAction` but isn't registered by the plugin. Import `VqDataTableItemAction` instead.
:::
