# Types

The TypeScript types `@qnx/vuetify` exports. Import them with `import type`:

```ts
import type { VqFormExposed, VqListSlotProps } from "@qnx/vuetify";
```

## Forms

| Type | Description |
|------|-------------|
| `VqFormSlotProps<TValues>` | Props of `VqForm`'s default slot: `values`, `errors`, `meta`, `loading`. See [VqForm slots](/components/form/vq-form#slots). |
| `VqFormExposed<TValues>` | What a template ref to `VqForm` holds: `submit`, `validate`, `reset`, `setFieldValue`... See [Template ref](/components/form/vq-form#template-ref). |
| `VqFormOption<TValues>` | The options of [`useVqForm`](/composables/use-vq-form#parameters). |
| `UseVqFormReturn<TValues>` | What `useVqForm` returns. |
| `VqFormWrapper<TValues>` | The type of `useVqForm`'s `wrapper` component. |
| `VqFieldRule` | One entry of a field's `rules`: `(value) => true \| "message"`, a Promise of one, or a fixed result. |
| `VqValidateOn` | `"input" \| "blur" \| "submit"`, for `validate-on`. |
| `HttpMethod` | `"GET" \| "POST" \| "PUT" \| "PATCH" \| "DELETE"`, or any other method string. Used by every `method` prop. |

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

## Tables and lists

| Type | Description |
|------|-------------|
| `VqDataTableComponent<TItem>` | The component [`useVqDataTable<TItem>()`](/composables/use-vq-data-table) returns. |
| `VqListComponent<TItem>` | The component [`useVqList<TItem>()`](/composables/use-vq-list) returns. |
| `VqListSlotProps<TItem>` | Props of `VqList`'s `default` and `load-more` slots: `items`, `loadMore`, `finished`, `loading`, `error`. |
| `VqListLoadStatus` | `"ok" \| "empty" \| "error"`, what `loadMore()` resolves to. It matches the status `VInfiniteScroll`'s `done` takes. |
| `VqLoadErrorSlotProps` | Props of the `error` slot of `VqDataTable` and `VqList`: `error`, `retry`, and `props` for a button. |

```vue
<script setup lang="ts">
import { VqDataTable } from "@qnx/vuetify";
import type { VqLoadErrorSlotProps } from "@qnx/vuetify";

const describe = ({ error }: VqLoadErrorSlotProps) => String(error);
</script>

<template>
  <VqDataTable action="users">
    <template #error="slot">
      <v-alert type="error" :text="describe(slot)">
        <template #append>
          <v-btn v-bind="slot.props">Try again</v-btn>
        </template>
      </v-alert>
    </template>
  </VqDataTable>
</template>
```

## Plugin and locale

| Type | Description |
|------|-------------|
| `VqPluginOptions` | Options of `app.use(VqVuetify, options)`: `{ locale }`. See [Installation](/guide/installation/#set-up-the-app). |
| `VqLocale` | Every built-in string. See [setVqLocale](/composables/set-vq-locale). |

## Integrations

From `@qnx/vuetify/integrations`:

| Type | Description |
|------|-------------|
| `VqIntegrationsOptions` | Options of `app.use(VqIntegrations, options)`: `{ baseUrl }`, deprecated with it. |
| `VqTextEditorInit` | TinyMCE options for `VqTextEditor`'s `init`. The common ones are typed; any other is accepted. |
