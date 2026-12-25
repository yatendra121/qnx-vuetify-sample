# Theming

`@qnx/vuetify` has no styles of its own. It renders Vuetify's components, so you change its look the way you change Vuetify's: with props, global defaults, and the theme.

## Props and variants

Pass any prop of the wrapped Vuetify component, such as `variant`, `density`, `color`, or `rounded`:

```vue
<script setup>
import { VqForm, VqTextField, VqSubmitBtn } from "@qnx/vuetify";
</script>

<template>
  <VqForm action="users">
    <VqTextField name="name" label="Name" variant="outlined" density="compact" />
    <VqSubmitBtn color="success" variant="tonal" size="large" block>Save</VqSubmitBtn>
  </VqForm>
</template>
```

## Global defaults

[Vuetify's global defaults](https://vuetifyjs.com/en/features/global-configuration/) work for `Vq*` components under their own names. They take the component's own props and those of the Vuetify component it wraps, and `class` and `style`. A prop set on a component wins.

```typescript
import { createVuetify } from "vuetify";

export default createVuetify({
  defaults: {
    VTextField: { variant: "outlined" }, // every text field, VqTextField too
    VqTextField: { density: "compact" }, // VqTextField only
    VqForm: { validateOn: "blur" },
    VqDataTable: { itemsPerPage: 25, filterDebounce: 300, hover: true },
    VqSubmitBtn: { color: "secondary", VIcon: { size: "small" } }, // icons inside it
    VqMessageQueue: { location: "bottom end" },
  },
});
```

The library sets a few looks of its own. Each gives way to your defaults:

| Component | Set by the library |
|-----------|--------------------|
| `VqSubmitBtn`, `VqListLoadMoreBtn` | `color="primary"` |
| `VqDataTableItemAction` | `color="primary"`, `variant="text"`, `density="comfortable"`, and a 400px wide dialog |
| `VqMessageQueue` | `location="top center"` and `closable` |

When a request fails, `VqDataTable`, `VqList`, and `VqAutocomplete` show Vuetify's `VEmptyState`, with the message in the theme's `error` colour and a Retry button. Style it in their defaults:

```typescript
import { createVuetify } from "vuetify";

export default createVuetify({
  defaults: {
    VqDataTable: {
      VEmptyState: {
        icon: "mdi-cloud-off-outline",
        VBtn: { variant: "outlined" }, // the Retry button
      },
    },
    VqAutocomplete: {
      // It is in the menu, so set it inside VMenu.
      VMenu: { VEmptyState: { VBtn: { variant: "outlined" } } },
    },
  },
});
```

## Colours and dark mode

The components use the colours of the current [Vuetify theme](https://vuetifyjs.com/en/features/theme/), so custom themes, dark mode, and `<v-theme-provider>` work without extra setup.

```typescript
import { createVuetify } from "vuetify";

export default createVuetify({
  theme: {
    defaultTheme: "dark",
    themes: {
      dark: { colors: { primary: "#7C4DFF" } },
    },
  },
});
```

## A named variant

[Vuetify's `aliases`](https://vuetifyjs.com/en/features/aliasing/) give a component a second name with defaults of its own:

```typescript
import { createVuetify } from "vuetify";
import { VqTextField } from "@qnx/vuetify";

export default createVuetify({
  aliases: { SearchField: VqTextField },
  defaults: {
    SearchField: { variant: "solo", prependInnerIcon: "mdi-magnify", clearable: true },
  },
});
```

`<SearchField name="search" />` is then a `VqTextField` with those props.

## Styles without utilities

A few components use Vuetify's utility classes, which are part of `vuetify/styles`. If your app imports only `vuetify/styles/core`, import `vuetify/styles/utilities` too.
