# useVqList

Returns `VqList` with typed slot props. It accepts the same [props, attributes, and slots](/components/data/vq-list) at runtime.

## Type Parameter

| Param | Description |
|-------|-------------|
| `TItem` | The type of each list item. |

## Returns

A component, typed as `VqListComponent<TItem>`. The `default` and `load-more` slots get `VqListSlotProps<TItem>`: `items` is `TItem[]`, and `loadMore`, `finished`, `loading` and `error` are typed too.

## Example

```vue
<script setup lang="ts">
import { useVqList } from "@qnx/vuetify";

interface Post {
  id: number;
  title: string;
}

const PostList = useVqList<Post>();
</script>

<template>
  <PostList action="posts" :items-per-page="15" :load-more-btn="false">
    <template #default="{ items, loadMore, finished }">
      <v-list-item v-for="post in items" :key="post.id" :title="post.title" />
      <v-btn v-if="!finished" @click="loadMore">More posts</v-btn>
    </template>
  </PostList>
</template>
```

Call it in `<script setup>`, so the same component is reused across renders.
