# VqTextEditor

A TinyMCE rich text editor for a form. It comes from `@qnx/vuetify/integrations`. For text without formatting, use [`VqTextarea`](/components/form/vq-textarea).

## Setup

Install the Vue wrapper of TinyMCE:

```bash
pnpm add @tinymce/tinymce-vue
```

TinyMCE itself isn't bundled. The editor loads its script from `/static/tinymce/tinymce.min.js` in your app. To load it from elsewhere, set its URL in Vuetify's defaults:

```typescript
import { createVuetify } from "vuetify";

export default createVuetify({
  defaults: {
    VqTextEditor: {
      tinymceScriptSrc: "/tinymce/tinymce.min.js",
      licenseKey: "gpl",
    },
  },
});
```

TinyMCE 7 shows a notice until it has a license key. `"gpl"` accepts its open-source license. With a commercial license, use your own key.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | `""` | Label above the editor. |
| `placeholder` | `string` | `""` | Shown while the editor is empty. |
| `height` | `number \| string` | `250` | Height in pixels, or a CSS length such as `"50vh"`. |
| `isDark` | `boolean` | the Vuetify theme's | Uses TinyMCE's dark skin. |
| `tinymceScriptSrc` | `string` | `"/static/tinymce/tinymce.min.js"` | URL of the TinyMCE script. |
| `init` | `VqTextEditorInit` | `undefined` | TinyMCE options, merged over the defaults. |

It also takes [`name`, `rules`, `validateOn`, and `modelValue`](/components/form#field-props) like every field, `disabled`, `readonly`, and the message props of Vuetify's inputs, such as `hint` and `hide-details`. Any other attribute goes to the TinyMCE component, such as `license-key`.

TinyMCE's skins style the whole page, so don't show a light and a dark editor at the same time.

## Example

The form stores the editor's HTML as a `string`. Sanitize it on your server before you show it with `v-html`: a user can send any HTML.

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
      :init="{ menubar: false, toolbar: 'undo redo | bold italic | bullist numlist | link' }"
    />
    <VqSubmitBtn>Publish</VqSubmitBtn>
  </VqForm>
</template>
```
