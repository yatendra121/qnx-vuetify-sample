# Server Contract

What the components send and the response shapes they expect. Requests go through the axios instance you set with [`setAxiosInstance`](/guide/installation/#point-requests-at-your-api). The bodies match what [`@qnx/response`](https://www.npmjs.com/package/@qnx/response) sends.

## Pagination and sorting

### VqDataTable

**Request:** the `method` prop (default `GET`), with this query:

```
users?status=active&search=abc&page=1&itemsPerPage=10&sortBy[0][name]=asc
```

The brackets are percent-encoded on the wire. The order is: the [`VqTableFilter`](/components/data/vq-table-filter) values, then the `params` prop, then the `search` prop, then `page` and `itemsPerPage`, then one `sortBy[n][column]=asc|desc` for each sorted column. Empty values (`""`, `null`, `undefined`) are left out.

`sortBy` defaults to `[]`, so nothing is sorted until the user clicks a column or you set the prop.

### VqList

**Request:** the `method` prop (default `GET`), with the filter values, `params` and `search`, then `page` and `itemsPerPage`:

```
posts?search=abc&page=1&itemsPerPage=10
```

::: warning Changed in 1.0.0-beta.2
Before, `VqList` sent the page size as `page_size`. An endpoint that reads only that name falls back to its own page size, and the list may end too early. Read `itemsPerPage` there, or have the list send both: `:params="{ page_size: 10 }"`.
:::

### The page response

Both read a page in either shape:

```json
{
  "data": [{ "id": 1, "name": "Asha" }],
  "total": 37
}
```

```json
{
  "data": {
    "data": [{ "id": 1, "name": "Asha" }],
    "total": 37
  }
}
```

The first is what `@qnx/response` 1.0 sends; the second is the shape earlier versions documented. Without a `total`, a page shorter than the page size is taken as the last one.

## VqAutocomplete

**Request:** when `action` is set, a `GET` with the `params` prop as its query. It is sent again when either changes. With [`server-search`](/components/form/vq-autocomplete#searching-on-the-server), typing sends it with `search=<text>`; match the option titles against it.

**Response:** the options are read like a page, without a total: `{ "data": [...] }` or `{ "data": { "data": [...] } }`.

## VqForm

**Request:** the `method` prop (default `POST`) with the form values as a JSON body. With `form-data`, the body is `multipart/form-data` instead.

**Success (2xx):** any body. The `success` event wraps it in an `ApiResponse`:

```json
{
  "message": "Saved",
  "data": { "id": 1 }
}
```

| `ApiResponse` method | Returns |
|----------------------|---------|
| `getMessage()` | `message` |
| `getData()` | `data` |
| `getErrors()` | `errors` |
| `getError()` | `error` |
| `getErrorCode()` | `errorCode` |

**Error body:** a `400` or `422`, or any status whose body has an `errorCode`. `errors` is keyed by field name, each a message or a list of messages. They are shown on the matching fields, and the `error` event fires.

```json
{
  "message": "The given data was invalid.",
  "errorCode": "VALIDATION_ERROR",
  "errors": {
    "email": ["This email is already registered."]
  }
}
```

Any other failure, such as a network error or a `5xx` without an `errorCode`, fires `request-error`.

### multipart/form-data values

With `form-data`, nested values use bracket keys such as `address[city]` and `tags[0]`. `0` and `false` are sent, so an unchecked [`VqCheckbox`](/components/form/vq-checkbox) reaches the server as `false`. A cleared field (`null` or `""`) is sent as an empty string, so the server has to accept `price=` for an optional number. `undefined`, `NaN` and an empty array are left out. A `Date` is sent as an ISO string, and a `File` as a file part.

::: info Changed in `@qnx/composables` 1.0.0-beta.4
Before, a cleared field was left out, so an update kept its old value on the server. The components send what the installed version of `@qnx/composables` builds.
:::

## VqDataTableItemAction

**Request:** the `method` prop (default `DELETE`) to `{action}/{itemId}`, with no body. The id is URL-encoded.

**Response:** on success, the body's `message` is shown through [`VqMessageQueue`](/components/feedback/vq-message-queue), and the table or list reloads. On failure, the error body's `error` or `message` is shown, or the locale's `requestErrorMessage` when there is no body.
