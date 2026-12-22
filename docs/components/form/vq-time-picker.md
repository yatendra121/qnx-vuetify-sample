# VqTimePicker

A validated time input. Wraps Vuetify's `VTimeInput`: a text field the user can type a time in, with a time picker in a menu.

::: warning Changed in 1.0.0-beta.2
Before, it was a read-only `VTextField` with a `VTimePicker` in a menu. When you update:

- Update Vuetify to 4.4 or later, the first version with `VTimeInput`.
- Move `format`, `min`, `max`, `use-seconds` and the `allowed-*` props from `picker-props` to the field. In `picker-props` they reach only the menu, not a typed time.
- The field shows the time in the format of Vuetify's locale, `02:30 PM` in English, instead of the stored `14:30`. `format="24hr"` shows it as before.
- On desktop the menu has boxes for the hour and minute instead of the clock. `:picker-props="{ variant: 'dial' }"` brings the clock back.
:::

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules, `(value) => true \| "message"`. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates: `"input"`, `"blur"`, or `"submit"`. |
| `modelValue` | | `undefined` | For `v-model`, which follows the form's value both ways. |

Any other attribute goes to [`VTimeInput`](https://vuetifyjs.com/api/v-time-input): text field props such as `label`, `variant` and `clearable`, and picker props such as `format`, `min`, `max` and `use-seconds`. Its `picker-props` and `menu-props` reach the `VTimePicker` and the `VMenu`.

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

`update:modelValue` fires when the value changes. Other listeners and slots go to `VTimeInput`.

Clicking the field, or pressing the down arrow in it, opens the picker. Enter opens it too, as well as submitting the form.

## Value

An `HH:mm` string, such as `14:30`, or `HH:mm:ss` with `use-seconds`, whatever format the field shows. `initial-values` can be either, and stay as they are until the user changes the time.

A typed time is stored when the user leaves the field or presses Enter. In a 12-hour format it needs an `a` or `p`: typing `0230p` gives `02:30 PM`. With `min` or `max`, a time outside them becomes the nearest limit when the user leaves the field, an initial one too.

Clearing the field stores `null` (`undefined` before 1.0.0-beta.2), so an optional time in a yup schema needs [`.nullable()`](/guide/usage/#cleared-fields).

::: info Changed in 1.0
The picker was a `VTimePicker` in a menu or dialog, set by a `type` prop. It's now `VTimeInput`, without `type`.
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
    <VqTimePicker name="meetingTime" label="Meeting time" min="09:00" max="18:00" />
    <VqSubmitBtn>Schedule</VqSubmitBtn>
  </VqForm>
</template>
```

## A 24-hour clock

```vue
<template>
  <VqTimePicker name="alarm" label="Alarm" variant="outlined" format="24hr" />
</template>
```
