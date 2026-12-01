# TypeScript

The components take the props, events and slots of the Vuetify component they wrap, so editors suggest and check them in templates. Pass your row type to [`useVqDataTable`](/composables/use-vq-data-table) or [`useVqList`](/composables/use-vq-list) to type their slots.

## Exported types

Import these with `import type` from `@qnx/vuetify`, except `VqTextEditorInit`, which comes from `@qnx/vuetify/integrations`.

| Type | Description |
|------|-------------|
| `HttpMethod` | Suggests common HTTP methods for a `method` prop, and accepts any other string. |
| `VqDataTableComponent<T>` | The type `useVqDataTable<T>()` returns. |
| `VqListComponent<T>` | The type `useVqList<T>()` returns. |
| `VqListSlotProps<T>` | Slot props of `VqList`'s `default` and `load-more` slots. |
| `VqFormOption<T>` | The options `useVqForm<T>()` takes. |
| `UseVqFormReturn<T>` | What `useVqForm<T>()` returns. |
| `VqFormWrapper` | The form component in `useVqForm().wrapper`. |
| `VqTextEditorInit` | TinyMCE options for `VqTextEditor`'s `init`. |
