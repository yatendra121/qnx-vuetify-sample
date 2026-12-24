# VqMessageQueue

Shows short messages in a snackbar, one at a time. Wraps Vuetify's [`VSnackbarQueue`](https://vuetifyjs.com/en/api/v-snackbar-queue/). For a message that belongs to one page, use Vuetify's `VAlert` or `VSnackbar`.

Mount it once, near the root of your app:

```vue
<script setup>
import { VqMessageQueue } from "@qnx/vuetify";
</script>

<template>
  <v-app>
    <v-main>
      <!-- your pages -->
    </v-main>
    <VqMessageQueue location="bottom end" />
  </v-app>
</template>
```

## Props

None of its own. It takes any `VSnackbarQueue` prop, such as `location` (`"top center"` by default), `timeout`, `variant`, and `closable` (`true` by default). They apply to every message.

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `actions` | `{ props }` | Replaces the button. Bind `props` to yours. |

Every other slot is `VSnackbarQueue`'s own. The button reads Close, or Next (2) while two more messages wait. Change these words with the [locale](/composables/set-vq-locale).

## useMessageInstance

Returns `success`, `info`, `warning`, and `error`. Each takes a message as plain text, and shows it in that colour.

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn, useMessageInstance } from "@qnx/vuetify";

const message = useMessageInstance();

const onSaved = (response) => message.success(response.getMessage() ?? "Saved");
const onFailed = () => message.error("Could not save. Please try again.");
</script>

<template>
  <VqForm action="members" @success="onSaved" @request-error="onFailed">
    <VqTextField name="name" label="Name" />
    <VqSubmitBtn />
  </VqForm>
</template>
```

Call it in `setup` or in a store action.

[`VqDataTableItemAction`](/components/data/vq-data-table-item-action) shows its messages here too.
