# VqOtpInput

A one-time password input. Wraps Vuetify's `VOtpInput` and binds to the parent form by `name`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VOtpInput`](https://vuetifyjs.com/api/v-otp-input), including `length` and `base-color`.

## Events and slots

`update:modelValue` fires when the value changes. Other listeners and slots go to `VOtpInput`.

## Value

A string. A value from `initial-values` is kept.

## Validation

`VOtpInput` has no message area of its own, so `VqOtpInput` adds one below the boxes, linked to the input for screen readers. The validation error, and any `error-messages`, show there.

```vue
<script setup>
import { VqForm, VqOtpInput, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  otp: string().required("Enter the code").length(6, "The code has 6 digits"),
});
</script>

<template>
  <VqForm action="auth/verify" :validation-schema="schema">
    <VqOtpInput name="otp" :length="6" />
    <VqSubmitBtn block>Verify</VqSubmitBtn>
  </VqForm>
</template>
```
