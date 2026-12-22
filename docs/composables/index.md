# Composables & Utilities

| Export | Description |
|--------|-------------|
| [`useVqForm`](/composables/use-vq-form) | Creates a form in script, with its values and helpers |
| [`useVqDataTable`](/composables/use-vq-data-table) | `VqDataTable` with a typed `item` slot prop |
| [`useVqList`](/composables/use-vq-list) | `VqList` with typed slot props |
| [`useVqListControls`](/composables/use-vq-list-controls) | Reloads a table or list, or changes its rows, from outside it |
| [`useMessageInstance`](/components/feedback/vq-message-queue#usemessageinstance) | Shows a message through `VqMessageQueue` |
| [`collectVqHeaders`](/composables/collect-vq-headers) | Adds a `#` column to table headers |
| [`setVqLocale`, `resetVqLocale`](/composables/set-vq-locale) | Overrides the library's built-in text |
| [Types](/composables/types) | The exported TypeScript types |

All of these are imported from `@qnx/vuetify`.

## Removed in 1.0.0-beta.2

The old names on the left are gone. The ones on the right work in the earlier 1.0 betas too, so you can switch before you update.

| Before | Now |
|--------|-----|
| `useFormFilterRepository("users_filter")` | [`useVqListControls("users")`](/composables/use-vq-list-controls) |
| `updateItemKeyValue("users", id, key, value)` | `useVqListControls("users").updateItem(id, key, value)` |
| `updateItemValue("users", id, row)` | `useVqListControls("users").updateItem(id, row)` |
| `deleteItemValue("users", id)` | `useVqListControls("users").removeItem(id)` |
| `VqDatatableItemAction` | [`VqDataTableItemAction`](/components/data/vq-data-table-item-action) |
