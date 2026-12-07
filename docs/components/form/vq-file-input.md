# VqFileInput

A validated file input. Wraps Vuetify's `VFileInput` and binds to the parent form by `name`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VFileInput`](https://vuetifyjs.com/api/v-file-input), including `accept`, `multiple` and `show-size`. For drag and drop, use [`VqFileUpload`](/components/form/vq-file-upload).

## Model

`v-model` is optional. It holds a `File`, or `File[]` with `multiple`, the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqFileInput } from "@qnx/vuetify";

const avatar = ref();
</script>

<template>
  <VqForm action="profile">
    <VqFileInput v-model="avatar" name="avatar" label="Avatar" />
  </VqForm>
  <p>Current value: {{ avatar?.name ?? "No file" }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes. Other listeners and slots go to `VFileInput`.

## Value

A `File`, or a `File[]` with `multiple`, stored at `name`. With `form-data`, the server receives a file part called `avatar` for `name="avatar"`.

::: info Changed in 1.0
The value used to be stored under `name[file]`, so a schema had to be keyed on that. It's now stored at `name`, like every other field.
:::

## Validation

```vue
<script setup>
import { VqForm, VqFileInput, VqSubmitBtn } from "@qnx/vuetify";
import { mixed, object } from "yup";

const schema = object({
  avatar: mixed().required("Please select a file"),
});
</script>

<template>
  <VqForm action="users/avatar" form-data :validation-schema="schema">
    <VqFileInput name="avatar" label="Profile picture" accept="image/*" />
    <VqSubmitBtn>Upload</VqSubmitBtn>
  </VqForm>
</template>
```

Set `form-data` on the form, because a JSON body can't carry a file.
