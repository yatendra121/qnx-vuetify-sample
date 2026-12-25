# Installation

## Requirements

| Requirement | Version |
|-------------|---------|
| Node.js | `^20.19` or `>=22.12` |
| Vue | `^3.5.2` |
| Vuetify | `^4.4` |
| vee-validate | `^4.13` |
| Pinia | `3.x` or `4.x` |

## Install the packages

The 1.0 beta is published under the `next` tag. Without the tag you get the latest stable release, 0.9.

```bash
pnpm add @qnx/vuetify@next @qnx/composables@next vuetify vee-validate axios pinia
```

Two more packages are optional:

| Package | Needed for |
|---------|------------|
| `yup` | The validation schemas in these docs. Any schema vee-validate accepts also works. |
| `@tinymce/tinymce-vue` | [`VqTextEditor`](/components/integration/vq-text-editor). |

## Set up the app

Your app needs [Vuetify](https://vuetifyjs.com/en/getting-started/installation/) set up. Add the plugin after it:

```typescript
// main.ts
import { createApp } from "vue";
import { createVuetify } from "vuetify";
import VqVuetify from "@qnx/vuetify";
import "vuetify/styles";
import App from "./App.vue";
import "./plugins/axios";

createApp(App).use(createVuetify()).use(VqVuetify).mount("#app");
```

The plugin registers every `Vq*` component, and installs Pinia if the app has none. The examples in these docs import the components anyway, so that they work [without the plugin](#bundle-size) too.

The `v-*` components in the examples need `vite-plugin-vuetify` with `autoImport: true`, or `components` passed to `createVuetify`.

## Point requests at your API

Requests go through the axios instance you give to `setAxiosInstance`:

```typescript
// plugins/axios.ts
import axios from "axios";
import { setAxiosInstance } from "@qnx/composables";

export const api = axios.create({
  baseURL: "https://api.example.com/",
  headers: { Accept: "application/json" },
});

setAxiosInstance(api);
```

`action="users"` now requests `https://api.example.com/users`. The whole app shares this instance, so add the user's token in a request interceptor.

## Handle expired sessions

The components treat a `401` like any other failed request. Redirect to your login page in an interceptor:

```typescript
import axios from "axios";
import { api } from "./plugins/axios";
import router from "./router";

api.interceptors.response.use(undefined, (error) => {
  if (axios.isAxiosError(error) && error.response?.status === 401) void router.push("/login");
  return Promise.reject(error);
});
```

## Bundle size

The plugin registers every component, so your app bundles all of them. To bundle only what you use, leave the plugin out, import components where you use them, and install Pinia yourself:

```typescript
import { createApp } from "vue";
import { createPinia } from "pinia";
import { createVuetify } from "vuetify";
import App from "./App.vue";

createApp(App).use(createVuetify()).use(createPinia()).mount("#app");
```

## Server-side rendering

Vuetify and this library have to be bundled rather than treated as externals:

```typescript
// vite.config.ts
import { defineConfig } from "vite";

export default defineConfig({
  ssr: {
    noExternal: ["vuetify", "@qnx/vuetify"],
  },
});
```
