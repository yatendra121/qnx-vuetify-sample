# VqTextEditor

A TinyMCE rich text editor bound to the parent form by `name`. It's exported from `@qnx/vuetify/integrations`.

## Setup

TinyMCE isn't bundled. The component loads its script at runtime from `baseUrl` joined to `filesPath` with one slash, so a trailing slash on `baseUrl` is optional.

```bash
pnpm add @tinymce/tinymce-vue
```

By default the script loads from `/static/tinymce/tinymce.min.js` on your app's own origin, so self-hosting needs no setup. To load it from elsewhere, set the base URL once:

```typescript
import { setConfig } from "@qnx/vuetify/integrations";

setConfig({ baseUrl: "/tinymce" });
```

A CDN lays the files out differently, so set `files-path` too, as in the example below.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | The field's key in the form values. |
| `label` | `string` | `""` | Label shown above the editor, as a Vuetify `VLabel`. |
| `placeholder` | `string` | `""` | Shown while the editor is empty. |
| `height` | `number` | `250` | Editor height in pixels. |
| `isDark` | `boolean` | the Vuetify theme's | Uses TinyMCE's dark skin and content style. By default it follows the current Vuetify theme. |
| `baseUrl` | `string` | the `setConfig` value | Where TinyMCE is hosted. |
| `filesPath` | `string` | `"static/tinymce/tinymce.min.js"` | Path of the script, relative to `baseUrl`. |
| `init` | `VqTextEditorInit` | `undefined` | Extra TinyMCE options, merged over the defaults, such as `{ menubar: false }`. |
| `rules` | `VqFieldRule[]` | `undefined` | Vuetify-style rules. Ignored when the form has a `validation-schema`. |
| `validateOn` | `VqValidateOn` | the form's | When this field validates. |

Other attributes go to the editor. It follows the form's `disabled` and `readonly`, and shows its validation error below.

## Events and slots

`update:modelValue` fires when the value changes, so `v-model` works as on the other fields.

## Value

The editor's HTML as a string.

## Example

```vue
<script setup>
import { VqForm, VqSubmitBtn } from "@qnx/vuetify";
import { VqTextEditor } from "@qnx/vuetify/integrations";
import { object, string } from "yup";

const schema = object({
  content: string().required("Content is required"),
});
</script>

<template>
  <VqForm action="posts" :validation-schema="schema">
    <VqTextEditor
      name="content"
      label="Content"
      placeholder="Write your post"
      :height="400"
      base-url="https://cdnjs.cloudflare.com/ajax/libs/tinymce/7.9.1"
      files-path="tinymce.min.js"
      :init="{ license_key: 'gpl' }"
    />
    <VqSubmitBtn>Publish</VqSubmitBtn>
  </VqForm>
</template>
```

## License key

A self-hosted or CDN copy of TinyMCE 7 without a license key shows an evaluation notice. Pass `license_key: 'gpl'` in `init` for the open-source licence, or your commercial key.

The default plugin list has only free TinyMCE 7 plugins. Override it with `init.plugins`.
