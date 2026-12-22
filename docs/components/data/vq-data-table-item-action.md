# VqDataTableItemAction

A row button that asks for confirmation, sends a request for that row, shows the server's message, and reloads the table. By default it deletes the row.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `action` | `string` | required | URL of the request. `/{itemId}` is appended. |
| `itemId` | `string \| number` | required | Id of the row, appended to `action` URL-encoded. |
| `method` | `HttpMethod` | `"DELETE"` | HTTP method. Set it, with `icon` and `tooltip`, for an action other than delete. |
| `listId` | `string` | the enclosing table or list | `id` of the `VqDataTable` or `VqList` to reload once the request succeeds, for a button outside it. Before 1.0.0-beta.2, it was `id`. |
| `title` | `string` | locale `confirmTitle` | Title of the confirmation dialog. |
| `description` | `string` | locale `confirmDeleteDescription` | Text of the confirmation dialog. |
| `icon` | `string`, or a component since 1.0.0-beta.2 | a delete icon | Icon of the button. |
| `tooltip` | `string` | locale `deleteTooltip` | Tooltip and accessible label of the button. |
| `dialogProps` | `object` | `undefined` | Props for the confirmation `VDialog`, such as `{ maxWidth: 600 }`. It is 400px wide unless these, or your app's `defaults: { VDialog }`, set a width. |

Any other attribute goes to the button, a [`VBtn`](https://vuetifyjs.com/api/v-btn). It defaults to `color="primary"`, `variant="text"` and `density="comfortable"`, so it fits a compact row.

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `success` | `ApiResponse` | The request succeeded. |
| `error` | `unknown` | The request failed. Gets what it threw, usually an `AxiosError`. |

The message and the reload need no listener; use the events for something of your own, such as updating a counter.

## Behaviour

1. Clicking the button opens a confirmation dialog, announced to screen readers as an `alertdialog`.
2. Confirm sends the request. Clicking it again while the request runs does nothing.
3. On success the dialog closes, the response's `message` is shown through [`VqMessageQueue`](/components/feedback/vq-message-queue), and the table or list reloads. A deleted row also leaves the selection.
4. On failure the error is shown through `VqMessageQueue`, and the dialog stays open.
5. When the dialog closes, focus goes back to the button.

Since 1.0.0-beta.2, a click on the button doesn't reach its row, so it doesn't fire the table's `@click:row` as well.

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

::: info Renamed
`VqDatatableItemAction`, with a lower-case `t`, is the 0.9 name. 1.0.0-beta.2 removes it.
:::
