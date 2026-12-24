# VqFileUpload

A drag-and-drop file upload for a form. Wraps Vuetify's [`VFileUpload`](https://vuetifyjs.com/en/api/v-file-upload/). Outside a form, use `VFileUpload` itself.

## Props

None of its own. It takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VFileUpload` prop or `<input>` attribute, such as `title`, `multiple`, and `accept`.

## Example

The form stores a `File`, or a `File[]` with `multiple`. Set `form-data` on the form, because JSON can't carry a file. The upload has no progress bar: the form only shows that it is sending.

```vue
<script setup>
import { VqForm, VqFileUpload, VqSubmitBtn } from "@qnx/vuetify";
import { array, object } from "yup";

const schema = object({
  documents: array().required("Add a document").min(1, "Add a document"),
});
</script>

<template>
  <VqForm action="documents" form-data :validation-schema="schema">
    <VqFileUpload name="documents" multiple accept="application/pdf" />
    <VqSubmitBtn>Upload</VqSubmitBtn>
  </VqForm>
</template>
```
