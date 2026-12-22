# VqDatePicker

A validated date input. Wraps Vuetify's `VDateInput`: a text field that opens a date picker in a menu.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `multiple` | `boolean \| "range" \| number` | `false` | Pick several dates (`true`), a range (`"range"`), or up to that many dates (a number). The value is then an array. |
| `dateOnly` | `boolean` | `true` | Store `YYYY-MM-DD` strings. Set it to `false` to store `Date` objects at local midnight. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VDateInput`](https://vuetifyjs.com/api/v-date-input): text field props such as `label`, `variant` and `prepend-inner-icon`, and picker props such as `min`, `max`, `color` and `hide-actions`.

## Model

`v-model` is optional. It holds a `YYYY-MM-DD` string, or an array with `multiple`, the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm, VqDatePicker } from "@qnx/vuetify";

const startDate = ref(null);
</script>

<template>
  <VqForm action="profile">
    <VqDatePicker v-model="startDate" name="startDate" label="Start date" />
  </VqForm>
  <p>Current value: {{ startDate }}</p>
</template>
```

## Events and slots

`update:modelValue` fires when the value changes. Other listeners and slots go to `VDateInput`.

## Value

A `YYYY-MM-DD` string, such as `2026-12-07`. It's the same date in every time zone, so it reaches the server as the date the user picked. `initial-values` can be such a string or a `Date`.

Clearing the field stores `null` (`undefined` before 1.0.0-beta.2), so an optional date in a yup schema needs [`.nullable()`](/guide/usage/#cleared-fields).

::: warning dateOnly: false
A `Date` at local midnight goes into a JSON body as UTC, so anywhere east of Greenwich the server receives the previous day. Keep the default unless you need the object.
:::

::: info Changed in 1.0
The picker was a `VDatePicker` in a menu or dialog, set by a `type` prop, and stored a `Date`. It's now `VDateInput`, without `type`, and stores a string.
:::

## Example

```vue
<script setup>
import { VqForm, VqDatePicker, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  birthDate: string().required("Date of birth is required"),
});
</script>

<template>
  <VqForm action="profile" :validation-schema="schema">
    <VqDatePicker name="birthDate" label="Date of birth" max="2026-12-31" />
    <VqSubmitBtn>Save</VqSubmitBtn>
  </VqForm>
</template>
```

## A date range

```vue
<template>
  <VqDatePicker name="stay" label="Stay" multiple="range" min="2026-01-01" />
</template>
```
