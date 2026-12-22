# VqList

A list that fetches pages from your API and appends each new page to the items it has. Wraps Vuetify's `VList`.

Below the list it shows a Load more button until every item is loaded. With `infinite`, it loads the next page as the end scrolls into view instead.

## Live demo

<VDemo>
  <ListExample />
</VDemo>

The demo uses an in-browser mock API.

::: details View source code
<<< ../../../src/components/examples/data/ListExample.vue
:::

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | generated | Needed only to link the list: a `VqTableFilter` with the same `id` filters it, and [`useVqListControls(id)`](/composables/use-vq-list-controls) reloads it or changes its items. |
| `action` | `string` | required | URL to fetch from. See the [Server Contract](/guide/server-contract#vqlist). A change reloads from page 1. |
| `method` | `HttpMethod` | `"GET"` | HTTP method. |
| `itemsPerPage` | `number \| string` | `10` | Items to load at a time, sent as `itemsPerPage`. A change reloads from page 1. Before 1.0.0-beta.2, it was `pageSize` and sent as `page_size`. |
| `search` | `string` | `undefined` | Sent as `search`. A change refetches from page 1, after `filterDebounce`. |
| `params` | `object` | `undefined` | Extra query values sent with every request. A change refetches from page 1. |
| `filterDebounce` | `number \| string` | `0` | Delay in ms before a filter or `search` change refetches. |
| `loadMoreBtn` | `boolean` | `true` | Shows the built-in Load more button. It's left out with a `load-more` slot, with `infinite`, or while a `VqListLoadMoreBtn` is in the list. |
| `infinite` | `boolean` | `false` | Loads the next page as the end of the list scrolls into view, with Vuetify's `VInfiniteScroll`. |
| `infiniteProps` | `object` | `undefined` | Props for the `VInfiniteScroll`, such as `{ height: 400 }` or `{ mode: "manual" }`. |
| `selected` | `unknown[]` | `undefined` | `VList`'s selected values, for `v-model:selected` with `selectable`. |
| `keepSelection` | `boolean` | `false` | Keeps the selection when a filter, `search`, `params` or `action` changes. |

Any other attribute goes to [`VList`](https://vuetifyjs.com/api/v-list).

## Events

| Event | Payload | Fires when |
|-------|---------|------------|
| `error` | `unknown` | A request failed. A request superseded by a newer one doesn't emit. |
| `update:selected` | `unknown[]` | The selection changed. |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `default` | `VqListSlotProps` | The list's content. |
| `load-more` | `VqListSlotProps` | Rendered below the list, in place of the built-in button. |
| `no-data` | | Replaces the "No data available" row. An empty one, `<template #no-data />`, hides it, in place of the `hideNoData` prop that 1.0.0-beta.2 removes. |
| `error` | `VqLoadErrorSlotProps` | Replaces the message and Retry button shown when a page fails to load. Gets `{ error, retry, props }`. |
| `loading`, `empty` | | With `infinite`, passed to `VInfiniteScroll`. |

`VqListSlotProps`:

| Slot prop | Type | Description |
|-----------|------|-------------|
| `items` | `array` | Every item loaded so far. |
| `loadMore` | `() => Promise<VqListLoadStatus>` | Fetches the next page. Resolves to `"ok"`, `"empty"` once every item is loaded, or `"error"`. While a page loads, it waits for that one instead of sending another. |
| `finished` | `boolean` | `true` once every item has loaded. |
| `loading` | `boolean` | `true` during a request. |
| `error` | `unknown` | What the last request threw, until a page loads. |

## Basic example

```vue
<script setup>
import { VqList } from "@qnx/vuetify";
</script>

<template>
  <VqList action="posts" :items-per-page="15">
    <template #default="{ items }">
      <v-list-item v-for="post in items" :key="post.id" :title="post.title" />
    </template>
  </VqList>
</template>
```

## Your own controls

```vue
<script setup>
import { VqList } from "@qnx/vuetify";
</script>

<template>
  <VqList action="articles" :load-more-btn="false">
    <template #default="{ items, loadMore, loading, finished }">
      <v-list-item v-for="article in items" :key="article.id" :title="article.title" />
      <v-progress-linear v-if="loading" indeterminate />
      <v-btn v-if="!finished" :disabled="loading" @click="loadMore">More</v-btn>
      <p v-else>All articles loaded.</p>
    </template>
  </VqList>
</template>
```

## Infinite scroll

```vue
<script setup>
import { VqList } from "@qnx/vuetify";
</script>

<template>
  <VqList action="posts" infinite :infinite-props="{ height: 400 }">
    <template #default="{ items }">
      <v-list-item v-for="post in items" :key="post.id" :title="post.title" />
    </template>
  </VqList>
</template>
```

Give the scroll a `height`, or put the list in a container that scrolls, so the end isn't always in view.

For typed items, see [`useVqList`](/composables/use-vq-list).

<script setup>
import ListExample from '../../../src/components/examples/data/ListExample.vue'
</script>
