# VqSelect

A select for a form. Wraps Vuetify's [`VSelect`](https://vuetifyjs.com/en/api/v-select/). Outside a form, use `VSelect` itself.

Its options come from `items`. To load them from your API, use [`VqAutocomplete`](/components/form/vq-autocomplete).

## Props

None of its own. It takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VSelect` prop, such as `label`, `items`, `item-title`, `item-value`, `multiple`, and `chips`.

## Example

The user sees `item-title`, and the form stores `item-value`. With `multiple`, it stores an array.

```vue
<script setup>
import { VqForm, VqSelect, VqSubmitBtn } from "@qnx/vuetify";
import { array, mixed, object } from "yup";

const statuses = [
  { id: 1, name: "Active" },
  { id: 0, name: "Paused" },
];

const schema = object({
  status: mixed().required("Select a status"),
  roles: array().min(1, "Select at least one role"),
});
</script>

<template>
  <VqForm action="members" :validation-schema="schema" :initial-values="{ roles: [] }">
    <VqSelect name="status" label="Status" :items="statuses" item-title="name" item-value="id" />
    <VqSelect name="roles" label="Roles" :items="['Member', 'Trainer', 'Admin']" multiple chips />
    <VqSubmitBtn />
  </VqForm>
</template>
```
