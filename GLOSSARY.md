# Domain Glossary — C T Williams Technologies Inc. (`ctwtech.com`)

### Locale
A supported UI language code (`en`, `fr`, `es`, `pt`, `zh`), where `en` (English) is the default primary language and fallback source of truth.
_Avoid:_ untyped `lang` strings, country flags as language identifiers.

### Brand Palette Token
A semantic CSS custom property derived from the official `ctwtech.com` visual identity (clean white navigation `#FFFFFF`, deep navy hero `#030D22`, royal cobalt `#0A2B6E`, electric blue `#1D4ED8`, and tech cyan `#18D2D9`).
_Avoid:_ hardcoded inline hex values scattered across components.

### Navigation Item
A top-level header route matching CTWT's information architecture (`Home`, `Our Solutions`, `Promotions`, `Our Catalogue`, `Company`, `Contact Us`, `Speak Up`), with optional nested solution or company sub-links.
_Avoid:_ generic menu item without stable route key.

### Tracer Slice
An end-to-end vertical section (UI + i18n dictionary across 5 locales + GSAP motion + public-seam unit tests) committed locally and pushed to GitHub.
_Avoid:_ horizontal layers without tests or without multi-language coverage.
