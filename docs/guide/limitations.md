# Limitations

Known behaviour of the installed 1.0 beta, each confirmed by testing it. Where there's a workaround, it's listed.

::: info Fixed in 1.0
Most of the limitations earlier versions listed here are fixed: validation now follows `validate-on`, `v-model` works on every field, every failed request fires an event, `useVqForm` applies `initialValues` on creation, `VqFileInput` stores its file at `name`, `VqOtpInput` shows its errors, `VqAutocomplete` follows changes to `items` and `action`, `reload()` and `reset()` work on tables, and `VqSubmitBtn` outside its form shows the busy state. The [changelog](https://github.com/yatendra121/vq-vuetify/blob/main/CHANGELOG.md) lists every change.
:::

## Tables and lists

| Limitation | Workaround |
|------------|------------|
| Before 1.0.0-beta.2, `VqList` sends its page size as `page_size`, not as `itemsPerPage` like `VqDataTable`. | Accept both names on the server, as in the [server contract](/guide/server-contract#pagination-and-sorting). |
| `reset()` from [`useVqListControls`](/composables/use-vq-list-controls) goes back to the first page, but doesn't clear the fields of a `VqTableFilter`. | Call the filter's own [`reset()`](/components/data/vq-table-filter#clearing-the-filter), or put a `type="reset"` button in it. |
| With `show-select`, two checkboxes clicked in the same tick can keep only the second selection. This is Vuetify's `VDataTableServer` behaviour. | None needed for real clicks. |

## Integrations

| Limitation | Workaround |
|------------|------------|
| A self-hosted TinyMCE 7 without a license key shows an evaluation notice. | Pass `:init="{ license_key: 'gpl' }"`, or your commercial key, to [`VqTextEditor`](/components/integration/vq-text-editor). |
