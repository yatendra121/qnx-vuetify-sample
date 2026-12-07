# VqSubmitBtn

A submit button that shows a spinner while its form's request runs. Wraps Vuetify's `VBtn`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | `string` | `undefined` | Button text, when there's no default slot. Falls back to the [locale](/composables/set-vq-locale) `submit` text. |
| `form` | `string` | `undefined` | The `id` of the form to submit, for a button placed outside it. |

Any other attribute goes to [`VBtn`](https://vuetifyjs.com/api/v-btn), including `block`, `size`, and `variant`. `color` defaults to `primary`; change it app-wide with `createVuetify({ defaults: { VqSubmitBtn: { color: "success" } } })`.

The button is disabled while its form is `disabled`.

## Events and slots

There are no events of its own. Listeners go to `VBtn`.

| Slot | Description |
|------|-------------|
| `default` | Button content. Replaces `text`. |

While the request runs, the button shows a spinner, and neither a click nor pressing Enter in a field submits again.

## Inside a form

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";
</script>

<template>
  <VqForm action="users">
    <VqTextField name="name" label="Name" />
    <VqSubmitBtn text="Create user" />
  </VqForm>
</template>
```

## Outside a form

Give the form an `id`, and pass it as `form`. The button shows the form's spinner and disabled state like one inside it.

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";
</script>

<template>
  <VqForm id="my-form" action="users">
    <VqTextField name="name" label="Name" />
  </VqForm>

  <VqSubmitBtn form="my-form">Submit</VqSubmitBtn>
</template>
```

## With VBtn props

```vue
<template>
  <VqSubmitBtn block color="success" size="large" prepend-icon="mdi-check">Save</VqSubmitBtn>
</template>
```
