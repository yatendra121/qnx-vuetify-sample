# VqAutocomplete

A validated autocomplete with static options, or options loaded from your API. Wraps Vuetify's `VAutocomplete`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |
| `items` | `array` | `[]` | Static options, used when there is no `action` or until its options arrive. With `server-search`, also the options of saved values. Changes are followed. |
| `action` | `string` | `undefined` | URL to load options from, on mount and again when it changes. See the [response shape](/guide/server-contract#vqautocomplete). |
| `params` | `object` | `undefined` | Extra query values sent to `action`, such as `{ active: 1 }`. A change loads the options again. |
| `serverSearch` | `boolean` | `false` | Sends the typed text to `action` as `search`. See [Searching on the server](#searching-on-the-server). |
| `filterDebounce` | `number` | `300` | Delay in ms before typed text is sent with `server-search`. |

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

It also emits `error` when loading the options from `action` fails. The menu then shows the locale's `requestErrorMessage` and a Retry button. While they load, the field shows its loading bar.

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

Only the options in the response can be found by typing. When the endpoint returns just some of them, such as one page, use `server-search`.

## Searching on the server

With `server-search`, the typed text is sent as `search` after a 300 ms pause, and the menu shows what the server answers:

```vue
<script setup>
import { VqAutocomplete } from "@qnx/vuetify";

defineProps({ project: { type: Object, required: true } });
</script>

<template>
  <VqAutocomplete
    name="owner_id"
    label="Owner"
    action="users"
    server-search
    :items="[project.owner]"
    :model-value="project.owner.id"
    item-title="name"
    item-value="id"
  />
</template>
```

A saved value may not be among the options the server sends first, and the field then has no title to show for it, only the value. Give its option with `items`, as above, or use `return-object`, whose value has the title. Options the user picks keep their titles.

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
