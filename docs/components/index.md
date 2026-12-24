# Components

Each component wraps a Vuetify 4 component. Any prop, event, or slot it doesn't use itself goes to that component.

| Group | Components |
|-------|------------|
| [Form](/components/form) | [`VqForm`](/components/form/vq-form), [`VqSubmitBtn`](/components/form/vq-submit-btn), and the [fields](/components/form#fields) |
| [Data](/components/data) | [`VqDataTable`](/components/data/vq-data-table), [`VqDataTableItemAction`](/components/data/vq-data-table-item-action), [`VqSerialNo`](/components/data/vq-serial-no), [`VqList`](/components/data/vq-list), [`VqListLoadMoreBtn`](/components/data/vq-list-load-more-btn), [`VqTableFilter`](/components/data/vq-table-filter) |
| Feedback | [`VqMessageQueue`](/components/feedback/vq-message-queue) |
| [Integrations](/components/integration) | [`VqTextEditor`](/components/integration/vq-text-editor) |

For `useVqForm`, `useVqListControls`, and the other functions, see [Composables & Utilities](/composables/).

## Which one to use

The components add forms and API requests to Vuetify's. Where you need neither, use Vuetify's own.

| For | Use |
|-----|-----|
| A form that sends its values to your API | `VqForm`, with `Vq*` fields |
| A form that does something else with them | [A form of your own](/components/form#a-form-of-your-own), with `Vq*` fields |
| An input outside a form | Vuetify's input, such as `VTextField` |
| Rows that your API sends in pages | `VqDataTable` or `VqList` |
| Rows that your app already has | Vuetify's `VDataTable` or `VList` |
| A row action that asks for confirmation | `VqDataTableItemAction` |
| A row action with a form of its own | Vuetify's `VDialog` with a `VqForm` |
| A message from anywhere in the app | `VqMessageQueue` |
| A message that belongs to one page | Vuetify's `VAlert` or `VSnackbar` |
