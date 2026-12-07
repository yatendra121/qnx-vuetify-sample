# VqListLoadMoreBtn

A Load more button for `VqList`. `VqList` already shows one below the list, so use this only to place the button yourself, such as inside the list or with other props. It must be inside a `VqList`, which it finds by injection, and while it's there the list leaves out its own.

## Props

None. Any attribute goes to [`VBtn`](https://vuetifyjs.com/api/v-btn). `color` defaults to `primary`.

## Events and slots

There are no events of its own. Slots go to `VBtn`, so its `prepend` and `append` slots work, and the `default` slot replaces the label. Otherwise the label comes from the [locale](/composables/set-vq-locale) `loadMore` text.

## Behaviour

- It shows a spinner during a request. It stays enabled, so keyboard focus isn't lost, and a click while loading waits for that page instead of asking for another.
- It disappears once every item has loaded.

## Example

```vue
<script setup>
import { VqList, VqListLoadMoreBtn } from "@qnx/vuetify";
</script>

<template>
  <VqList action="posts">
    <template #default="{ items }">
      <v-list-item v-for="post in items" :key="post.id" :title="post.title" />
      <VqListLoadMoreBtn block variant="tonal" />
    </template>
  </VqList>
</template>
```
