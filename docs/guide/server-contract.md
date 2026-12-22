# Server Contract

What the components send to your API, and the JSON they expect back. [`@qnx/response`](https://www.npmjs.com/package/@qnx/response) builds these responses for Node.js servers, but any server can send them.

## VqDataTable

**Request:** `GET {action}` with the filter values, `params`, and `search`, then the page and the sorting:

```
GET users?status=active&search=abc&page=1&itemsPerPage=10&sortBy[0][name]=asc
```

The brackets are percent-encoded. There is one `sortBy[n][column]` for each sorted column, and none until a column is sorted. Empty values (`""`, `null`, `undefined`) are left out.

**Response:** the rows of the page, and the total number of rows:

```json
{
  "data": [{ "id": 1, "name": "Asha" }],
  "total": 37
}
```

The same object inside another `data` works too: `{ "data": { "data": [...], "total": 37 } }`.

## VqList

**Request:** the same query as a table, without `sortBy`:

```
GET posts?search=abc&page=1&itemsPerPage=10
```

**Response:** the same as for a table. Without a `total`, a page with fewer items than `itemsPerPage` is taken as the last one.

If your endpoint reads the page size under another name, send that too: `:params="{ page_size: 10 }"`.

## VqAutocomplete

**Request:** `GET {action}` with `params` as the query. With [`server-search`](/components/form/vq-autocomplete#searching-on-the-server), the typed text is sent as `search`.

**Response:** the options, `{ "data": [...] }`.

## VqForm

**Request:** `POST {action}`, or the `method` you set, with the values as a JSON body.

**Success:** any `2xx` response. The form's `success` event gives you the body:

```json
{ "message": "Saved", "data": { "id": 1 } }
```

**Rejected values:** a `400` or `422`, or any status whose body has an `errorCode`. `errors` has a message, or a list of messages, for each field name. The form shows them on the fields.

```json
{
  "message": "The given data was invalid.",
  "errorCode": "validation_failed",
  "errors": {
    "email": ["This email is already registered."]
  }
}
```

See [API Responses](/guide/api-responses) for reading these bodies in your app.

### multipart/form-data values

With `form-data` on the form, the values are sent as `multipart/form-data`:

| Value | Sent as |
|-------|---------|
| Objects and arrays | Bracket keys, such as `address[city]` and `tags[0]` |
| `0` and `false` | `0` and `false` |
| `null` and `""`, such as a cleared field | An empty string |
| `undefined`, `NaN`, and empty arrays | Left out |
| `Date` | An ISO string |
| `File` | A file part |

## VqDataTableItemAction

**Request:** `DELETE {action}/{itemId}`, or the `method` you set, without a body.

**Response:** the body's `message` is shown in a snackbar. If the request fails, the body's `error` or `message` is shown instead.
