# collectVqHeaders

Adds a `#` column to the start of a table's headers. [`serial-no`](/components/data/vq-serial-no#example) on `VqDataTable` does the same without it.

## Signature

```ts
import type { DataTableHeader } from "vuetify";

declare function collectVqHeaders<T extends DataTableHeader[]>(headers: T): DataTableHeader[];
```

## Example

```ts
import { collectVqHeaders } from "@qnx/vuetify";

const headers = collectVqHeaders([{ title: "Name", key: "name" }]);
// [{ title: "#", sortable: false }, { title: "Name", key: "name" }]
```

The added column has no `key`, so fill it with a [`VqSerialNo`](/components/data/vq-serial-no) in the table's `item` slot.
