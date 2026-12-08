# VqSelect

A validated select. Wraps Vuetify's `VSelect` and binds to the parent form by `name`. Its options come from `items`; to load them from your API, use [`VqAutocomplete`](/components/form/vq-autocomplete) with `action`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VSelect`](https://vuetifyjs.com/api/v-select), including `items`, `item-title`, `item-value`, `multiple`, and `chips`.

## Model

`v-model` is optional. It holds the selected `item-value`, or an array with `multiple`, the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqSelect } from "@qnx/vuetify";

const value = ref(null);
</script>

<template>
  <VqForm action="profile">
    <VqSelect v-model="value" name="role" label="Role" :items="['Member', 'Admin']" />
  </VqForm>
  <p>Current value: {{ value }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes, from the input or from the form. Other listeners and slots go to `VSelect`. An `error-messages` attribute is shown after the validation error.

## Options as objects

`item-value` is what the form stores and submits; `item-title` is what the user sees.

```vue
<script setup>
import { VqForm, VqSelect, VqSubmitBtn } from "@qnx/vuetify";
import { mixed, object } from "yup";

const statuses = [
  { id: 1, name: "Active" },
  { id: 0, name: "Paused" },
];
const schema = object({
  status: mixed().required("Choose a status"),
});
</script>

<template>
  <VqForm action="members" :validation-schema="schema">
    <VqSelect name="status" label="Status" :items="statuses" item-title="name" item-value="id" />
    <VqSubmitBtn />
  </VqForm>
</template>
```

`0` is a valid choice here: `mixed().required()` only rejects an empty value.

## Several values

With `multiple`, the form holds an array. Add `chips` and `closable-chips` to show and remove the values as chips.

```vue
<VqSelect name="roles" label="Roles" :items="['Member', 'Trainer', 'Admin']" multiple chips closable-chips />
```
