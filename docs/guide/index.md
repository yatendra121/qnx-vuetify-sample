# Introduction

`@qnx/vuetify` is a set of Vue 3 components built on Vuetify 4. They take care of the code you would otherwise repeat for forms and for data that comes from an API:

- **Fields**, such as `VqTextField` and `VqSelect`, are Vuetify's inputs. They bind to a form by `name` and show its validation errors.
- **`VqForm`** validates the fields, sends their values with axios, and shows the server's errors on the matching fields.
- **`VqDataTable` and `VqList`** fetch pages from your API. A `VqTableFilter` with the same `id` filters them.
- **`VqDataTableItemAction`** asks for confirmation, sends a request for one row, and shows the server's message in a snackbar.

Each component accepts the props, events, and slots of the Vuetify component it wraps, so what you know about Vuetify still applies.

## A first form

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  name: string().required("Name is required"),
  email: string().required("Email is required").email("Invalid email"),
});

const onSuccess = (response) => {
  console.log(response.getMessage());
};
</script>

<template>
  <VqForm action="users" :validation-schema="schema" @success="onSuccess">
    <VqTextField name="name" label="Name" />
    <VqTextField name="email" label="Email" />
    <VqSubmitBtn>Create</VqSubmitBtn>
  </VqForm>
</template>
```

This sends `POST users` with `{ name, email }` once both fields are valid.

## Next steps

1. [Install](/guide/installation/) the library and point it at your API.
2. Read how [fields, values, and submitting](/guide/usage/) fit together.
3. Check the [responses your API must return](/guide/server-contract).
4. Browse the [components](/components/), or try them in the [Playground](https://qnx-vuetify-sample.vercel.app/).

These docs describe the version shown in the top navigation. The [changelog](https://github.com/yatendra121/vq-vuetify/blob/next/CHANGELOG.md) lists what changed between versions, and how to update your code.
