# VqForm

A form that validates its fields, sends their values to your API, and shows the server's errors on the fields. Wraps Vuetify's [`VForm`](https://vuetifyjs.com/en/api/v-form/).

Use it for values that go to your API in one request. To do something else with them, use the same fields in [a form of your own](/components/form#a-form-of-your-own).

## Live demo

<VDemo>
  <FormExample />
</VDemo>

The demo uses a mock API. Submit the name `taken` to see a server error on its field.

::: details View source code
<<< ../../../src/components/examples/form/FormExample.vue
:::

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `action` | `string` | required | URL to send the values to. |
| `method` | `HttpMethod` | `"POST"` | HTTP method. `GET` sends the values as the query. |
| `initialValues` | `object` | `undefined` | Starting values. The form resets when their content changes. |
| `validationSchema` | `object` | `undefined` | A schema for vee-validate, such as a yup object. |
| `validateOn` | `"input" \| "blur" \| "submit"` | `"submit"` | When the fields validate. |
| `formData` | `boolean` | `false` | Sends the values as `multipart/form-data`. Needed for files. |
| `disabled` | `boolean` | `false` | Disables every field and submit button. |
| `readonly` | `boolean` | `false` | Makes every field read-only. |
| `valuesSchema` | `object` | `undefined` | [Maps nested values](#mapping-nested-values) to field names. |
| `id` | `string` | generated | Needed only for a [`VqSubmitBtn` outside the form](/components/form/vq-submit-btn#outside-a-form). |
| `errorResponseHandler` | `(error, actions) => void` | `undefined` | Deprecated. Replaces the handling of failed requests, and the `error` and `request-error` events. Listen to those instead. |

If the schema isn't known when the form is created, change the form's `key` once it is. vee-validate ignores a first schema that is set later.

## Events

| Event | Payload | Fires when |
|-------|---------|------------|
| `success` | [`ApiResponse`](/guide/api-responses#reading-a-response) | The request succeeded. |
| `error` | `ApiResponse`, `AxiosError` | The server rejected the values: a `400` or `422`, or a body with an `errorCode`. The field errors are already shown. |
| `invalid` | `InvalidSubmissionContext` | A field is invalid, so nothing was sent. |
| `request-error` | `Error` | The request failed in any other way, such as a network error or a `500`. |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `default` | `{ values, errors, meta, loading }` | The content of the form. `meta` has vee-validate's `valid`, `dirty`, and `touched`. |

## Template ref

| Member | Description |
|--------|-------------|
| `submit()` | Validates and sends the form. |
| `validate()` | Validates every field and shows the errors. |
| `reset(state?)` | Puts the starting values back, or sets new ones: `reset({ values })`. Clears the errors. |
| `resetValidation()` | Clears the errors and keeps the values. |
| `setValues(values)`, `setFieldValue(name, value)`, `setErrors(errors)` | Change the values and errors. |
| `values`, `errors`, `meta`, `loading` | The current state, as in the slot. |

A `type="reset"` button in the form resets it too.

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

const onSuccess = (response) => console.log(response.getMessage());
const onError = (response) => console.log(response.getErrors());
</script>

<template>
  <VqForm
    v-slot="{ meta }"
    :action="`users/${user.id}`"
    method="PUT"
    :validation-schema="schema"
    :initial-values="user"
    @success="onSuccess"
    @error="onError"
  >
    <VqTextField name="name" label="Name" />
    <VqTextField name="email" label="Email" />
    <VqSubmitBtn :disabled="!meta.dirty">Update</VqSubmitBtn>
  </VqForm>
</template>
```

To load the record from your API, see [Loading a record into a form](/guide/api-responses#loading-a-record-into-a-form).

## Mapping nested values

A field can use a path as its name, `name="address.city"`, and is then sent nested. When your API reads flat names but returns nested ones, map them with `valuesSchema`:

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";

const user = {
  name: "Asha",
  address: { city: "Pune" },
  tags: [{ id: 1 }, { id: 2 }],
};

const valuesSchema = {
  city: "address.city", // "Pune"
  tagIds: "tags.*.id", // [1, 2]
};
</script>

<template>
  <VqForm action="profile" :initial-values="user" :values-schema="valuesSchema">
    <VqTextField name="name" label="Name" />
    <VqTextField name="city" label="City" />
    <VqSubmitBtn>Save</VqSubmitBtn>
  </VqForm>
</template>
```

The mapped values are added to the original ones, so this form sends `address` and `tags` too.

<script setup>
import FormExample from '../../../src/components/examples/form/FormExample.vue'
</script>
