# API Responses

How to read the responses that `VqForm` gives you, and how to send requests of your own. The helpers come from [`@qnx/composables`](https://www.npmjs.com/package/@qnx/composables), which you installed with the library.

## Reading a response

`VqForm`'s `success` and `error` events give the [response body](/guide/server-contract#vqform) as an `ApiResponse`:

| Method | Returns |
|--------|---------|
| `getData()` | `data` |
| `getMessage()` | `message` |
| `getErrors()` | `errors`, as `Record<string, string[]>`; `{}` when there are none |
| `getErrorCode()` | `errorCode`, such as `"validation_failed"` or `"conflict"` |
| `getError()` | `error` |
| `getField(name)` | Any other field of the body |

`error` also gives the axios error as its second argument, for what the body doesn't have, such as the HTTP status:

```vue
<script setup lang="ts">
import type { AxiosError } from "axios";
import type { ApiResponse } from "@qnx/composables";
import { VqForm, VqSubmitBtn, VqTextField, useMessageInstance } from "@qnx/vuetify";

interface User {
  id: number;
  name: string;
}

const message = useMessageInstance();

const onSaved = (response: ApiResponse) => {
  const user = response.getData() as User;
  message.success(`Saved ${user.name}`);
};

// The field errors are already shown on the fields.
const onRejected = (response: ApiResponse, error: AxiosError) => {
  if (error.response?.status === 409) message.warning("Someone else changed this user.");
  else message.error(response.getMessage() ?? "Please fix the errors below.");
};

// No error body: a network error, or a 500 page.
const onRequestError = () => message.error("Something went wrong. Please try again.");
</script>

<template>
  <VqForm action="users" @success="onSaved" @error="onRejected" @request-error="onRequestError">
    <VqTextField name="name" label="Name" />
    <VqSubmitBtn />
  </VqForm>
</template>
```

If your API sends field errors in another format, read them from `error.response?.data` and pass them to [`setErrors()`](/components/form/vq-form#template-ref) on the form's template ref.

## Loading a record into a form

`useAxios` loads the record, and loads it again when the URL changes. The form fills in when the values arrive:

```vue
<script setup lang="ts">
import { useAxios } from "@qnx/composables";
import type { ApiSuccessResponseValue } from "@qnx/composables";
import { VqForm, VqSubmitBtn, VqTextField } from "@qnx/vuetify";

interface User {
  id: number;
  name: string;
  email: string;
}

const props = defineProps<{ id: number }>();

const { data, isLoading, error } = useAxios<ApiSuccessResponseValue<User>>(() => `users/${props.id}`);
</script>

<template>
  <v-progress-linear v-if="isLoading" indeterminate />
  <v-alert v-else-if="error" type="error" text="Couldn't load the user." />
  <VqForm v-else :action="`users/${id}`" method="PUT" :initial-values="data?.data">
    <VqTextField name="name" label="Name" />
    <VqTextField name="email" label="Email" />
    <VqSubmitBtn />
  </VqForm>
</template>
```

## Sending your own request

For an action that isn't a form, such as archiving a row, use `useAsyncAxios`. `readErrorResponse` reads the body of a rejected request, and throws a network error or a `500` page again:

```vue
<script setup lang="ts">
import { readErrorResponse, useAsyncAxios } from "@qnx/composables";
import { useMessageInstance, useVqDataTable, useVqListControls } from "@qnx/vuetify";

interface User {
  id: number;
  name: string;
  status: string;
}

const UserTable = useVqDataTable<User>();
const users = useVqListControls<User>("users");
const message = useMessageInstance();

const headers = [
  { title: "Name", key: "name" },
  { title: "Status", key: "status" },
  { title: "", key: "actions", sortable: false },
];

const archive = async (user: User) => {
  try {
    await useAsyncAxios(`users/${user.id}/archive`, { method: "POST" });
    users.updateItem(user.id, "status", "archived");
    message.success(`${user.name} archived`);
  } catch (e) {
    const { status, data } = readErrorResponse(e);
    message.error(status === 409 ? "Already archived." : (data.message ?? "Couldn't archive."));
  }
};
</script>

<template>
  <UserTable id="users" action="users" :headers="headers">
    <template #item.actions="{ item }">
      <v-btn size="small" variant="text" @click="archive(item)">Archive</v-btn>
    </template>
  </UserTable>
</template>
```

For a row action with a confirmation dialog, use [`VqDataTableItemAction`](/components/data/vq-data-table-item-action).

## Building a query or a form body

`objectToQueryString` and `objectToFormData` encode values the way the components do:

```typescript
import { objectToFormData, objectToQueryString } from "@qnx/composables";

objectToQueryString({ search: "jo", filter: { status: 0 } });
// "search=jo&filter%5Bstatus%5D=0"

objectToFormData({ name: "Ann", tags: ["a", "b"] });
// name=Ann, tags[0]=a, tags[1]=b
```
