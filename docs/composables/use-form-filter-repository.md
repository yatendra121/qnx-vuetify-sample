# useFormFilterRepository

::: warning Deprecated
Use [`useVqListControls(id)`](/composables/use-vq-list-controls), which takes the `id` itself and can also change rows.
:::

Asks a `VqDataTable` or `VqList` to refetch from outside it. Call it where Pinia is active, such as in `setup`.

## Parameters

| Param | Type | Description |
|-------|------|-------------|
| `formKey` | `string` | The table or list's `id` followed by `_filter`, such as `posts_filter`. |

## Returns

| Method | Description |
|--------|-------------|
| `reload()` | Refetches. A table stays on its page. |
| `reset()` | Refetches from page 1. It **doesn't** clear the filter's fields. |

Both work on tables and lists, with or without a `VqTableFilter`.

## Moving to useVqListControls

```ts
import { useFormFilterRepository, useVqListControls } from "@qnx/vuetify";

// Before
const { reload } = useFormFilterRepository("posts_filter");

// After
const posts = useVqListControls("posts");
posts.reload();
```
