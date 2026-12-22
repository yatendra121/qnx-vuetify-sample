# Usage

How forms, fields, tables, and filters work together. Each [component](/components/) has its own page with its full API.

## Fields bind by name

A field registers with the form around it by its `name`. Everything else you give it goes to the Vuetify component it wraps.

```vue
<script setup>
import { VqForm, VqTextField, VqSelect, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  name: string().required("Name is required"),
  role: string().required("Select a role"),
});
</script>

<template>
  <VqForm action="users/invite" :validation-schema="schema">
    <VqTextField name="name" label="Name" prepend-inner-icon="mdi-account" />
    <VqSelect name="role" label="Role" :items="['Admin', 'Editor', 'Viewer']" />
    <VqSubmitBtn>Invite</VqSubmitBtn>
  </VqForm>
</template>
```

A name can be a path: `name="address.city"` is sent as `{ address: { city } }`. See [what every field takes](/components/form#field-props).

## Validation

Validate with a schema on the form, as above, or with `rules` on the fields, as in Vuetify. A form with a schema ignores `rules`.

Fields validate on submit. Set `validate-on` to `"blur"` or `"input"`, on the form or on one field, to validate earlier. Once a field shows an error, it validates on every change, so the error clears as soon as the value is fixed.

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";

const required = (value) => !!value || "Email is required";
</script>

<template>
  <VqForm action="users" validate-on="blur">
    <VqTextField name="email" label="Email" :rules="[required]" />
    <VqSubmitBtn />
  </VqForm>
</template>
```

### Cleared fields

Clearing a field stores `null`, so the server gets the cleared value. A yup schema rejects `null` in an optional field unless it is `.nullable()`:

```ts
import { object, string } from "yup";

const schema = object({
  name: string().required("Name is required"), // rejects null too
  nickname: string().nullable(), // optional, can be cleared
});
```

## Values

The form holds the values. Set the starting ones with `initial-values`. To read or change them, use:

- the form's slot props, `{ values, errors, meta, loading }`
- a [template ref](/components/form/vq-form#template-ref) to the form
- `v-model` on a field, when the parent needs that value
- [`useVqForm`](/composables/use-vq-form), when script needs the whole form

```vue
<script setup>
import { ref, useTemplateRef } from "vue";
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";

const form = useTemplateRef("form");
const email = ref("");
</script>

<template>
  <VqForm ref="form" v-slot="{ values }" action="users" :initial-values="{ name: 'Asha' }">
    <VqTextField name="name" label="Name" />
    <VqTextField v-model="email" name="email" label="Email" />
    <p>{{ values.name }} will be invited at {{ email }}</p>
    <VqSubmitBtn />
    <v-btn variant="text" @click="form.reset()">Reset</v-btn>
  </VqForm>
</template>
```

## After submitting

`VqForm` fires one event for each outcome:

| Outcome | Event |
|---------|-------|
| A field is invalid, so nothing was sent | `invalid` |
| The request succeeded | `success`, with an [`ApiResponse`](/guide/api-responses#reading-a-response) |
| The server rejected the values: a `400` or `422`, or a body with an `errorCode` | `error`, with an `ApiResponse`. The field errors are already shown. |
| Anything else, such as a network error or a `500` | `request-error`, with the `Error` |

While the request runs, `VqSubmitBtn` shows a spinner and the form ignores another submit.

```vue
<script setup>
import { useTemplateRef } from "vue";
import { VqForm, VqTextField, VqSubmitBtn, useMessageInstance } from "@qnx/vuetify";

const form = useTemplateRef("form");
const message = useMessageInstance();

const onSaved = (response) => {
  message.success(response.getMessage() ?? "Saved");
  form.value.reset();
};
const onFailed = () => message.error("Could not save. Please try again.");
</script>

<template>
  <VqForm ref="form" action="notes" @success="onSaved" @request-error="onFailed">
    <VqTextField name="body" label="Note" />
    <VqSubmitBtn>Add</VqSubmitBtn>
  </VqForm>
</template>
```

The messages show in a [`VqMessageQueue`](/components/feedback/vq-message-queue), which you mount once in your app.

## Tables, lists, and filters

Give a filter the same `id` as a table or list to connect them. Changing a filter field fetches the first page again, with the field's value in the query.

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

  <VqDataTable id="users" action="users" :headers="headers" :filter-debounce="300" />
</template>
```

To reload the table or change its rows from elsewhere, use [`useVqListControls`](/composables/use-vq-list-controls) with the same `id`.
