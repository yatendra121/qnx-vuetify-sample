# API Responses

The `Vq*` components send their requests for you. This page shows how to read what comes back, and how to send your own requests next to them, with the 1.0 APIs of [`@qnx/client`](https://www.npmjs.com/package/@qnx/client) and [`@qnx/composables`](https://www.npmjs.com/package/@qnx/composables).

| Package | What you use from it |
|---------|----------------------|
| `@qnx/client` | `ApiResponse`, `ApiSuccessResponse`, `ApiErrorResponse`, `isApiErrorResponse`, and the body types `ApiResponseValue`, `ApiErrorResponseValue`, `ApiResponseErrors`, `ApiErrorCode`. |
| `@qnx/composables` | `setAxiosInstance`, `useAxios`, `useAsyncAxios`, `readErrorResponse`, `objectToFormData`, `objectToQueryString`. It also re-exports everything above from `@qnx/client`. |

```bash
pnpm add @qnx/composables@next @qnx/client@next
```

Installing `@qnx/client` yourself is only needed to import from it directly. With pnpm, a package that is only a dependency of a dependency can't be imported, so either add it, or import the same names from `@qnx/composables`.

## The body the server sends

The components expect the JSON bodies [`@qnx/response`](/guide/server-contract) sends:

```json
{ "data": { "id": 7, "name": "Asha" }, "message": "User created." }
```

```json
{
  "message": "The given data was invalid.",
  "errorCode": "validation_failed",
  "errors": { "email": ["Email is taken."] }
}
```

## Reading `success` and `error`

`VqForm`'s `success` and `error` events give the body wrapped in an `ApiResponse`. Its getters read the body without optional chaining:

| Method | Returns |
|--------|---------|
| `getData()` | `data`, typed by `ApiResponse<T>` |
| `getMessage()` | `message` |
| `getError()` | `error` |
| `getErrorCode()` | `errorCode`, an `ApiErrorCode` such as `"validation_failed"` or `"conflict"` |
| `getErrors()` | `errors`, as `Record<string, string[]>`; `{}` when there are none |
| `getField(name)` | any other field the server added, such as `total` |

```vue
<script setup lang="ts">
import type { ApiResponse } from "@qnx/client";
import { VqForm, VqSubmitBtn, VqTextField, useMessageInstance } from "@qnx/vuetify";

interface User {
  id: number;
  name: string;
}

const message = useMessageInstance();

const onSaved = (response: ApiResponse) => {
  const user = response.getData() as User;
  message.success(response.getMessage() ?? `Saved ${user.name}`);
};

const onRejected = (response: ApiResponse) => {
  // Field errors from a 422 are already shown on the fields.
  switch (response.getErrorCode()) {
    case "conflict":
      message.warning("Someone else changed this user. Reload and try again.");
      break;
    case "forbidden":
      message.error("You can't edit users.");
      break;
    default:
      message.error(response.getMessage() ?? "Please fix the errors below.");
  }
};
</script>

<template>
  <VqForm action="users" @success="onSaved" @error="onRejected">
    <VqTextField name="name" label="Name" />
    <VqTextField name="email" label="Email" />
    <VqSubmitBtn />
  </VqForm>
</template>
```

`getErrorCode()` returns an `ApiErrorCode`, so an editor suggests `validation_failed`, `bad_request`, `unauthenticated`, `forbidden`, `not_found`, `conflict`, `too_many_requests` and `server_error`. Your own codes, such as `"email_taken"`, work too.

## Typed data in a response handler

`success-response-handler` gets the raw body (an `ApiResponseValue`), not an `ApiResponse`. Wrap it in `ApiSuccessResponse` to have `getData()` typed, along with any extra fields:

```vue
<script setup lang="ts">
import { ApiSuccessResponse, type ApiResponseValue } from "@qnx/client";
import { VqForm, VqSubmitBtn, VqTextField } from "@qnx/vuetify";

interface User {
  id: number;
  name: string;
}

const onSaved = (body: ApiResponseValue, { resetForm }: { resetForm: () => void }) => {
  const user = new ApiSuccessResponse<User>(body as { data: User }).getData();
  console.log("Created user", user.id);
  resetForm();
};
</script>

<template>
  <VqForm action="users" :success-response-handler="onSaved">
    <VqTextField name="name" label="Name" />
    <VqSubmitBtn />
  </VqForm>
</template>
```

## Failures without an error body

`request-error` fires for a network error, a timeout, or a `5xx` page without an `errorCode`. It gets the `Error`, an `AxiosError` when the request was sent. `readErrorResponse` from `@qnx/composables` tells the two kinds apart: it returns `{ status, statusText, data }` for an error body, and throws anything else again.

```vue
<script setup lang="ts">
import axios from "axios";
import { VqForm, VqSubmitBtn, VqTextField, useMessageInstance } from "@qnx/vuetify";

const message = useMessageInstance();

const onRequestError = (error: Error) => {
  if (axios.isAxiosError(error) && !error.response) {
    message.error("You seem to be offline. Try again.");
    return;
  }
  message.error("Something went wrong on our side.");
};
</script>

<template>
  <VqForm action="users" @request-error="onRequestError">
    <VqTextField name="name" label="Name" />
    <VqSubmitBtn />
  </VqForm>
</template>
```

With `error-response-handler` you take over every failure, including showing field errors. `isApiErrorResponse` checks the body, and `ApiErrorResponse` reads it:

```vue
<script setup lang="ts">
import type { AxiosError } from "axios";
import { ApiErrorResponse, isApiErrorResponse } from "@qnx/client";
import { VqForm, VqSubmitBtn, VqTextField } from "@qnx/vuetify";

const onFailed = (
  error: AxiosError,
  { setErrors }: { setErrors: (errors: Record<string, string>) => void },
) => {
  const body = error.response?.data;
  if (!isApiErrorResponse(body)) {
    console.error("Request failed", error);
    return;
  }
  const response = new ApiErrorResponse(body);
  // vee-validate shows one message per field.
  setErrors(Object.fromEntries(Object.entries(response.getErrors()).map(([field, [first]]) => [field, first])));
};
</script>

<template>
  <VqForm action="users" :error-response-handler="onFailed">
    <VqTextField name="email" label="Email" />
    <VqSubmitBtn />
  </VqForm>
</template>
```

## Loading a record into an edit form

`useAxios` loads the record and keeps it in a ref. Bind it to `initial-values`: the form resets to the values when they arrive, and again when they change.

```vue
<script setup lang="ts">
import { useAxios } from "@qnx/composables";
import type { ApiSuccessResponseValue } from "@qnx/client";
import { VqForm, VqSubmitBtn, VqTextField } from "@qnx/vuetify";

interface User {
  id: number;
  name: string;
  email: string;
}

const props = defineProps<{ id: number }>();

// Loads now, and again when props.id changes.
const { data, isLoading, error } = useAxios<ApiSuccessResponseValue<User>>(() => `users/${props.id}`);
</script>

<template>
  <v-progress-linear v-if="isLoading" indeterminate />
  <v-alert v-else-if="error" type="error">Couldn't load the user.</v-alert>
  <VqForm v-else :action="`users/${props.id}`" method="PUT" :initial-values="data?.data">
    <VqTextField name="name" label="Name" />
    <VqTextField name="email" label="Email" />
    <VqSubmitBtn />
  </VqForm>
</template>
```

`execute()` never rejects: a `400`/`422`/`errorCode` body lands in `errorData`, any other failure in `error`.

## Your own request next to a list

For an action that isn't a form, such as archiving a row from a menu, send it with `useAsyncAxios`, read a failure with `readErrorResponse`, and update the list with [`useVqListControls`](/composables/use-vq-list-controls):

```vue
<script setup lang="ts">
import { readErrorResponse, useAsyncAxios } from "@qnx/composables";
import { VqDataTable, useMessageInstance, useVqListControls } from "@qnx/vuetify";

interface User {
  id: number;
  name: string;
  status: string;
}

const headers = [
  { title: "Name", key: "name" },
  { title: "Status", key: "status" },
  { title: "", key: "actions", sortable: false },
];
const users = useVqListControls<User>("users");
const message = useMessageInstance();

const archive = async (user: User) => {
  try {
    await useAsyncAxios(`users/${user.id}/archive`, { method: "POST" });
    users.updateItem(user.id, "status", "archived");
    message.success(`${user.name} archived`);
  } catch (e) {
    // Throws again for a network error or a 5xx page.
    const { status, data } = readErrorResponse(e);
    message.error(status === 409 ? "Already archived." : (data.message ?? "Couldn't archive."));
  }
};
</script>

<template>
  <VqDataTable id="users" action="users" :headers="headers">
    <template #item.actions="{ item }">
      <v-btn size="small" variant="text" @click="archive(item)">Archive</v-btn>
    </template>
  </VqDataTable>
</template>
```

To delete a row with a confirmation dialog, [`VqDataTableItemAction`](/components/data/vq-data-table-item-action) does all of this for you.

## Building a query or a form body

`objectToQueryString` and `objectToFormData` build what the components send, for a request of your own:

```typescript
import { objectToFormData, objectToQueryString } from "@qnx/composables";

objectToQueryString({ search: "jo", filter: { status: 0 } });
// "search=jo&filter%5Bstatus%5D=0"

objectToFormData({ name: "Ann", tags: ["a", "b"] });
// name=Ann, tags[0]=a, tags[1]=b
```
