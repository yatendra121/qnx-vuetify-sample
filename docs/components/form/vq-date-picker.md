# VqDatePicker

A validated date input: a read-only text field that opens Vuetify's `VDatePicker` in a menu or dialog.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `label` | `string` | `""` | Label of the text field. |
| `date-only` | `boolean` | `false` | Store a `YYYY-MM-DD` string instead of a `Date`. Recommended: see [Time zones](#time-zones). |
| `multiple` | `boolean \| "range" \| number` | `false` | Pick several dates (`true`), a range (`"range"`), or up to that many dates. |
| `type` | `boolean` | `false` | `false` opens a menu, `true` opens a dialog. |
| `field-props` | `object` | | Props for the text field, such as `{ variant: "outlined" }`. |

`id` and `placeholder` go to the text field. Any other attribute goes to [`VDatePicker`](https://vuetifyjs.com/api/v-date-picker), **not** the text field: `min`, `max`, and `color` work there, and text-field props such as `variant` go in `field-props`.

## Events and slots

There are no events of its own. Listeners and slots go to `VDatePicker`. Don't use `v-model`: see [Values and v-model](/guide/usage/#values-and-v-model).

## Value

- A picked date is stored as a `Date` at local midnight, or as a `YYYY-MM-DD` string with `date-only`. With `multiple`, the value is an array.
- `initial-values` can be a `Date` or a string. A `YYYY-MM-DD` string shows on that day in every time zone.
- The text field shows the value as `YYYY-MM-DD`, with several dates separated by commas.
- The menu closes after a pick, except with `multiple`. Space or ArrowDown opens it from the keyboard.

## Time zones

Without `date-only`, the stored `Date` is local midnight, and JSON sends it in UTC. Anywhere east of Greenwich that is the previous day: 1 December picked in India reaches the server as `2026-11-30T18:30:00.000Z`. Add `date-only` so the server gets `2026-12-01` in every time zone. Filters in a [`VqTableFilter`](/components/data/vq-table-filter) are sent the same way.

A date the server sends at UTC midnight, such as Laravel's `2024-01-15T00:00:00.000000Z`, shows as the day before west of Greenwich. Send `YYYY-MM-DD` instead, for example with Laravel's `date:Y-m-d` cast.

::: tip Next release
In the next `@qnx/vuetify` release, `date-only` is on by default (`:date-only="false"` keeps a `Date`), and a date at UTC midnight shows on its own day. Adding `date-only` now keeps the value the same after the upgrade.
:::

## Example

Use Yup's `string()` with `date-only`, since the value is a `YYYY-MM-DD` string.

```vue
<script setup>
import { VqForm, VqDatePicker, VqSubmitBtn } from "@qnx/vuetify";
import { object, string } from "yup";

const schema = object({
  birthDate: string().required("Date of birth is required"),
});
</script>

<template>
  <VqForm id="profile" action="profile" :validation-schema="schema">
    <VqDatePicker name="birthDate" label="Date of birth" date-only />
    <VqSubmitBtn>Save</VqSubmitBtn>
  </VqForm>
</template>
```

## A date range

```vue
<template>
  <VqDatePicker name="stay" label="Stay" multiple="range" date-only />
</template>
```

The value is the first and last day, such as `["2026-12-01", "2026-12-05"]`.

## Dialog with a limit

```vue
<template>
  <VqDatePicker name="eventDate" label="Event date" type min="2026-01-01" date-only />
</template>
```
