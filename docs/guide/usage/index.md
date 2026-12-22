# Usage

How fields, values, and requests fit together. Each component has its own page with its full API.

## Fields bind by name

Input components register with the nearest form using their `name`. Any other attribute, and any slot, goes straight to the Vuetify component they wrap.

```vue
<script setup>
import { VqForm, VqTextField, VqAutocomplete, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  name: string().required("Name is required"),
  role: string().required("Please select a role"),
});
</script>

<template>
  <VqForm action="users/invite" :validation-schema="schema">
    <VqTextField name="name" label="Name" prepend-inner-icon="mdi-account" />
    <VqAutocomplete name="role" label="Role" :items="['Admin', 'Editor', 'Viewer']" />
    <VqSubmitBtn>Invite</VqSubmitBtn>
  </VqForm>
</template>
```

Every field also takes:

| Prop | Description |
|------|-------------|
| `rules` | Vuetify-style rules, `VqFieldRule[]`: each a function returning `true` or a message. Use them in a form without a `validation-schema`; a form with one ignores them and logs a warning. |
| `validate-on` | When this field validates, overriding the form's. |
| `error-messages` | Extra messages shown after the field's validation error. |

## When validation runs

By default fields validate **on submit**. Set `validate-on` on `VqForm` (or on one field) to validate earlier. The values are `VqValidateOn`: `"input"`, `"blur"`, or `"submit"`.

```vue
<script setup>
import { VqForm, VqTextField } from "@qnx/vuetify";

const required = (value) => !!value || "Email is required";
</script>

<template>
  <VqForm action="users" validate-on="blur">
    <VqTextField name="email" label="Email" :rules="[required]" />
  </VqForm>
</template>
```

After a field shows an error, it validates again on every change, so the error clears as soon as the value is fixed.

## Values and v-model

The form owns the values. Set starting values with `initial-values` on [`VqForm`](/components/form/vq-form). `v-model` on a field is two-way: it shows the form's value and writes to it, so you can use it when a parent needs the value.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqTextField } from "@qnx/vuetify";

const name = ref("Asha");
</script>

<template>
  <VqForm action="users">
    <VqTextField v-model="name" name="name" label="Name" />
  </VqForm>
  <p>Hello, {{ name }}</p>
</template>
```

The default slot of `VqForm` gives `values`, `errors`, `meta` and `loading` (`VqFormSlotProps`), and a template ref gives methods such as `setFieldValue` and `reset` (`VqFormExposed`):

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";

const form = ref();
</script>

<template>
  <VqForm ref="form" v-slot="{ values, loading }" action="users">
    <VqTextField name="name" label="Name" />
    <p>Name: {{ values.name }}</p>
    <v-btn :disabled="loading" @click="form.setFieldValue('name', 'Asha')">Use default name</v-btn>
    <VqSubmitBtn />
  </VqForm>
</template>
```

## Cleared fields

Clearing a field, such as a text field or select with `clearable`, stores `null`, so the server gets the cleared value. A yup schema rejects `null` in an optional field with "cannot be null", unless the field is `.nullable()`:

```ts
import { object, string } from "yup";

const schema = object({
  name: string().required("Name is required"), // covers null too
  nickname: string().nullable(), // optional, and can be cleared
});
```

::: info Changed in 1.0.0-beta.2
`VqDatePicker` and `VqTimePicker` store `null` too. Before, they stored `undefined`, which JSON leaves out, so an update kept the old date on the server.
:::

## After submitting

`VqForm` fires one event for each outcome:

| Outcome | Event |
|---------|-------|
| Client validation fails | `invalid`, with vee-validate's `InvalidSubmissionContext`. No request is sent. |
| Success (2xx) | `success`, with an `ApiResponse`. |
| `400` or `422`, or an error body with an `errorCode` at any status | The response's `errors` are set on the fields, and `error` fires with an `ApiResponse`. |
| Anything else: a network error, or a `5xx` without an `errorCode` | `request-error`, with the `Error`. |

A `401` follows the same rules. To redirect to the login page, use an [axios interceptor](/guide/installation/#handle-expired-sessions).

While a request is in flight, the form is busy: pressing Enter doesn't submit again, and every `VqSubmitBtn` for the form shows a spinner.

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";

const onSaved = (response) => console.log(response.getMessage());
const onFailed = (error) => console.error("Request failed", error);
</script>

<template>
  <VqForm action="users" @success="onSaved" @request-error="onFailed">
    <VqTextField name="name" label="Name" />
    <VqSubmitBtn />
  </VqForm>
</template>
```

::: info Changed in 1.0
The events were `submited-success` and `submited-error`, and other failures fired nothing. They are now `success`, `error`, `invalid` and `request-error`.
:::

## After a save

`success` gets the response. To clear the form too, call `reset()` on its template ref, which also has [`setErrors` and more](/components/form/vq-form#template-ref):

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";

const form = ref();

const onSaved = (response) => {
  console.log(response.getMessage());
  form.value.reset();
};
</script>

<template>
  <VqForm ref="form" action="notes" @success="onSaved">
    <VqTextField name="body" label="Note" />
    <VqSubmitBtn>Add</VqSubmitBtn>
  </VqForm>
</template>
```

::: info Deprecated in 1.0.0-beta.2
`error-response-handler`. `error` now gets the axios error as its second argument, so `error.response?.status` is there too, and the form keeps showing the field errors itself.
:::

::: info Removed in 1.0.0-beta.2
`success-response-handler`, which got the response body in place of the `success` event.
:::

## Tables, lists, and filters

Give a filter and a table or list the same `id` to connect them. Changing a filter field refetches from page 1. Pressing Enter in a filter field doesn't reload the page.

```vue
<script setup>
import { VqDataTable, VqTableFilter, VqTextField } from "@qnx/vuetify";

const headers = [
  { title: "Name", key: "name" },
  { title: "Email", key: "email" },
];
</script>

<template>
  <VqTableFilter id="users">
    <VqTextField name="search" label="Search" />
  </VqTableFilter>

  <VqDataTable id="users" action="users" :headers="headers" serial-no />
</template>
```

`serial-no` adds a numbered first column that follows the page. To reload or change rows from elsewhere, use [`useVqListControls`](/composables/use-vq-list-controls) with the same `id`.

Your API has to return the [expected response shape](/guide/server-contract).
