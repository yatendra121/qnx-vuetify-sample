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

## Model

`v-model` is optional. It holds the editor's HTML `string`, the same value the form has at `name`, and follows it both ways: a change in the field updates your ref, and setting the ref (or `initial-values`, or a form reset) updates the field.

```vue
<script setup>
import { ref } from "vue";
import { VqForm } from "@qnx/vuetify";
import { VqTextEditor } from "@qnx/vuetify/integrations";

const content = ref("");
</script>

<template>
  <VqForm action="profile">
    <VqTextEditor v-model="content" name="content" label="Content" />
  </VqForm>
  <p>Current value: {{ content }}</p>
</template>
```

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
      license-key="gpl"
    />
    <VqSubmitBtn>Publish</VqSubmitBtn>
  </VqForm>
</template>
```

## License key

A self-hosted or CDN copy of TinyMCE 7 without a license key shows an evaluation notice. Pass `license-key="gpl"` to accept its open-source licence, or your commercial key. For every editor, set it in Vuetify's defaults: `VqTextEditor: { licenseKey: "gpl" }`. `license_key` in `init`, which the notice suggests, has no effect: TinyMCE's Vue component replaces it with this prop.

The default plugin list has only free TinyMCE 7 plugins. Override it with `init.plugins`.
