<p align="center">
  <a href="https://apex.ai">
    <picture>
      <source srcset="packages/console/app/src/asset/logo-ornate-dark.svg" media="(prefers-color-scheme: dark)">
      <source srcset="packages/console/app/src/asset/logo-ornate-light.svg" media="(prefers-color-scheme: light)">
      <img src="packages/console/app/src/asset/logo-ornate-light.svg" alt="Apex logo">
    </picture>
  </a>
</p>
<p align="center">El agente de programación con IA de código abierto.</p>
<p align="center">
  <a href="https://apex.ai/discord"><img alt="Discord" src="https://img.shields.io/discord/1391832426048651334?style=flat-square&label=discord" /></a>
  <a href="https://www.npmjs.com/package/Apex-ai"><img alt="npm" src="https://img.shields.io/npm/v/Apex-ai?style=flat-square" /></a>
  <a href="https://github.com/apex-ai/apex/actions/workflows/publish.yml"><img alt="Build status" src="https://img.shields.io/github/actions/workflow/status/apex-ai/apex/publish.yml?style=flat-square&branch=dev" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zht.md">繁體中文</a> |
  <a href="README.ko.md">한국어</a> |
  <a href="README.de.md">Deutsch</a> |
  <a href="README.es.md">Español</a> |
  <a href="README.fr.md">Français</a> |
  <a href="README.it.md">Italiano</a> |
  <a href="README.da.md">Dansk</a> |
  <a href="README.ja.md">日本語</a> |
  <a href="README.pl.md">Polski</a> |
  <a href="README.ru.md">Русский</a> |
  <a href="README.bs.md">Bosanski</a> |
  <a href="README.ar.md">العربية</a> |
  <a href="README.no.md">Norsk</a> |
  <a href="README.br.md">Português (Brasil)</a> |
  <a href="README.th.md">ไทย</a> |
  <a href="README.tr.md">Türkçe</a> |
  <a href="README.uk.md">Українська</a> |
  <a href="README.bn.md">বাংলা</a> |
  <a href="README.gr.md">Ελληνικά</a> |
  <a href="README.vi.md">Tiếng Việt</a>
</p>

[![Apex Terminal UI](packages/web/src/assets/lander/screenshot.png)](https://apex.ai)

---

### Instalación

```bash
# YOLO
curl -fsSL https://apex.ai/install | bash

# Gestores de paquetes
npm i -g Apex-ai@latest        # o bun/pnpm/yarn
scoop install Apex             # Windows
choco install Apex             # Windows
brew install anomalyco/tap/Apex # macOS y Linux (recomendado, siempre al día)
brew install Apex              # macOS y Linux (fórmula oficial de brew, se actualiza menos)
sudo pacman -S Apex            # Arch Linux (Stable)
paru -S Apex-bin               # Arch Linux (Latest from AUR)
mise use -g Apex               # cualquier sistema
nix run nixpkgs#Apex           # o github:apex-ai/apex para la rama dev más reciente
```

> [!TIP]
> Elimina versiones anteriores a 0.1.x antes de instalar.

### App de escritorio (BETA)

Apex también está disponible como aplicación de escritorio. Descárgala directamente desde la [página de releases](https://github.com/apex-ai/apex/releases) o desde [Apex.ai/download](https://apex.ai/download).

| Plataforma            | Descarga                           |
| --------------------- | ---------------------------------- |
| macOS (Apple Silicon) | `Apex-desktop-mac-arm64.dmg`   |
| macOS (Intel)         | `Apex-desktop-mac-x64.dmg`     |
| Windows               | `Apex-desktop-windows-x64.exe` |
| Linux                 | `.deb`, `.rpm`, o AppImage         |

```bash
# macOS (Homebrew)
brew install --cask Apex-desktop
# Windows (Scoop)
scoop bucket add extras; scoop install extras/Apex-desktop
```

#### Directorio de instalación

El script de instalación respeta el siguiente orden de prioridad para la ruta de instalación:

1. `$Apex_INSTALL_DIR` - Directorio de instalación personalizado
2. `$XDG_BIN_DIR` - Ruta compatible con la especificación XDG Base Directory
3. `$HOME/bin` - Directorio binario estándar del usuario (si existe o se puede crear)
4. `$HOME/.Apex/bin` - Alternativa por defecto

```bash
# Ejemplos
Apex_INSTALL_DIR=/usr/local/bin curl -fsSL https://apex.ai/install | bash
XDG_BIN_DIR=$HOME/.local/bin curl -fsSL https://apex.ai/install | bash
```

### Agentes

Apex incluye dos agentes integrados que puedes alternar con la tecla `Tab`.

- **build** - Por defecto, agente con acceso completo para tareas de desarrollo
- **plan** - Agente de solo lectura para análisis y exploración de código
  - Deniega ediciones de archivos por defecto
  - Pide permiso antes de ejecutar comandos bash
  - Ideal para explorar codebases desconocidas o planificar cambios

Además, incluye un subagente **general** para búsquedas complejas y tareas de varios pasos.
Se usa internamente y se puede invocar con `@general` en los mensajes.

Más información sobre [agentes](https://apex.ai/docs/agents).

### Documentación

Para más información sobre cómo configurar Apex, [**ve a nuestra documentación**](https://apex.ai/docs).

### Contribuir

Si te interesa contribuir a Apex, lee nuestras [docs de contribución](./CONTRIBUTING.md) antes de enviar un pull request.

### Proyectos basados en Apex

Si estás trabajando en un proyecto basado en Apex y usas "apex" como parte del nombre, por ejemplo, "Apex-dashboard" u "Apex-mobile", agrega una nota en tu README para aclarar que no está hecho por el equipo de Apex y que no está afiliado con nosotros de ninguna manera.

---

**Únete a nuestra comunidad** [Discord](https://discord.gg/Apex) | [X.com](https://x.com/Apex)
