# VqTableFilter

A filter form connected to a `VqDataTable` or `VqList` by a shared `id`. When a field changes, the table or list refetches from page 1 with the form's values in its query.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | required | The `id` of the table or list to filter. |
| `validOnly` | `boolean` | `false` | Sends only valid values. See [Only valid values](#only-valid-values). |
| `validateOn` | `VqValidateOn` | `"submit"` | When its fields validate: `"input"`, `"blur"`, or `"submit"`. Since 1.0.0-beta.2. |

Any other attribute goes to vee-validate's [`Form`](https://vee-validate.logaretm.com/v4/api/form/), including `initial-values`.

## Events and slots

| Slot | Description |
|------|-------------|
| `default` | The filter fields, such as `VqTextField` or `VqAutocomplete`. |

## Exposed

| Method | Description |
|--------|-------------|
| `reset()` | Puts every field back to its starting value, which refetches. |

## Example

```vue
<script setup>
import { VqAutocomplete, VqDataTable, VqTableFilter, VqTextField } from "@qnx/vuetify";

const headers = [
  { title: "Name", key: "name" },
  { title: "Role", key: "role" },
];
</script>

<template>
  <VqTableFilter id="users">
    <v-row>
      <v-col cols="12" md="6">
        <VqTextField name="search" label="Search" />
      </v-col>
      <v-col cols="12" md="6">
        <VqAutocomplete name="role" label="Role" :items="['Admin', 'Editor']" />
      </v-col>
    </v-row>
  </VqTableFilter>

  <VqDataTable id="users" action="users" :headers="headers" />
</template>
```

## Clearing the filter

Call `reset()` on a template ref, or put a `type="reset"` button in the filter:

```vue
<template>
  <VqTableFilter id="users">
    <VqTextField name="search" label="Search" />
    <v-btn type="reset">Clear</v-btn>
  </VqTableFilter>
</template>
```

## Only valid values

By default a value is sent even while its field shows an error. With `valid-only`, the table or list keeps the last valid values until every field is valid again. The starting values are always sent. Set `validate-on` to `"input"` or `"blur"` so the user sees why.

```vue
<template>
  <VqTableFilter id="users" valid-only validate-on="input">
    <VqTextField
      name="search"
      label="Search"
      :rules="[(v) => !v || v.length >= 3 || 'Type at least 3 characters']"
    />
  </VqTableFilter>
</template>
```

## Pressing Enter

Pressing Enter in a field doesn't submit or reload the page. Pass `@submit` to run something of your own on Enter.

## Requests per keystroke

By default each keystroke in a text field sends a request, and the previous one is cancelled. Set `filter-debounce` on the table or list to wait for a pause in typing:

```vue
<template>
  <VqDataTable id="users" action="users" :filter-debounce="300" />
</template>
```

## Initial values

```vue
<script setup>
import { VqList, VqTableFilter, VqTextField } from "@qnx/vuetify";
</script>

<template>
  <VqTableFilter id="posts" :initial-values="{ search: 'vue' }">
    <VqTextField name="search" label="Search" />
  </VqTableFilter>

  <VqList id="posts" action="posts">
    <template #default="{ items }">
      <v-list-item v-for="post in items" :key="post.id" :title="post.title" />
    </template>
  </VqList>
</template>
```

The initial values are in the first request of the table or list, wherever the filter is on the page.

`reset()` from [`useVqListControls`](/composables/use-vq-list-controls) reloads from page 1 but doesn't clear the filter's fields; the filter's own `reset()` does.
