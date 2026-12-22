# VqOtpInput

A one-time password input. Wraps Vuetify's `VOtpInput` and binds to the parent form by `name`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `hint`, `persistentHint`, `messages`, `errorMessages`, `maxErrors`, `hideDetails` | | | The message below the boxes, as on Vuetify's inputs. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VOtpInput`](https://vuetifyjs.com/api/v-otp-input), including `length` and `base-color`.

## Model

`v-model` is optional. It holds `string`, the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqOtpInput } from "@qnx/vuetify";

const otp = ref("");
</script>

<template>
  <VqForm action="profile">
    <VqOtpInput v-model="otp" name="otp" :length="6" />
  </VqForm>
  <p>Current value: {{ otp }}</p>
</template>
```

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
