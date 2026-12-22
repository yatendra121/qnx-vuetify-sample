# VqMessageQueue

Shows short messages one at a time in a snackbar. Wraps Vuetify's `VSnackbarQueue`. Messages come from [`useMessageInstance()`](#usemessageinstance) and from [`VqDataTableItemAction`](/components/data/vq-data-table-item-action).

Mount it once, near the root of the app:

```vue
<script setup>
import { VqMessageQueue } from "@qnx/vuetify";
</script>

<template>
  <v-app>
    <router-view />
    <VqMessageQueue />
  </v-app>
</template>
```

## Props

None of its own. Any attribute goes to [`VSnackbarQueue`](https://vuetifyjs.com/api/v-snackbar-queue), such as `location`, `timeout` and `variant`. `location` defaults to `"top center"`. Set defaults app-wide with `createVuetify({ defaults: { VqMessageQueue: { location: "bottom end" } } })`.

Since 1.0.0-beta.2, `close-text` sets the text of the last message's button, `:closable="false"` leaves the button out, and the defaults of `VSnackbarQueue` apply too.

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `actions` | `{ props }` | Replaces the action button. Bind `props` to your button. |

Every other slot goes to `VSnackbarQueue`.

## Behaviour

- Each message shows for Vuetify's default 5 seconds, paused while the pointer is over it or it has focus.
- The action reads Close on the last message, and Next (n) while n more are waiting. Both labels come from the [locale](/composables/set-vq-locale) (`close`, `next`).
- A message's colour follows its kind: `success`, `info`, `warning` or `error`.

## useMessageInstance

Returns `success`, `info`, `warning` and `error`. Each takes a message and queues it in that colour.

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn, useMessageInstance } from "@qnx/vuetify";

const message = useMessageInstance();

const onSaved = (response) => message.success(response.getMessage());
const onFailed = () => message.error("Could not save. Please try again.");
</script>

<template>
  <VqForm action="members" @success="onSaved" @request-error="onFailed">
    <VqTextField name="name" label="Name" />
    <VqSubmitBtn />
  </VqForm>
</template>
```

Call it where Pinia is active, such as in `setup` or a store action. The messages show only while a `VqMessageQueue` is mounted.
