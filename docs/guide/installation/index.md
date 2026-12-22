# Installation

## Requirements

| Requirement | Version |
|-------------|---------|
| Node.js | `^20.19` or `>=22.12` |
| Vue | `^3.5.2` |
| Vuetify | `^4.4`, or `^4.3` before 1.0.0-beta.2 |
| vee-validate | `^4.13` |

The app must already have Vuetify set up. See the [Vuetify installation guide](https://vuetifyjs.com/en/getting-started/installation/).

## Install the packages

The 1.0 beta is published under the `next` tag. Without the tag you get the latest stable release (0.9).

```bash
pnpm add @qnx/vuetify@next @qnx/composables@next @qnx/client@next vuetify vee-validate axios pinia
```

These are optional, depending on what you use:

| Package | Needed for |
|---------|------------|
| `yup` | The validation schemas in these docs. Any schema vee-validate accepts also works. |
| `@tinymce/tinymce-vue` 6.2 or later | [`VqTextEditor`](/components/integration/vq-text-editor) only. |

`@qnx/client` gives the typed response classes the events use, such as `ApiResponse` and `isApiErrorResponse`. `@qnx/composables` 1.0 depends on it and re-exports them, so you can import them from either, but with pnpm you can only import from `@qnx/client` when it is in your own `package.json`. See [API Responses](/guide/api-responses).

## Set up the app

```typescript
// main.ts
import { createApp } from "vue";
import { createVuetify } from "vuetify";
import VqVuetify from "@qnx/vuetify";
import "vuetify/styles";
import App from "./App.vue";
import "./plugins/axios";

createApp(App)
  .use(createVuetify())
  .use(VqVuetify) // registers every Vq* component, and Pinia if the app has none
  .mount("#app");
```

The plugin installs Pinia only when the app has none, so `app.use(createPinia())` before it is fine too. It takes `VqPluginOptions`, whose `locale` overrides the built-in strings (see [setVqLocale](/composables/set-vq-locale)):

```typescript
app.use(VqVuetify, { locale: { submit: "Save" } });
```

The plugin registers every component, so your app bundles all of them. To bundle only what you use, leave it out: import each component where you use it, install Pinia yourself, and set locale strings with [`setVqLocale`](/composables/set-vq-locale). The plugin doesn't register `VqTextEditor`, which comes from a [separate entry point](/components/integration).

::: tip Vuetify components in your templates
The `v-*` components in these examples need the usual Vuetify setup: `vite-plugin-vuetify` with `autoImport: true`, or `components` passed to `createVuetify`.
:::

## Set app-wide defaults

`createVuetify({ defaults })` sets the props of `Vq*` components as it does Vuetify's own: the components' own props, and those of the Vuetify component they render. A prop set on the component wins.

```typescript
createVuetify({
  defaults: {
    VqDataTable: { itemsPerPage: 25, density: "compact" },
    VqForm: { validateOn: "blur" },
    VqTextField: { variant: "outlined" },
  },
});
```

## Point requests at your API

Every `Vq*` request goes through the axios instance you pass to `setAxiosInstance` from `@qnx/composables`. Until you set one, axios itself is used.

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

A relative `action` such as `"users"` resolves against the instance's `baseURL`. There is one instance for the whole app, so put per-request data, such as the user's token, in a request interceptor.

## Handle expired sessions

The components treat a `401` like any other failed request. Redirect to the login page in a response interceptor:

```typescript
import axios from "axios";
import { api } from "./plugins/axios";
import router from "./router";

api.interceptors.response.use(undefined, (error) => {
  if (axios.isAxiosError(error) && error.response?.status === 401) void router.push("/login");
  return Promise.reject(error);
});
```

::: info Changed in 1.0
`AxiosPlugin.setInstance` and `setHandleUnauthenticated` from `@qnx/composables/axios` are gone. Use `setAxiosInstance` and an interceptor, as above.
:::

## Server-side rendering

When you build for SSR, Vuetify and this library have to be bundled rather than treated as externals:

```typescript
// vite.config.ts
import { defineConfig } from "vite";

export default defineConfig({
  ssr: {
    noExternal: ["vuetify", "@qnx/vuetify"],
  },
});
```
