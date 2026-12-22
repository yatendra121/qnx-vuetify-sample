# Contributing

Contributions to these docs are welcome. For changes to the library itself, see the [vq-vuetify repository](https://github.com/yatendra121/vq-vuetify).

## Working on the docs

```bash
pnpm install
pnpm docs:dev
```

Before you open a pull request, run:

```bash
pnpm docs:check
pnpm docs:build
```

`docs:check` compiles every Vue example, and fails if one uses something the library doesn't export, or if a link is broken.

## What to write

- Document what the installed library does, not what its source or changelog says it will do.
- Describe what every field shares once, in [Form Components](/components/form#field-props). A field's page has only what is different.
- Leave what changed between versions to the library's [changelog](https://github.com/yatendra121/vq-vuetify/blob/main/CHANGELOG.md).

## License

[MIT](https://github.com/yatendra121/vq-vuetify/blob/main/LICENSE) © 2023-present [Yatendra Kushwaha](https://github.com/yatendra121)
