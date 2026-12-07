# VqAutocomplete

A validated autocomplete with static options, or options loaded from your API. Wraps Vuetify's `VAutocomplete`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |
| `items` | `array` | `[]` | Static options, used when there is no `action`. Changes are followed. |
| `action` | `string` | `undefined` | URL to load options from, on mount and again when it changes. See the [response shape](/guide/server-contract#vqautocomplete). |

Any other attribute goes to [`VAutocomplete`](https://vuetifyjs.com/api/v-autocomplete), including `item-title`, `item-value`, `multiple`, and `chips`.

## Model

`v-model` is optional. It holds the selected `item-value`, or an array with `multiple`, the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqAutocomplete } from "@qnx/vuetify";

const role = ref(null);
</script>

<template>
  <VqForm action="profile">
    <VqAutocomplete v-model="role" name="role" label="Role" />
  </VqForm>
  <p>Current value: {{ role }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes, from the input or from the form. Other listeners and slots go to `VAutocomplete`. An `error-messages` attribute is shown after the validation error.

It also emits `error` when loading the options from `action` fails; the options stay empty. While they load, the field shows its loading bar.

## Static options

```vue
<script setup>
import { VqForm, VqAutocomplete, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  role: string().required("Please select a role"),
});
</script>

<template>
  <VqForm action="users/role" method="PUT" :validation-schema="schema">
    <VqAutocomplete name="role" label="Role" :items="['Admin', 'Editor', 'Viewer']" />
    <VqSubmitBtn>Assign</VqSubmitBtn>
  </VqForm>
</template>
```

## Options from your API

```vue
<script setup>
import { VqForm, VqAutocomplete, VqSubmitBtn } from "@qnx/vuetify";
import { number, object } from "yup";

const schema = object({
  country_id: number().required("Please select a country"),
});
</script>

<template>
  <VqForm action="address" :validation-schema="schema">
    <VqAutocomplete
      name="country_id"
      label="Country"
      action="countries"
      item-title="name"
      item-value="id"
    />
    <VqSubmitBtn>Save</VqSubmitBtn>
  </VqForm>
</template>
```

## Multiple selection

```vue
<template>
  <VqAutocomplete
    name="tags"
    label="Tags"
    :items="['Vue', 'Vuetify', 'TypeScript']"
    multiple
    chips
    closable-chips
  />
</template>
```

## Options that change

`items` and `action` are followed, so a computed `action` loads new options when it changes, for example cities for a selected country:

```vue
<script setup>
import { computed, ref } from "vue";
import { VqAutocomplete } from "@qnx/vuetify";

const countryId = ref(1);
const citiesUrl = computed(() => `countries/${countryId.value}/cities`);
</script>

<template>
  <VqAutocomplete name="city_id" label="City" :action="citiesUrl" />
</template>
```
