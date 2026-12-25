# Form Components

[`VqForm`](/components/form/vq-form) holds the values, validates them, and sends them to your API. The fields bind to it by `name`, and [`VqSubmitBtn`](/components/form/vq-submit-btn) submits it. See [Usage](/guide/usage/) for how they work together.

## Fields

A field is the Vuetify input it wraps, with its value and its error taken from the form. Outside a form, use the Vuetify input itself.

| Component | Wraps | Value |
|-----------|-------|-------|
| [`VqTextField`](/components/form/vq-text-field) | `VTextField` | `string` |
| [`VqTextarea`](/components/form/vq-textarea) | `VTextarea` | `string` |
| [`VqNumberInput`](/components/form/vq-number-input) | `VNumberInput` | `number` |
| [`VqSelect`](/components/form/vq-select) | `VSelect` | The selected option's value, or an array with `multiple` |
| [`VqCombobox`](/components/form/vq-combobox) | `VCombobox` | The selected or typed value, or an array with `multiple` |
| [`VqAutocomplete`](/components/form/vq-autocomplete) | `VAutocomplete` | The selected option's value, or an array with `multiple` |
| [`VqCheckbox`](/components/form/vq-checkbox) | `VCheckbox` | `boolean`, `false` until checked |
| [`VqSwitch`](/components/form/vq-switch) | `VSwitch` | `boolean`, `false` until switched on |
| [`VqRadioGroup`](/components/form/vq-radio-group) | `VRadioGroup` | The `value` of the selected radio |
| [`VqSlider`](/components/form/vq-slider) | `VSlider` | `number`, `min` until moved |
| [`VqRangeSlider`](/components/form/vq-range-slider) | `VRangeSlider` | `[start, end]`, `[min, max]` until moved |
| [`VqDatePicker`](/components/form/vq-date-picker) | `VDateInput` | `string`, such as `"2026-12-07"` |
| [`VqTimePicker`](/components/form/vq-time-picker) | `VTimeInput` | `string`, such as `"14:30"` |
| [`VqColorPicker`](/components/form/vq-color-picker) | `VColorInput` | `string`, such as `"#FF0000"` |
| [`VqOtpInput`](/components/form/vq-otp-input) | `VOtpInput` | `string` |
| [`VqFileInput`](/components/form/vq-file-input) | `VFileInput` | `File`, or `File[]` with `multiple` |
| [`VqFileUpload`](/components/form/vq-file-upload) | `VFileUpload` | `File`, or `File[]` with `multiple` |
| [`VqTextEditor`](/components/integration/vq-text-editor) | TinyMCE | HTML `string` |

Clearing a field, such as a text field with `clearable`, stores `null`.

## Field props

Every field takes these props, and any prop of the Vuetify component it wraps:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. It can be a path, such as `address.city`. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify rules, such as `(value) => !!value \|\| "Required"`. Ignored, with a warning, in a form with a `validation-schema`. |
| `validateOn` | `"input" \| "blur" \| "submit"` | the form's | When the field validates. |
| `modelValue` | the field's value | `undefined` | For `v-model`. |

`error-messages` shows a message of your own after the field's validation error. `disabled` and `readonly` on the form apply to its fields.

In an app with Vuetify's [`createRulesPlugin`](https://vuetifyjs.com/en/features/rules/), rules can be given by name: `:rules="['required', ['minLength', 8]]"`.

## v-model

`v-model` is optional, since the form already holds the value. Use it when the parent needs the value: it follows the form's value both ways.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqTextField } from "@qnx/vuetify";

const name = ref("");
</script>

<template>
  <VqForm action="profile">
    <VqTextField v-model="name" name="name" label="Name" />
  </VqForm>
  <p>Hello, {{ name }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes, from the input or from the form. Every other event and slot is the Vuetify component's own.

## Field methods

A template ref to a field has the methods of its Vuetify component, such as `focus()`. Three of them work on the form:

| Method | Description |
|--------|-------------|
| `validate()` | Validates the field, and resolves to its error messages. |
| `reset()` | Puts the starting value back. |
| `resetValidation()` | Clears the error and keeps the value. |

```vue
<script setup>
import { useTemplateRef } from "vue";
import { VqForm, VqTextField } from "@qnx/vuetify";

const email = useTemplateRef("email");
const required = (value) => !!value || "Email is required";

const checkEmail = async () => {
  const errors = await email.value.validate();
  if (errors.length) email.value.focus();
};
</script>

<template>
  <VqForm action="newsletter">
    <VqTextField ref="email" name="email" label="Email" :rules="[required]" />
    <v-btn @click="checkEmail">Check</v-btn>
  </VqForm>
</template>
```

[`VqTextEditor`](/components/integration/vq-text-editor) has none of these, since it isn't a Vuetify input.

## A form of your own

`VqForm` sends the values to your API. To do something else with them, such as pass them to the parent, use the same fields with vee-validate's [`useForm`](https://vee-validate.logaretm.com/v4/api/use-form/):

```vue
<script setup>
import { useForm } from "vee-validate";
import { VqTextField } from "@qnx/vuetify";

const emit = defineEmits(["search"]);

const { handleSubmit } = useForm();
const onSubmit = handleSubmit((values) => emit("search", values));

const required = (value) => !!value || "Enter a city";
</script>

<template>
  <v-form @submit="onSubmit">
    <VqTextField name="city" label="City" :rules="[required]" />
    <v-btn type="submit">Search</v-btn>
  </v-form>
</template>
```

## Limitations

- A `v-form` alone doesn't validate `Vq*` fields: its `validate()` doesn't know their `rules`. They need a `VqForm`, a [`useVqForm`](/composables/use-vq-form) form, or vee-validate's `useForm`, as above.
- The `name` isn't on the HTML `<input>`. For autofill and password managers, set `autocomplete`, such as `autocomplete="email"`. In a test, find a field by its label.
