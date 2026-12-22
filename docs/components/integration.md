# Integration Components

Components that need a third-party package have their own entry point, `@qnx/vuetify/integrations`, so the rest of the library works without that package.

| Export | Description |
|--------|-------------|
| [`VqTextEditor`](/components/integration/vq-text-editor) | A TinyMCE rich text editor that binds to the form |
| `setConfig` | Deprecated. Set `tinymceScriptSrc` in [Vuetify's defaults](/components/integration/vq-text-editor#setup) instead. |

Import the component where you use it, or register it for the whole app with the entry point's plugin:

```typescript
import { createApp } from "vue";
import VqIntegrations from "@qnx/vuetify/integrations";
import App from "./App.vue";

createApp(App).use(VqIntegrations).mount("#app");
```
