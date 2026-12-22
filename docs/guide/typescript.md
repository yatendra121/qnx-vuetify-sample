# TypeScript

The components are typed: an editor suggests and checks their props, events, and slots, including those of the Vuetify component they wrap.

Components registered by the plugin are checked like imported ones.

## Typed rows

[`useVqDataTable`](/composables/use-vq-data-table) and [`useVqList`](/composables/use-vq-list) return the component typed for your row, so slots get your type:

```vue
<script setup lang="ts">
import { useVqDataTable } from "@qnx/vuetify";

interface User {
  id: number;
  name: string;
  email: string;
}

const UserTable = useVqDataTable<User>();

const headers = [
  { title: "Name", key: "name" },
  { title: "Email", key: "email" },
];
</script>

<template>
  <UserTable action="users" :headers="headers">
    <template #item.email="{ item }">
      <a :href="`mailto:${item.email}`">{{ item.email }}</a>
    </template>
  </UserTable>
</template>
```

## Typed forms

[`useVqForm`](/composables/use-vq-form) takes the type of the values:

```vue
<script setup lang="ts">
import { useVqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";

interface Profile {
  name: string;
  email: string;
}

const { wrapper: ProfileForm, values, setFieldValue } = useVqForm<Profile>({
  initialValues: { name: "", email: "" },
});

const suggestEmail = () => setFieldValue("email", `${values.name.toLowerCase()}@example.com`);
</script>

<template>
  <ProfileForm action="profile">
    <VqTextField name="name" label="Name" />
    <VqTextField name="email" label="Email" />
    <v-btn @click="suggestEmail">Suggest an email</v-btn>
    <VqSubmitBtn />
  </ProfileForm>
</template>
```

## Template refs

`useTemplateRef` infers the type from the template. To write it out, use `VqFormExposed` for a form:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { VqForm, VqTextField } from "@qnx/vuetify";
import type { VqFieldRule, VqFormExposed } from "@qnx/vuetify";

const form = ref<VqFormExposed<{ name: string }>>();
const required: VqFieldRule = (value) => !!value || "Required";
</script>

<template>
  <VqForm ref="form" action="users">
    <VqTextField name="name" label="Name" :rules="[required]" />
  </VqForm>
  <v-btn @click="form?.submit()">Save</v-btn>
</template>
```

## Server responses

`ApiResponse`, `ApiErrorCode`, and the other response types come from `@qnx/composables`. See [API Responses](/guide/api-responses).

## Exported types

From `@qnx/vuetify`:

| Type | Description |
|------|-------------|
| `VqFormSlotProps<T>` | [`VqForm`'s slot props](/components/form/vq-form#slots) |
| `VqFormExposed<T>` | [A template ref to `VqForm`](/components/form/vq-form#template-ref) |
| `VqFormOption<T>`, `UseVqFormReturn<T>`, `VqFormWrapper<T>` | The options of [`useVqForm`](/composables/use-vq-form), what it returns, and its form component |
| `VqFieldRule` | One entry of a field's `rules` |
| `VqValidateOn` | `"input" \| "blur" \| "submit"` |
| `HttpMethod` | `"GET" \| "POST" \| "PUT" \| "PATCH" \| "DELETE"`, or any other string |
| `VqDataTableComponent<T>`, `VqListComponent<T>` | What `useVqDataTable<T>()` and `useVqList<T>()` return |
| `VqListSlotProps<T>` | [`VqList`'s slot props](/components/data/vq-list#slots) |
| `VqListLoadStatus` | `"ok" \| "empty" \| "error"`, what `loadMore()` resolves to |
| `VqLoadErrorSlotProps` | Props of the `error` slot of `VqDataTable` and `VqList` |
| `VqPluginOptions` | The plugin's options, `{ locale }` |
| `VqLocale` | [The built-in strings](/composables/set-vq-locale) |

From `@qnx/vuetify/integrations`:

| Type | Description |
|------|-------------|
| `VqTextEditorInit` | TinyMCE options for [`VqTextEditor`'s `init`](/components/integration/vq-text-editor#props). The common ones are typed; any other is accepted. |
| `VqIntegrationsOptions` | The integrations plugin's options, `{ baseUrl }`, which is deprecated |

Each component's name is a type too, of its instance: `ref<VqTextField>()`.
