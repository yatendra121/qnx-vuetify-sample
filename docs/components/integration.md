# Integration Components

Components that depend on a third-party package have their own entry point, so the main bundle doesn't need that package.

```typescript
import { VqTextEditor } from "@qnx/vuetify/integrations";
```

| Export | Description |
|--------|-------------|
| [`VqTextEditor`](/components/integration/vq-text-editor) | TinyMCE rich text editor bound to the form |
| `setConfig` | Deprecated: set `tinymceScriptSrc` in Vuetify's defaults, as in [Setup](/components/integration/vq-text-editor#setup). |

The entry point's default export is a plugin that registers `VqTextEditor` globally:

```typescript
import { createApp } from "vue";
import VqIntegrations from "@qnx/vuetify/integrations";
import App from "./App.vue";

createApp(App).use(VqIntegrations).mount("#app");
```
