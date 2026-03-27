# Installation

## Prerequisites

- Node.js 18.0 or higher
- npm 9.0 or higher (or yarn/pnpm)

## Install from npm

```bash
npm install -g venture-cli
```

## Install from source

```bash
# Clone the repository
git clone https://github.com/your-org/venture-cli.git
cd venture-cli

# Install dependencies
npm install

# Build the project
npm run build

# Link globally
npm link
```

## Verify Installation

```bash
venture --version
venture --help
```

## Configuration

### Global Config

Create `~/.venture/config.json`:

```json
{
  "defaultMode": "BRAINSTORM",
  "autoSave": true,
  "verbose": false,
  "colorOutput": true
}
```

### Project Config

Create `.venture/config.json` in your project root:

```json
{
  "defaultMode": "WRITING",
  "verbose": true
}
```

## Updating

```bash
# npm update
npm update -g venture-cli

# Or reinstall
npm uninstall -g venture-cli
npm install -g venture-cli
```

## Uninstalling

```bash
npm uninstall -g venture-cli

# Remove config (optional)
rm -rf ~/.venture
```
