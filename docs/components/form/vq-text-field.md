# VqTextField

A validated single-line text input. Wraps Vuetify's `VTextField` and binds to the parent form by `name`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VTextField`](https://vuetifyjs.com/api/v-text-field), including `label`, `type`, `variant`, and `clearable`.

## Model

`v-model` is optional. It holds `string`, the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqTextField } from "@qnx/vuetify";

const name = ref("");
</script>

<template>
  <VqForm action="profile">
    <VqTextField v-model="name" name="name" label="Name" />
  </VqForm>
  <p>Current value: {{ name }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes, from the input or from the form. Other listeners and slots go to `VTextField`. An `error-messages` attribute is shown after the validation error.

## Validation

Errors show below the input after a submit, or earlier with `validate-on`, and clear as soon as the value is fixed. See [When validation runs](/guide/usage/#when-validation-runs).

## Login form

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  email: string().required("Email is required").email("Invalid email"),
  password: string().required("Password is required").min(8, "Min 8 characters"),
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
<template>
  <VqTextField
    name="search"
    label="Search"
    variant="outlined"
    density="compact"
    prepend-inner-icon="mdi-magnify"
    clearable
  >
    <template #append>
      <v-btn icon="mdi-filter" variant="text" />
    </template>
  </VqTextField>
</template>
```
