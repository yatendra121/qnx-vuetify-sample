# VqList

A list that fetches its items from your API, and adds each new page to the items it has. Wraps Vuetify's [`VList`](https://vuetifyjs.com/en/api/v-list/).

A Load more button below the list fetches the next page. With `infinite`, scrolling to the end does. For items that your app already has, use `VList` itself.

## Live demo

<VDemo>
  <ListExample />
</VDemo>

The demo uses a mock API.

::: details View source code
<<< ../../../src/components/examples/data/ListExample.vue
:::

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `action` | `string` | required | URL to fetch from. See the [request and response](/guide/server-contract#vqlist). |
| `id` | `string` | generated | Links the list to a `VqTableFilter` or `useVqListControls`. See [The id](/components/data#the-id). |
| `itemsPerPage` | `number \| string` | `10` | Items to fetch at a time. |
| `search` | `string` | `undefined` | Sent as `search`. |
| `params` | `object` | `undefined` | Extra query values, such as `{ status: "active" }`. |
| `filterDebounce` | `number \| string` | `0` | Delay in ms before a changed filter or `search` is sent. |
| `infinite` | `boolean` | `false` | Fetches the next page on scroll, with Vuetify's [`VInfiniteScroll`](https://vuetifyjs.com/en/api/v-infinite-scroll/). |
| `infiniteProps` | `object` | `undefined` | Props for the `VInfiniteScroll`, such as `{ height: 400 }`. |
| `loadMoreBtn` | `boolean` | `true` | Shows the Load more button. |
| `selected` | `unknown[]` | `undefined` | The selected values, for `v-model:selected` with `VList`'s `selectable`. |
| `keepSelection` | `boolean` | `false` | Keeps the selection when a filter, `search`, `params`, or `action` changes. |
| `method` | `HttpMethod` | `"GET"` | HTTP method. |

It also takes any `VList` prop except `items`, such as `item-title`, `item-value`, `lines`, and `density`.

Changing any prop of the request starts again from page 1.

## Events

| Event | Payload | Fires when |
|-------|---------|------------|
| `error` | `unknown` | A page failed to load. |
| `update:selected` | `unknown[]` | The selection changed. |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `default` | `VqListSlotProps` | The content of the list. Without it, `VList` shows the items by `item-title` and `item-value`. |
| `load-more` | `VqListSlotProps` | Replaces the Load more button. |
| `no-data` | | Replaces the text of an empty list. `<template #no-data />` hides it. |
| `error` | `{ error, retry, props }` | Replaces the message and Retry button shown when a page fails to load. |
| `loading`, `empty` | | With `infinite`, shown at the end while a page loads, and once every item is loaded. |

`VqListSlotProps`:

| Slot prop | Type | Description |
|-----------|------|-------------|
| `items` | `array` | Every item loaded so far. |
| `loadMore` | `() => Promise<"ok" \| "empty" \| "error">` | Fetches the next page. Resolves to `"empty"` once every item is loaded. |
| `finished` | `boolean` | Every item is loaded. |
| `loading` | `boolean` | A request is running. |
| `error` | `unknown` | What the last request threw. |

## Template ref

| Method | Description |
|--------|-------------|
| `reload()` | Fetches again from page 1. |
| `loadMore()` | Fetches the next page. |

## Example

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

For typed `items`, use [`useVqList`](/composables/use-vq-list).

## Infinite scroll

Give the scroll a `height`, or put the list in a container that scrolls.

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

## Your own controls

```vue
<script setup>
import { VqList } from "@qnx/vuetify";
</script>

<template>
  <VqList action="posts">
    <template #default="{ items }">
      <v-list-item v-for="post in items" :key="post.id" :title="post.title" />
    </template>
    <template #load-more="{ items, loadMore, loading, finished }">
      <v-btn v-if="!finished" :loading="loading" @click="loadMore">Show more</v-btn>
      <p v-else>That's all {{ items.length }} posts.</p>
    </template>
  </VqList>
</template>
```

To restyle or move the button only, use [`VqListLoadMoreBtn`](/components/data/vq-list-load-more-btn).

## Limitations

Every item it loads stays on the page. For thousands of them, use a [`VqDataTable`](/components/data/vq-data-table), which shows one page at a time.

<script setup>
import ListExample from '../../../src/components/examples/data/ListExample.vue'
</script>
