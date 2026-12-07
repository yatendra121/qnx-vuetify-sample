# VqCheckbox

A validated checkbox. Wraps Vuetify's `VCheckbox` and binds to the parent form by `name`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VCheckbox`](https://vuetifyjs.com/api/v-checkbox), including `label` and `color`.

## Model

`v-model` is optional. It holds `boolean` (or its `true-value` / `false-value`), the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqCheckbox } from "@qnx/vuetify";

const newsletter = ref(false);
</script>

<template>
  <VqForm action="profile">
    <VqCheckbox v-model="newsletter" name="newsletter" label="Send me news" />
  </VqForm>
  <p>Current value: {{ newsletter }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes, from the input or from the form. Other listeners and slots go to `VCheckbox`. An `error-messages` attribute is shown after the validation error.

## Value

A lone checkbox starts as `false` (or its `false-value`), so an untouched box is submitted as `false`, not left out. An `initial-values` entry wins. Checkboxes in a group, with `value` or `multiple`, add to a list instead and have no starting value.

## Required checkbox

Use `oneOf([true])`, since an unchecked box is `false`.

```vue
<script setup>
import { VqForm, VqCheckbox, VqSubmitBtn } from "@qnx/vuetify";
import { boolean, object } from "yup";

const schema = object({
  agree: boolean().oneOf([true], "You must accept the terms"),
});
</script>

<template>
  <VqForm action="terms" :validation-schema="schema">
    <VqCheckbox name="agree" label="I agree to the terms" />
    <VqSubmitBtn>Continue</VqSubmitBtn>
  </VqForm>
</template>
```

With `form-data`, `false` is sent too. See [multipart/form-data values](/guide/server-contract#multipart-form-data-values).
