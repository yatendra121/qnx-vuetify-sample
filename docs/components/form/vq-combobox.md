# VqCombobox

A validated combobox: the user picks one of `items`, or types a value of their own. Wraps Vuetify's `VCombobox` and binds to the parent form by `name`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VCombobox`](https://vuetifyjs.com/api/v-combobox), including `items`, `multiple`, `chips`, and `delimiters`.

## Model

`v-model` is optional. It holds the chosen or typed value, or an array with `multiple`, the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqCombobox } from "@qnx/vuetify";

const value = ref(null);
</script>

<template>
  <VqForm action="profile">
    <VqCombobox v-model="value" name="class" label="Class" :items="['Cardio', 'Yoga']" />
  </VqForm>
  <p>Current value: {{ value }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes, from the input or from the form. Other listeners and slots go to `VCombobox`. An `error-messages` attribute is shown after the validation error.

## Tags

Without `multiple`, the typed text is stored as the user types. With `multiple`, the form holds an array: each option picked is added, and so is typed text when the user presses Enter or leaves the field. `chips` and `closable-chips` show the values as removable chips.

```vue
<script setup>
import { VqForm, VqCombobox, VqSubmitBtn } from "@qnx/vuetify";
import { array, object } from "yup";

const schema = object({
  tags: array().min(1, "Add at least one tag"),
});
</script>

<template>
  <VqForm action="posts" :validation-schema="schema" :initial-values="{ tags: [] }">
    <VqCombobox name="tags" label="Tags" :items="['news', 'events']" multiple chips closable-chips />
    <VqSubmitBtn />
  </VqForm>
</template>
```

With objects as `items`, a picked option is stored as the whole object and a typed one as a string, as in Vuetify. Keep `items` as strings when the server expects strings.
