# VqOtpInput

An input for a one-time code. Wraps Vuetify's [`VOtpInput`](https://vuetifyjs.com/en/api/v-otp-input/), and adds a message below the boxes for the validation error. Outside a form, use `VOtpInput` itself.

## Props

| Prop | Type | Description |
|------|------|-------------|
| `hint`, `persistentHint`, `messages`, `errorMessages`, `maxErrors`, `hideDetails`, `readonly` | as on [`VInput`](https://vuetifyjs.com/en/api/v-input/) | Vuetify's `VOtpInput` doesn't have these. |

It also takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VOtpInput` prop, such as `length` and `type`.

## Example

The form stores the code as a `string`.

```vue
<script setup>
import { VqForm, VqOtpInput, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  code: string().length(6, "Enter all 6 digits"),
});
</script>

<template>
  <VqForm action="auth/verify" :validation-schema="schema">
    <VqOtpInput name="code" :length="6" hint="We sent it by SMS" persistent-hint />
    <VqSubmitBtn block>Verify</VqSubmitBtn>
  </VqForm>
</template>
```
