# useMessageInstance and VqMessageQueue

Shows snackbar messages. Mount `VqMessageQueue` once, near the root of the app, then call `useMessageInstance()` where Pinia is active, such as in `setup`.

## Returns

| Method | Description |
|--------|-------------|
| `success(message)` | Shows a message in the `success` color. |
| `warning(message)` | Shows a message in the `warning` color. |
| `error(message)` | Shows a message in the `error` color. |

`VqDatatableItemAction` uses the same queue, so it needs `VqMessageQueue` mounted too.

## Example

```vue
<script setup>
import { VqMessageQueue, useMessageInstance } from "@qnx/vuetify";

const message = useMessageInstance();
</script>

<template>
  <v-btn @click="message.success('Saved')">Save</v-btn>
  <VqMessageQueue />
</template>
```
