# setVqLocale

Overrides the text the library renders itself. `resetVqLocale` restores the defaults.

## Parameters

`setVqLocale` takes an object with any of these keys, and leaves the others as they are. Setting a key to `undefined` resets it to its default.

| Key | Default | Used by |
|-----|---------|---------|
| `submit` | `Submit` | `VqSubmitBtn` |
| `loadMore` | Vuetify's translation | `VqList`'s button, `VqListLoadMoreBtn` |
| `confirmTitle` | `Confirmation` | `VqDataTableItemAction` dialog title |
| `confirmDeleteDescription` | `Are you sure you want to delete this record?` | `VqDataTableItemAction` dialog text |
| `confirm` | `Confirm` | `VqDataTableItemAction` dialog |
| `cancel` | Vuetify's translation | `VqDataTableItemAction` dialog |
| `deleteTooltip` | `Delete` | `VqDataTableItemAction` tooltip and label |
| `submitErrorMessage` | `Please check input values.` | `VqDataTableItemAction`, for an error body without a message |
| `requestErrorMessage` | `Something went wrong. Please try again.` | Failed loads of `VqDataTable` and `VqList`, and `VqDataTableItemAction` |
| `retry` | `Retry` | The retry button of a failed load |
| `close` | Vuetify's translation | `VqMessageQueue` |
| `next` | `Next` | `VqMessageQueue`, as `Next (2)` |

Keys whose default is Vuetify's translation follow the app's Vuetify locale until you set them.

## Example

The change is reactive, so mounted components update.

```ts
import { setVqLocale, resetVqLocale } from "@qnx/vuetify";

setVqLocale({ submit: "Enviar", requestErrorMessage: "Algo salió mal." });

resetVqLocale();
```

The same object can be passed when installing the plugin, as `app.use(VqVuetify, { locale: { ... } })`. Since 1.0.0-beta.2, it applies to that app only, so use it when rendering on a server, where every request has its own app. `setVqLocale` applies to every app in the process and wins over it, and `resetVqLocale()` goes back to it.

The TypeScript type of the argument's full shape is exported as `VqLocale`.

::: info Changed in 1.0
`changeStatusTooltip` was removed. `deleteTooltip`, `requestErrorMessage`, `retry`, `close` and `next` are new.
:::
