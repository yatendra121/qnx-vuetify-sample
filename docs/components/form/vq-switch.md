# VqSwitch

A validated switch. Wraps Vuetify's `VSwitch` and binds to the parent form by `name`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VSwitch`](https://vuetifyjs.com/api/v-switch), including `label`, `color`, `inset`, and `true-value` / `false-value`.

## Model

`v-model` is optional. It holds `boolean` (or its `true-value` / `false-value`), the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqSwitch } from "@qnx/vuetify";

const value = ref(false);
</script>

<template>
  <VqForm action="profile">
    <VqSwitch v-model="value" name="active" label="Active member" />
  </VqForm>
  <p>Current value: {{ value }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes, from the input or from the form. Other listeners and slots go to `VSwitch`. An `error-messages` attribute is shown after the validation error.

## Value

A lone switch starts as `false` (or its `false-value`), so an untouched switch is submitted as `false`, not left out. An `initial-values` entry wins. Switches in a group, with `value` or `multiple`, add to a list instead and have no starting value, as [`VqCheckbox`](/components/form/vq-checkbox) does.

```vue
<VqForm action="settings">
  <VqSwitch name="notifications" label="Email me about new classes" />
  <VqSwitch name="visibility" label="Public profile" true-value="public" false-value="private" />
  <VqSubmitBtn />
</VqForm>
```

With `form-data`, `false` is sent too. See [multipart/form-data values](/guide/server-contract#multipart-form-data-values).
