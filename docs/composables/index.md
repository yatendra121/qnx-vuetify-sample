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

## Deprecated

These still work in 1.0, and will be removed in a later major version.

| Export | Use instead |
|--------|-------------|
| [`useFormFilterRepository`](/composables/use-form-filter-repository) | [`useVqListControls`](/composables/use-vq-list-controls) |
| [`updateItemKeyValue`, `updateItemValue`, `deleteItemValue`](/composables/list-item-helpers) | `updateItem` and `removeItem` of [`useVqListControls`](/composables/use-vq-list-controls) |
