# VqCombobox

A combobox for a form: the user picks an option, or types a value of their own. Wraps Vuetify's [`VCombobox`](https://vuetifyjs.com/en/api/v-combobox/). Outside a form, use `VCombobox` itself.

## Props

None of its own. It takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VCombobox` prop, such as `label`, `items`, `multiple`, `chips`, and `delimiters`.

## Value

The selected or typed value. With `multiple`, an array: pressing Enter or leaving the field adds the typed text to it.

When `items` are objects, a selected option is stored as the whole object, and typed text as a string. Use strings as `items` if your API expects strings.

## Example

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
