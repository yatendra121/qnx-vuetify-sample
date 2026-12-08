# VqNumberInput

A validated number input with + and − buttons. Wraps Vuetify's `VNumberInput` and binds to the parent form by `name`. It stores a number, not the text typed.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VNumberInput`](https://vuetifyjs.com/api/v-number-input), including `min`, `max`, `step`, `precision`, and `control-variant`.

## Model

`v-model` is optional. It holds a `number`, or `null` once the field is cleared, the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqNumberInput } from "@qnx/vuetify";

const value = ref(null);
</script>

<template>
  <VqForm action="profile">
    <VqNumberInput v-model="value" name="sessions" label="Sessions per week" :min="0" />
  </VqForm>
  <p>Current value: {{ value }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes, from the input or from the form. Other listeners and slots go to `VNumberInput`. An `error-messages` attribute is shown after the validation error.

## Limits and decimals

The value is kept between `min` and `max`. `step` sets how much the buttons change it; `precision` sets the number of decimals.

```vue
<script setup>
import { VqForm, VqNumberInput, VqSubmitBtn } from "@qnx/vuetify";
import { number, object } from "yup";

const schema = object({
  weight: number().nullable().required("Enter the weight"),
});
</script>

<template>
  <VqForm action="measurements" :validation-schema="schema">
    <VqNumberInput name="weight" label="Weight (kg)" :min="30" :max="200" :step="0.5" :precision="1" />
    <VqSubmitBtn />
  </VqForm>
</template>
```

An untouched field is left out of the values, and a cleared one is `null`; `number().nullable().required()` rejects both.
