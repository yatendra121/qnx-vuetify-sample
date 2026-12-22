# VqTimePicker

A validated time input: a read-only `VTextField` that opens Vuetify's `VTimePicker` in a menu.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `pickerProps` | `object` | `undefined` | Props for the `VTimePicker`, such as `{ format: "24hr", useSeconds: true }`. |
| `menuProps` | `object` | `undefined` | Props for the `VMenu`. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to the [`VTextField`](https://vuetifyjs.com/api/v-text-field), such as `label`, `variant` and `clearable`. The field has a `$clock` prepend icon by default.

## Model

`v-model` is optional. It holds an `HH:mm` string, the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqTimePicker } from "@qnx/vuetify";

const opensAt = ref(null);
</script>

<template>
  <VqForm action="profile">
    <VqTimePicker v-model="opensAt" name="opensAt" label="Opens at" />
  </VqForm>
  <p>Current value: {{ opensAt }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes. Other listeners and slots go to the `VTextField`.

Clearing the field stores `null` (`undefined` before 1.0.0-beta.2), so an optional time in a yup schema needs [`.nullable()`](/guide/usage/#cleared-fields).

Clicking the field, or pressing Space or the down arrow in it, opens the picker. Enter still submits the form.

## Value

An `HH:mm` string, such as `14:30`, or `HH:mm:ss` with `useSeconds`. The clock follows Vuetify's default format for the locale.

::: info Changed in 1.0
Attributes used to go to the picker, and a `type` prop chose a menu or a dialog. Attributes now go to the text field, and picker props go in `picker-props`.
:::

## Example

```vue
<script setup>
import { VqForm, VqTimePicker, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  meetingTime: string().required("Meeting time is required"),
});
</script>

<template>
  <VqForm action="meetings" :validation-schema="schema">
    <VqTimePicker name="meetingTime" label="Meeting time" />
    <VqSubmitBtn>Schedule</VqSubmitBtn>
  </VqForm>
</template>
```

## A 24-hour clock

```vue
<template>
  <VqTimePicker name="alarm" label="Alarm" variant="outlined" :picker-props="{ format: '24hr' }" />
</template>
```
