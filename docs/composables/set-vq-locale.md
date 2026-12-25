# setVqLocale

Changes the texts that the library shows itself, such as Submit and Retry.

To set them once at startup, pass `locale` to the plugin. To change them later, call `setVqLocale`: components on the page update. `resetVqLocale()` undoes `setVqLocale`.

```ts
import { createApp } from "vue";
import VqVuetify, { setVqLocale, resetVqLocale } from "@qnx/vuetify";
import App from "./App.vue";

createApp(App).use(VqVuetify, { locale: { submit: "Save" } });

setVqLocale({ submit: "Enviar", retry: "Reintentar" });
resetVqLocale(); // back to "Save"
```

`setVqLocale` affects every app that runs in the process. For server-side rendering, use the plugin's `locale`, which affects its own app only.

## Parameters

Both take an object with any of these keys:

| Key | Default | Used by |
|-----|---------|---------|
| `submit` | `Submit` | `VqSubmitBtn` |
| `loadMore` | Vuetify's translation | `VqList`, `VqListLoadMoreBtn` |
| `requestErrorMessage` | `Something went wrong. Please try again.` | `VqDataTable`, `VqList`, `VqAutocomplete`, `VqDataTableItemAction` |
| `retry` | `Retry` | `VqDataTable`, `VqList`, `VqAutocomplete` |
| `confirmTitle` | `Confirmation` | `VqDataTableItemAction` |
| `confirmDeleteDescription` | `Are you sure you want to delete this record?` | `VqDataTableItemAction` |
| `confirm` | `Confirm` | `VqDataTableItemAction` |
| `cancel` | Vuetify's translation | `VqDataTableItemAction` |
| `deleteTooltip` | `Delete` | `VqDataTableItemAction` |
| `submitErrorMessage` | `Please check input values.` | `VqDataTableItemAction`, for an error without a message |
| `close` | Vuetify's translation | `VqMessageQueue` |
| `next` | `Next` | `VqMessageQueue` |

## Several languages

Add the texts to Vuetify's messages, and pass their keys. They then change with Vuetify's locale, as its own texts do.

```ts
import { createApp } from "vue";
import { createVuetify } from "vuetify";
import { en, fr } from "vuetify/locale";
import VqVuetify from "@qnx/vuetify";
import App from "./App.vue";

const vuetify = createVuetify({
  locale: {
    messages: {
      en: { ...en, vq: { submit: "Save" } },
      fr: { ...fr, vq: { submit: "Enregistrer" } },
    },
  },
});

createApp(App).use(vuetify).use(VqVuetify, { locale: { submit: "$vuetify.vq.submit" } });
```
