# VqDatePicker

A date input for a form: the user types a date, or picks one in a menu. Wraps Vuetify's [`VDateInput`](https://vuetifyjs.com/en/api/v-date-input/). Outside a form, use `VDateInput` itself. Its value is a `Date`, not a string.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `multiple` | `boolean \| "range" \| number` | `false` | Picks several dates (`true`), a range (`"range"`), or up to that many dates (a number). The value is then an array. |
| `dateOnly` | `boolean` | `true` | Stores `YYYY-MM-DD` strings. `false` stores `Date` objects. |

It also takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VDateInput` prop, such as `label`, `min`, `max`, `allowed-dates`, and `display-format`.

The value changes as the user picks. With `:hide-actions="false"`, the menu has OK and Cancel buttons.

## Value

A `YYYY-MM-DD` string, whatever format the field shows. It is the same day in every time zone. `initial-values` can be such a string, a `Date`, or a timestamp at midnight UTC, such as `2026-01-15T00:00:00Z`.

::: warning
With `:date-only="false"`, the value is a `Date` at local midnight. JSON converts it to UTC, so east of Greenwich your server receives the previous day.
:::

## Example

```vue
<script setup>
import { VqForm, VqDatePicker, VqSubmitBtn } from "@qnx/vuetify";
import { array, object, string } from "yup";

const schema = object({
  birthday: string().nullable(),
  stay: array().required("Choose your dates"),
});
</script>

<template>
  <VqForm action="bookings" :validation-schema="schema">
    <VqDatePicker name="birthday" label="Birthday" clearable />
    <VqDatePicker name="stay" label="Stay" multiple="range" min="2026-01-01" />
    <VqSubmitBtn>Book</VqSubmitBtn>
  </VqForm>
</template>
```
