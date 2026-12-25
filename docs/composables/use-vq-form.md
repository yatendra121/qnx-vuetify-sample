# useVqForm

Creates a form in script, and returns its component with its values and methods. Use it when script needs the form's values. Otherwise [`VqForm`](/components/form/vq-form) is simpler.

## Live demo

<VDemo>
  <UseVqFormExample />
</VDemo>

The demo uses a mock API.

::: details View source code
<<< ../../src/components/examples/composable/UseVqFormExample.vue
:::

## Parameters

`useVqForm(options?)` takes the options of vee-validate's [`useForm`](https://vee-validate.logaretm.com/v4/api/use-form/), and `id` and `valuesSchema`:

| Option | Type | Description |
|--------|------|-------------|
| `validationSchema` | `object` | A schema for vee-validate, such as a yup object. |
| `initialValues` | an object, a ref, or a getter | Starting values. The form resets when a ref or getter changes. |
| `valuesSchema` | `object` | [Maps nested values](/components/form/vq-form#mapping-nested-values) to field names. |
| `id` | `string` | Needed only for a [`VqSubmitBtn` outside the form](/components/form/vq-submit-btn#outside-a-form). |

## Returns

| Key | Description |
|-----|-------------|
| `wrapper` | The form component. Give it a name when you destructure it. |
| `values` | The current values, reactive. |
| `errors`, `meta` | Refs to the errors by field, and to vee-validate's form state (`valid`, `dirty`, `touched`). |
| `reset(state?)` | Puts the starting values back, or sets new ones: `reset({ values })`. Clears the errors. |
| `setFieldValue`, `setValues`, `setErrors`, `validate` | vee-validate's methods for this form. |

The `wrapper` takes the [props](/components/form/vq-form#props) of `VqForm`, except the four options above, and has its events and slot.

## Example

```vue
<script setup>
import { computed } from "vue";
import { useVqForm, VqNumberInput, VqSubmitBtn } from "@qnx/vuetify";
import { number, object } from "yup";

const { wrapper: OrderForm, values, reset } = useVqForm({
  validationSchema: object({
    quantity: number().required("Enter a quantity").min(1, "Order at least one"),
  }),
  initialValues: { quantity: 1 },
});

const total = computed(() => (values.quantity ?? 0) * 25);
</script>

<template>
  <OrderForm action="orders" @success="reset()">
    <VqNumberInput name="quantity" label="Quantity" :min="1" />
    <p>Total: €{{ total }}</p>
    <VqSubmitBtn>Order</VqSubmitBtn>
  </OrderForm>
</template>
```

## Values that load later

Pass a ref or a getter as `initialValues`, and the form fills in when the values arrive:

```vue
<script setup>
import { useAxios } from "@qnx/composables";
import { useVqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";

const { data } = useAxios("users/7");
const { wrapper: UserForm } = useVqForm({ initialValues: () => data.value?.data });
</script>

<template>
  <UserForm action="users/7" method="PUT">
    <VqTextField name="name" label="Name" />
    <VqSubmitBtn>Save</VqSubmitBtn>
  </UserForm>
</template>
```

<script setup>
import UseVqFormExample from '../../src/components/examples/composable/UseVqFormExample.vue'
</script>
