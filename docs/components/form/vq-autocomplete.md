# VqAutocomplete

A searchable select for a form, which can load its options from your API. Wraps Vuetify's [`VAutocomplete`](https://vuetifyjs.com/en/api/v-autocomplete/). Outside a form, use `VAutocomplete` itself.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `array` | `[]` | The options, when there is no `action`. |
| `action` | `string` | `undefined` | URL to load the options from. A change loads them again. See the [response](/guide/server-contract#vqautocomplete). |
| `params` | `object` | `undefined` | Extra query values for `action`, such as `{ active: 1 }`. A change loads the options again. |
| `serverSearch` | `boolean` | `false` | Sends the typed text to `action`. See [Searching on the server](#searching-on-the-server). |
| `filterDebounce` | `number \| string` | `300` | Delay in ms before the typed text is sent. |

It also takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VAutocomplete` prop, such as `label`, `item-title`, `item-value`, `multiple`, and `chips`.

## Events

| Event | Payload | Fires when |
|-------|---------|------------|
| `error` | `unknown` | Loading the options failed. The menu then shows a message and a Retry button. |

## Options from your API

```vue
<script setup>
import { VqForm, VqAutocomplete, VqSubmitBtn } from "@qnx/vuetify";
import { number, object } from "yup";

const schema = object({
  countryId: number().required("Select a country"),
});
</script>

<template>
  <VqForm action="address" :validation-schema="schema">
    <VqAutocomplete
      name="countryId"
      label="Country"
      action="countries"
      item-title="name"
      item-value="id"
    />
    <VqSubmitBtn />
  </VqForm>
</template>
```

The options load once, and typing searches among them.

## Searching on the server

When the endpoint returns only some of the options, such as one page, set `server-search`. The typed text is sent as `search`, and the menu shows what the server answers. Scrolling the menu doesn't load more.

```vue
<script setup>
import { VqForm, VqAutocomplete, VqSubmitBtn } from "@qnx/vuetify";

const project = { id: 3, ownerId: 7, owner: { id: 7, name: "Asha" } };
</script>

<template>
  <VqForm :action="`projects/${project.id}`" method="PUT" :initial-values="{ ownerId: project.ownerId }">
    <VqAutocomplete
      name="ownerId"
      label="Owner"
      action="users"
      server-search
      :items="[project.owner]"
      item-title="name"
      item-value="id"
    />
    <VqSubmitBtn />
  </VqForm>
</template>
```

Pass the option of a saved value in `items`, as here. Otherwise the field shows the bare value when the server's answer doesn't include it.

## Options that depend on another field

```vue
<script setup>
import { VqForm, VqAutocomplete, VqSelect } from "@qnx/vuetify";

const countries = [
  { title: "India", value: "in" },
  { title: "Spain", value: "es" },
];
</script>

<template>
  <VqForm v-slot="{ values }" action="address" :initial-values="{ country: 'in' }">
    <VqSelect name="country" label="Country" :items="countries" />
    <VqAutocomplete
      name="cityId"
      label="City"
      action="cities"
      :params="{ country: values.country }"
      item-title="name"
      item-value="id"
    />
  </VqForm>
</template>
```
