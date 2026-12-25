# VqTimePicker

A time input for a form: the user types a time, or picks one in a menu. Wraps Vuetify's [`VTimeInput`](https://vuetifyjs.com/en/api/v-time-input/). Outside a form, use `VTimeInput` itself.

## Props

None of its own. It takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, and any `VTimeInput` prop, such as `label`, `format`, `min`, `max`, `use-seconds`, and `picker-props`.

Set `min`, `max`, and the `allowed-*` props on the field. In `picker-props` they limit only the menu, not a typed time.

## Value

An `HH:mm` string such as `14:30`, or `HH:mm:ss` with `use-seconds`, whatever format the field shows. A time outside `min` and `max` becomes the nearest limit when the user leaves the field.

## Example

The field shows the time in the format of Vuetify's locale. `format="24hr"` shows a 24-hour time, and `variant: "dial"` shows a clock face in the menu.

```vue
<script setup>
import { VqForm, VqTimePicker, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  startsAt: string().required("Choose a time"),
});
</script>

<template>
  <VqForm action="meetings" :validation-schema="schema">
    <VqTimePicker name="startsAt" label="Starts at" min="09:00" max="18:00" />
    <VqTimePicker name="reminder" label="Reminder" format="24hr" :picker-props="{ variant: 'dial' }" />
    <VqSubmitBtn>Schedule</VqSubmitBtn>
  </VqForm>
</template>
```
