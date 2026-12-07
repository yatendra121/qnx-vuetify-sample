# VqFileUpload

A drag-and-drop file upload. Wraps Vuetify's `VFileUpload` and binds to the parent form by `name`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VFileUpload`](https://vuetifyjs.com/api/v-file-upload), including `multiple` and `accept`.

`VFileUpload` is a regular Vuetify component from version 4.1, so no Labs import is needed.

## Model

`v-model` is optional. It holds a `File`, or `File[]` with `multiple`, the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqFileUpload } from "@qnx/vuetify";

const attachments = ref();
</script>

<template>
  <VqForm action="profile">
    <VqFileUpload v-model="attachments" name="attachments" />
  </VqForm>
  <p>Current value: {{ attachments ? "File selected" : "No file" }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes, from the input or from the form. Other listeners and slots go to `VFileUpload`. An `error-messages` attribute is shown after the validation error.

## Value

A `File`, or a `File[]` with `multiple`. Like `VqFileInput`, it's stored under `name` itself.

## Example

Set `form-data` on the form, because a JSON body can't carry a file.

```vue
<script setup>
import { VqForm, VqFileUpload, VqSubmitBtn } from "@qnx/vuetify";
import { mixed, object } from "yup";

const schema = object({
  file: mixed().required("Please select a file"),
});
</script>

<template>
  <VqForm action="files" form-data :validation-schema="schema">
    <VqFileUpload name="file" />
    <VqSubmitBtn>Upload</VqSubmitBtn>
  </VqForm>
</template>
```

## Multiple files

```vue
<template>
  <VqFileUpload name="attachments" multiple accept="application/pdf" />
</template>
```
