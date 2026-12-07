# VqTextarea

A validated multi-line text input. Wraps Vuetify's `VTextarea` and binds to the parent form by `name`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VTextarea`](https://vuetifyjs.com/api/v-textarea), including `rows`, `auto-grow`, and `counter`.

## Events and slots

`update:modelValue` fires when the value changes, from the input or from the form. Other listeners and slots go to `VTextarea`. An `error-messages` attribute is shown after the validation error.

## Example

```vue
<script setup>
import { VqForm, VqTextarea, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  message: string().required("Message is required").min(10, "Min 10 characters"),
});
</script>

<template>
  <VqForm action="contact" :validation-schema="schema">
    <VqTextarea name="message" label="Message" :rows="4" counter />
    <VqSubmitBtn>Send</VqSubmitBtn>
  </VqForm>
</template>
```

## Auto-grow

```vue
<template>
  <VqTextarea name="notes" label="Notes" auto-grow :rows="2" :max-rows="10" />
</template>
```
