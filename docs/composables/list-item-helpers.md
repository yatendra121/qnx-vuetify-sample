# List item helpers

::: warning Deprecated
Use `updateItem` and `removeItem` of [`useVqListControls(id)`](/composables/use-vq-list-controls).
:::

`updateItemKeyValue`, `updateItemValue`, and `deleteItemValue` change rows a `VqDataTable` or `VqList` has already loaded, so you can update the screen without refetching.

## Parameters

| Function | Parameters | Replaced by |
|----------|------------|-------------|
| `updateItemKeyValue` | `(listId, itemId, key, value)` | `useVqListControls(listId).updateItem(itemId, key, value)` |
| `updateItemValue` | `(listId, itemId, row)` | `useVqListControls(listId).updateItem(itemId, row)` |
| `deleteItemValue` | `(listId, itemId)` | `useVqListControls(listId).removeItem(itemId)` |

`listId` is the table or list's `id`, with no `_filter` suffix. Rows are found by the `item-value` of their table or list, else by their `id` key, and ids match loosely, so `"1"` finds the row whose id is the number `1`. When no row matches, nothing changes and an error naming the id and the list is logged.

## Example

```ts
import { deleteItemValue, updateItemKeyValue, useVqListControls } from "@qnx/vuetify";

// Before
updateItemKeyValue("users", 7, "status", "inactive");
deleteItemValue("users", 7);

// After
const users = useVqListControls("users");
users.updateItem(7, "status", "inactive");
users.removeItem(7);
```
