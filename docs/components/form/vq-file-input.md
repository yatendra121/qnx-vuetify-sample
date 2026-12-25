# VqFileInput

A file input for a form. Wraps Vuetify's [`VFileInput`](https://vuetifyjs.com/en/api/v-file-input/). Outside a form, use `VFileInput` itself. For drag and drop, use [`VqFileUpload`](/components/form/vq-file-upload).

## Props

None of its own. It takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VFileInput` prop or `<input>` attribute, such as `label`, `multiple`, `show-size`, and `accept`.

## Example

The form stores a `File`, or a `File[]` with `multiple`. Set `form-data` on the form, because JSON can't carry a file. The upload has no progress bar: the form only shows that it is sending.

```vue
<script setup>
import { VqForm, VqFileInput, VqSubmitBtn } from "@qnx/vuetify";
import { mixed, object } from "yup";

const schema = object({
  avatar: mixed().required("Choose a picture"),
});
</script>

<template>
  <VqForm action="users/avatar" form-data :validation-schema="schema">
    <VqFileInput name="avatar" label="Profile picture" accept="image/*" />
    <VqSubmitBtn>Upload</VqSubmitBtn>
  </VqForm>
</template>
```
