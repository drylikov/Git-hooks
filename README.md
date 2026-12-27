# Git-hooks

[![npm version](https://img.shields.io/npm/v/@drylikov/git-hooks.svg)](https://www.npmjs.com/package/@drylikov/git-hooks)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](package.json)


![](screenshot.png)


> Zero-dependency Git hook manager for Node.js supporting npm, Yarn, and pnpm.


## Usage

Install as a dev dependency:

```bash
npm install --save-dev @drylikov/git-hooks
# or
yarn add --dev @drylikov/git-hooks
# or
pnpm add --save-dev @drylikov/git-hooks
```

Define a hook in `package.json` using `"scripts"`:

```json
{
  "scripts": {
    "git-pre-commit": "eslint ."
  }
}
```

Or run one or more scripts sequentially via a top-level `"git"` property:

```json
{
  "git": {
    "pre-commit": ["lint", "test"]
  }
}
```

> Note: `"scripts"` hooks (`git-<hook>`) take precedence over matching entries in `"git"`.

## Why Git-hooks?

- **Zero dependencies** — tiny footprint with two helper scripts and symlinks
- **Package manager agnostic** — works with npm, Yarn, pnpm, and any npm-compatible manager*
- **Safe uninstall** — checks symlink targets so user-defined hooks are never overwritten or deleted

> *Requires standard npm-compatible `npm_node_execpath` and `npm_execpath` environment variables during installation.

## Development

```bash
npm run check   # Syntax check all JavaScript files
```


## License

[MIT](./LICENSE) © [Denis Rylikov](https://github.com/drylikov)
