# VqTextField

A single-line text input for a form. Wraps Vuetify's [`VTextField`](https://vuetifyjs.com/en/api/v-text-field/). Outside a form, use `VTextField` itself.

## Props

None of its own. It takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VTextField` prop, such as `label`, `type`, `variant`, and `clearable`.

## Example

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  email: string().required("Email is required").email("Invalid email"),
  password: string().required("Password is required").min(8, "Use at least 8 characters"),
});
</script>

<template>
  <VqForm action="auth/login" :validation-schema="schema">
    <VqTextField name="email" label="Email" type="email" />
    <VqTextField name="password" label="Password" type="password" />
    <VqSubmitBtn block>Sign in</VqSubmitBtn>
  </VqForm>
</template>
```

## Vuetify props and slots

```vue
<script setup>
import { VqForm, VqTextField } from "@qnx/vuetify";
</script>

<template>
  <VqForm action="products">
    <VqTextField name="price" label="Price" variant="outlined" prefix="€" clearable>
      <template #append-inner>
        <v-icon icon="mdi-tag" />
      </template>
    </VqTextField>
  </VqForm>
</template>
```
