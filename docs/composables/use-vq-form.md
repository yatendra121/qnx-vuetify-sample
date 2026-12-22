# useVqForm

Creates a form in script and returns its component, with its values and helpers such as `reset` and `setFieldValue`. Use it when script needs the form's state; otherwise [`VqForm`](/components/form/vq-form) is simpler.

## Live demo

<VDemo>
  <UseVqFormExample />
</VDemo>

The demo uses an in-browser mock API.

::: details View source code
<<< ../../src/components/examples/composable/UseVqFormExample.vue
:::

## Parameters

`useVqForm(options?)` takes a `VqFormOption`: vee-validate's [`useForm` options](https://vee-validate.logaretm.com/v4/api/use-form/#arguments), plus:

| Option | Type | Description |
|--------|------|-------------|
| `id` | `string` | Id of the form, needed only for a `VqSubmitBtn` outside it. Generated when not set. |
| `validationSchema` | `object` | Schema for vee-validate, such as a Yup object. |
| `initialValues` | `object`, `Ref` or getter | Applied when the form is created. A ref or getter also resets the form when it changes. |
| `valuesSchema` | `object` | Maps nested values, as on [`VqForm`](/components/form/vq-form#mapping-nested-values). |

The type parameter sets the type of the values: `useVqForm<{ email: string }>()`.

## Returns

A `UseVqFormReturn`:

| Key | Type | Description |
|-----|------|-------------|
| `wrapper` | `VqFormWrapper` | The form component. Rename it when destructuring and use it in your template. |
| `values` | `object` | The current values, reactive. |
| `errors` | `Ref<object>` | The first error of each invalid field. |
| `meta` | `Ref<object>` | vee-validate's form state: `valid`, `dirty`, `touched`... |
| `reset` | `(state?) => void` | Restores the initial values, or sets the given ones, and clears the errors. |
| `setFieldValue`, `setValues`, `setErrors`, `validate` | | vee-validate's form helpers. |

## The wrapper component

`wrapper` takes the same props as `VqForm` except `id`, `initialValues`, `valuesSchema` and `validationSchema`, which come from the options. It fires the same [events](/components/form/vq-form#events), and its default slot gets the same `VqFormSlotProps`.

## Resetting after success

```vue
<script setup>
import { useVqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const { wrapper: UserForm, reset } = useVqForm({
  validationSchema: object({
    name: string().required("Name is required"),
  }),
  initialValues: { name: "" },
});
</script>

<template>
  <UserForm action="users" @success="reset()">
    <VqTextField name="name" label="Name" />
    <VqSubmitBtn>Create</VqSubmitBtn>
    <v-btn variant="text" @click="reset()">Clear</v-btn>
  </UserForm>
</template>
```

## Values loaded later

Pass a ref, and the form resets to it whenever it changes, for example once a record loads:

```vue
<script setup>
import { onMounted, ref } from "vue";
import { useVqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";

const user = ref({ name: "" });

const { wrapper: EditForm, values } = useVqForm({ initialValues: user });

onMounted(async () => {
  user.value = { name: "Asha" }; // e.g. from an API
});
</script>

<template>
  <EditForm action="users/7" method="PUT">
    <VqTextField name="name" label="Name" />
    <p>Saving as {{ values.name }}</p>
    <VqSubmitBtn>Save</VqSubmitBtn>
  </EditForm>
</template>
```

::: info Changed in 1.0
`initialValues` had to be a ref and was applied only when it changed. It can be a plain object now.
:::

::: warning Renamed in 1.0.0-beta.2
The option `formId` is `id`, and `resetForm()` is `reset()`, as on `VqForm`. To keep the old name in your code: `const { reset: resetForm } = useVqForm()`.
:::

<script setup>
import UseVqFormExample from '../../src/components/examples/composable/UseVqFormExample.vue'
</script>
