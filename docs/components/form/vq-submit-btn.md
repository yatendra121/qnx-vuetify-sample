# VqSubmitBtn

A submit button that shows a spinner while its form's request runs. Wraps Vuetify's [`VBtn`](https://vuetifyjs.com/en/api/v-btn/). For the form's other buttons, such as Cancel, use `VBtn` itself.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | `string` | `"Submit"` | The label, when there is no default slot. The default comes from the [locale](/composables/set-vq-locale). |
| `form` | `string` | the form around it | `id` of the form to submit, for a button outside it. |

It also takes any `VBtn` prop, event, and slot. `color` is `primary` by default. Every submit button of a form shows the spinner, not only the one clicked.

## Example

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";
</script>

<template>
  <VqForm action="users">
    <VqTextField name="name" label="Name" />
    <VqSubmitBtn text="Create user" prepend-icon="mdi-check" block />
  </VqForm>
</template>
```

## Outside a form

Give the form an `id`, and pass it to the button as `form`. This is useful for the buttons of a dialog:

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";
</script>

<template>
  <v-card title="New user">
    <v-card-text>
      <VqForm id="new-user" action="users">
        <VqTextField name="name" label="Name" />
      </VqForm>
    </v-card-text>
    <v-card-actions>
      <VqSubmitBtn form="new-user" text="Create" />
    </v-card-actions>
  </v-card>
</template>
```
