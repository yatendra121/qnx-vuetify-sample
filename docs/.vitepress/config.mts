import { readFileSync } from "node:fs";
import { defineConfig, postcssIsolateStyles } from "vitepress";

// The docs describe the installed build, so the nav shows exactly that version.
const { version } = JSON.parse(
  readFileSync(new URL("../../node_modules/@qnx/vuetify/package.json", import.meta.url), "utf-8"),
);

const vuetifyApi = (text: string, slug: string) => ({
  text,
  link: `https://vuetifyjs.com/en/api/${slug}/`,
});

export default defineConfig({
  vite: {
    css: {
      postcss: {
        plugins: [
          // VitePress's styles are not in a cascade layer, so they win over Vuetify's. Keep them
          // out of the live demos (.vp-raw), and out of the menus and dialogs those open.
          postcssIsolateStyles({
            includeFiles: [/base\.css/, /vp-doc\.css/],
            prefix: ":not(:where(.vp-raw, .vp-raw *, .v-overlay-container *))",
          }),
        ],
      },
    },
    ssr: {
      noExternal: ["vuetify", "@qnx/vuetify"],
    },
  },
  title: "@qnx/vuetify",
  description:
    "Vuetify 4 form inputs, server-driven tables, and lists with built-in validation and API submission",
  themeConfig: {
    search: { provider: "local" },
    socialLinks: [{ icon: "github", link: "https://github.com/yatendra121/qnx-vuetify-sample" }],
    editLink: {
      pattern: "https://github.com/yatendra121/qnx-vuetify-sample/edit/main/docs/:path",
      text: "Edit this page on GitHub",
    },
    nav: [
      { text: "Guide", link: "/guide/" },
      { text: "Components", link: "/components/" },
      { text: "Composables", link: "/composables/" },
      { text: "Playground", link: "https://qnx-vuetify-sample.vercel.app/" },
      {
        text: `v${version}`,
        items: [
          { text: "Library repository", link: "https://github.com/yatendra121/vq-vuetify" },
          { text: "Changelog", link: "https://github.com/yatendra121/vq-vuetify/blob/main/CHANGELOG.md" },
          { text: "Vuetify 4", link: "https://vuetifyjs.com" },
        ],
      },
    ],
    sidebar: [
      {
        text: "Guide",
        items: [
          { text: "Introduction", link: "/guide/" },
          { text: "Installation", link: "/guide/installation/" },
          { text: "Usage", link: "/guide/usage/" },
          { text: "Theming", link: "/guide/theming" },
          { text: "TypeScript", link: "/guide/typescript" },
          { text: "Server Contract", link: "/guide/server-contract" },
          { text: "API Responses", link: "/guide/api-responses" },
        ],
      },
      {
        text: "Form Components",
        collapsed: false,
        items: [
          { text: "Overview", link: "/components/form" },
          { text: "VqForm", link: "/components/form/vq-form" },
          { text: "VqSubmitBtn", link: "/components/form/vq-submit-btn" },
          { text: "VqTextField", link: "/components/form/vq-text-field" },
          { text: "VqTextarea", link: "/components/form/vq-textarea" },
          { text: "VqNumberInput", link: "/components/form/vq-number-input" },
          { text: "VqSelect", link: "/components/form/vq-select" },
          { text: "VqCombobox", link: "/components/form/vq-combobox" },
          { text: "VqAutocomplete", link: "/components/form/vq-autocomplete" },
          { text: "VqCheckbox", link: "/components/form/vq-checkbox" },
          { text: "VqSwitch", link: "/components/form/vq-switch" },
          { text: "VqRadioGroup", link: "/components/form/vq-radio-group" },
          { text: "VqSlider", link: "/components/form/vq-slider" },
          { text: "VqRangeSlider", link: "/components/form/vq-range-slider" },
          { text: "VqDatePicker", link: "/components/form/vq-date-picker" },
          { text: "VqTimePicker", link: "/components/form/vq-time-picker" },
          { text: "VqColorPicker", link: "/components/form/vq-color-picker" },
          { text: "VqOtpInput", link: "/components/form/vq-otp-input" },
          { text: "VqFileInput", link: "/components/form/vq-file-input" },
          { text: "VqFileUpload", link: "/components/form/vq-file-upload" },
        ],
      },
      {
        text: "Data Components",
        collapsed: false,
        items: [
          { text: "Overview", link: "/components/data" },
          { text: "VqDataTable", link: "/components/data/vq-data-table" },
          { text: "VqDataTableItemAction", link: "/components/data/vq-data-table-item-action" },
          { text: "VqSerialNo", link: "/components/data/vq-serial-no" },
          { text: "VqList", link: "/components/data/vq-list" },
          { text: "VqListLoadMoreBtn", link: "/components/data/vq-list-load-more-btn" },
          { text: "VqTableFilter", link: "/components/data/vq-table-filter" },
        ],
      },
      {
        text: "Feedback",
        collapsed: false,
        items: [{ text: "VqMessageQueue", link: "/components/feedback/vq-message-queue" }],
      },
      {
        text: "Integration Components",
        collapsed: false,
        items: [
          { text: "Overview", link: "/components/integration" },
          { text: "VqTextEditor", link: "/components/integration/vq-text-editor" },
        ],
      },
      {
        text: "Composables & Utilities",
        collapsed: false,
        items: [
          { text: "Overview", link: "/composables/" },
          { text: "useVqForm", link: "/composables/use-vq-form" },
          { text: "useVqDataTable", link: "/composables/use-vq-data-table" },
          { text: "useVqList", link: "/composables/use-vq-list" },
          { text: "useVqListControls", link: "/composables/use-vq-list-controls" },
          { text: "collectVqHeaders", link: "/composables/collect-vq-headers" },
          { text: "setVqLocale", link: "/composables/set-vq-locale" },
        ],
      },
      {
        text: "Vuetify 4 API",
        collapsed: true,
        items: [
          vuetifyApi("VForm", "v-form"),
          vuetifyApi("VBtn", "v-btn"),
          vuetifyApi("VTextField", "v-text-field"),
          vuetifyApi("VTextarea", "v-textarea"),
          vuetifyApi("VNumberInput", "v-number-input"),
          vuetifyApi("VSelect", "v-select"),
          vuetifyApi("VCombobox", "v-combobox"),
          vuetifyApi("VAutocomplete", "v-autocomplete"),
          vuetifyApi("VCheckbox", "v-checkbox"),
          vuetifyApi("VSwitch", "v-switch"),
          vuetifyApi("VRadioGroup", "v-radio-group"),
          vuetifyApi("VSlider", "v-slider"),
          vuetifyApi("VRangeSlider", "v-range-slider"),
          vuetifyApi("VDateInput", "v-date-input"),
          vuetifyApi("VTimeInput", "v-time-input"),
          vuetifyApi("VColorInput", "v-color-input"),
          vuetifyApi("VOtpInput", "v-otp-input"),
          vuetifyApi("VFileInput", "v-file-input"),
          vuetifyApi("VFileUpload", "v-file-upload"),
          vuetifyApi("VDataTableServer", "v-data-table-server"),
          vuetifyApi("VList", "v-list"),
          vuetifyApi("VInfiniteScroll", "v-infinite-scroll"),
          vuetifyApi("VSnackbarQueue", "v-snackbar-queue"),
        ],
      },
    ],
  },
});
