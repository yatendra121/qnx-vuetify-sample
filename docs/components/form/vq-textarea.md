# VqTextarea

A multi-line text input for a form. Wraps Vuetify's [`VTextarea`](https://vuetifyjs.com/en/api/v-textarea/). Outside a form, use `VTextarea` itself.

## Props

None of its own. It takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VTextarea` prop, such as `label`, `rows`, `auto-grow`, and `counter`.

## Example

```vue
<script setup>
import { VqForm, VqTextarea, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  message: string().required("Message is required").max(500, "Use at most 500 characters"),
});
</script>

<template>
  <VqForm action="contact" :validation-schema="schema">
    <VqTextarea name="message" label="Message" :rows="3" auto-grow counter="500" />
    <VqSubmitBtn>Send</VqSubmitBtn>
  </VqForm>
</template>
```
