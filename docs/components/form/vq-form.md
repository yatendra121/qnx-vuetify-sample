# VqForm

Creates a vee-validate form, submits its values with axios, tracks the busy state, and puts server validation errors on the matching fields.

## Live demo

<VDemo>
  <FormExample />
</VDemo>

The demo uses an in-browser mock API. Submit the name `taken` to see a server error land on its field.

::: details View source code
<<< ../../../src/components/examples/form/FormExample.vue
:::

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | generated | Set as the `<form>` id. Give one only for a [`VqSubmitBtn`](/components/form/vq-submit-btn#outside-a-form) outside the form. |
| `action` | `string` | required | URL to submit to. Relative URLs resolve against your axios instance's `baseURL`. |
| `method` | `HttpMethod` | `"POST"` | HTTP method. `GET` sends the values as the query, since 1.0.0-beta.2. |
| `initialValues` | `object` | `undefined` | Starting values. When it changes to different content, the form resets to it; an equal object does nothing. |
| `valuesSchema` | `object` | `undefined` | [Maps nested values](#mapping-nested-values) onto field names. |
| `validationSchema` | `object` | `undefined` | Schema for vee-validate, such as a Yup object. |
| `validateOn` | `VqValidateOn` | `"submit"` | When fields validate: `"input"`, `"blur"`, or `"submit"`. A field's own `validate-on` wins. |
| `disabled` | `boolean` | `false` | Disables every field and submit button, and blocks submitting. |
| `readonly` | `boolean` | `false` | Makes every field read-only. |
| `formData` | `boolean` | `false` | Submits as `multipart/form-data`. Required for files. |
| `errorResponseHandler` | `(error, actions) => void` | `undefined` | Deprecated: use the `error` and `request-error` events. Runs on any failure, **instead of** the built-in handling. Gets the axios error and submission actions. |

The form renders Vuetify's `VForm`. Other attributes go to the `<form>` element.

## Events

| Event | Payload | Fires when |
|-------|---------|------------|
| `success` | `ApiResponse` | The request succeeded. |
| `error` | `ApiResponse`, `AxiosError` | The server returned `400` or `422`, or an error body with an `errorCode` at any status. Its field errors are already shown. Without a listener, a failure the fields don't fully show is logged to the console, since 1.0.0-beta.2. |
| `invalid` | `InvalidSubmissionContext` | Client validation failed, so nothing was sent. Has the `values`, the `errors` by field and the `results`. |
| `request-error` | `Error` | The request failed without a usable error body: a network error, or a `5xx` without an `errorCode`. |

With an `errorResponseHandler`, neither `error` nor `request-error` fires. See the [Server Contract](/guide/server-contract#vqform) for `ApiResponse`.

::: info Changed in 1.0
`submited-success` and `submited-error` became `success` and `error`, and `submited-client-error` became `invalid`.
:::

::: info Removed in 1.0.0-beta.2
`successResponseHandler`. Listen for `success`: `response.getData()` is the body's `data`, and the template ref's `reset()` and `setErrors()` replace the handler's second argument.
:::

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `default` | `VqFormSlotProps` | The form's fields. Gets `{ values, errors, meta, loading }`. |

## Template ref

A template ref to the form is `VqFormExposed`:

| Member | Description |
|--------|-------------|
| `submit()` | Validates, then submits, as the submit button does. |
| `validate()` | Validates every field and shows the errors. |
| `reset(state?)` | Resets the values, or sets new ones, and clears the errors. |
| `resetValidation()` | Clears the errors and keeps the values. |
| `setValues(values)`, `setFieldValue(name, value)`, `setErrors(errors)` | vee-validate's setters. |
| `values`, `errors`, `meta`, `loading` | The current state, as in the slot. |

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqTextField } from "@qnx/vuetify";

const form = ref();
</script>

<template>
  <VqForm ref="form" action="users">
    <VqTextField name="name" label="Name" />
  </VqForm>
  <v-btn @click="form.submit()">Save</v-btn>
  <v-btn variant="text" @click="form.reset()">Clear</v-btn>
</template>
```

## Editing a record

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const user = { id: 7, name: "Asha", email: "asha@example.com" };

const schema = object({
  name: string().required("Name is required"),
  email: string().required("Email is required").email("Invalid email"),
});

const onSuccess = (res) => {
  console.log(res.getMessage());
};
</script>

<template>
  <VqForm
    :action="`users/${user.id}`"
    method="PUT"
    :validation-schema="schema"
    :initial-values="user"
    @success="onSuccess"
  >
    <VqTextField name="name" label="Name" />
    <VqTextField name="email" label="Email" />
    <VqSubmitBtn>Update</VqSubmitBtn>
  </VqForm>
</template>
```

## Handling errors

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";

// Field errors are already set by the time this runs.
const onServerError = (res) => {
  console.log(res.getMessage(), res.getErrors());
};
</script>

<template>
  <VqForm action="users" @error="onServerError">
    <VqTextField name="email" label="Email" />
    <VqSubmitBtn>Sign up</VqSubmitBtn>
  </VqForm>
</template>
```

A network error or a `5xx` without an `errorCode` fires `request-error` instead. See [After submitting](/guide/usage/#after-submitting).

## Mapping nested values

`valuesSchema` adds top-level values read from nested paths in `initialValues`. Use `*` to read from each element of an array.

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";

const user = {
  name: "Asha",
  address: { city: "Pune" },
};

const valuesSchema = { city: "address.city" };
</script>

<template>
  <VqForm action="profile" :initial-values="user" :values-schema="valuesSchema">
    <VqTextField name="city" label="City" />
    <VqSubmitBtn>Save</VqSubmitBtn>
  </VqForm>
</template>
```

The original values stay in the form, so this example submits `address` as well as `city`.

A path that doesn't exist gives `undefined`. With `*`, `tags.*.id` gives the ids in the array's order, and a missing array gives `undefined`.

<script setup>
import FormExample from '../../../src/components/examples/form/FormExample.vue'
</script>
