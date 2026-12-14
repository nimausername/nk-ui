# Changelog

## 0.2.0

- Publish Chart as `@nk/chart` (one area series — quiet grid, a line that draws in, a fill that fades out; the plot stays left to right)
- Docs production pass: Quiet Docs chrome, `DocsArticleHeader` / `docsType`, `DocsComposition` across compound pages, Shiki code highlighting, Copy Page composition sync, docs page recipe rule

## 0.1.0

- Publish Carousel as `@nk/carousel` (Embla slides — previous and next follow writing direction; one slide, a row, a stack, a loop, a pair, a slide count, or dots)
- Publish Resizable as `@nk/resizable` (drag panels — horizontal, vertical, nested; first panel stays at the start in RTL)
- Publish Input Group as `@nk/input-group` (prefix, suffix, icon, button, and textarea inside one field; logical padding for RTL)
- Publish Button Group as `@nk/button-group` (joined buttons and fields — rows, stacks, labels, separators; logical corners for RTL)
- Publish Kbd as `@nk/kbd` (keycaps and chords — buttons, tooltips, command shortcuts)
- Publish Spinner as `@nk/spinner` (loader glyphs, sizes, colors, buttons, badges, input, empty, overlays)
- Publish Empty as `@nk/empty` (composable empty state — media, title, description, actions; unDraw illustrations + free Lottie demo)
- Publish Command as `@nk/command` (cmdk — Dialog palette, inline, Popover picker, groups, shortcuts, keywords, disabled, scrollable, loading, empty, controlled; RTL-safe shortcut alignment)
- Publish Navigation Menu as `@nk/navigation-menu` (Base UI — mega panels, featured / image / CTA layouts, nested inline + portal, delays, align, arrow, controlled value)
- Publish Menubar as `@nk/menubar` (Base UI Menubar + Dropdown Menu — shadcn-aligned shell, workspace / registry-studio demos, checkboxes, radios, nested flyouts)
- Publish Hover Card as `@nk/hover-card` (Base UI Preview Card — links, media, profiles, placement, timestamps, release notes, multi-trigger, in Dialog)
- Publish Context Menu as `@nk/context-menu` (Base UI — right click / long press, items, checkboxes, radios, submenus)
- Publish Dropdown Menu as `@nk/dropdown-menu` (Base UI Menu — items, groups, checkboxes, radios, shortcuts, submenus)
- Publish Alert Dialog as `@nk/alert-dialog` (Base UI — confirm / destructive / nested in Dialog)
- Publish Sheet as `@nk/sheet` (Base UI Dialog edge panels — sides, size, header, body, footer, close)
- Publish Toast as `@nk/toast` (Base UI — mount Toaster once, `toast.add` anywhere; types, actions, promise, stacking)
- Publish Tooltip as `@nk/tooltip` (Base UI — hover/focus hints; provider, sides, invert/outline, optional arrow)
- Publish Popover as `@nk/popover` (Base UI — anchored non-modal surface; trigger, content, header, footer, close, arrow)
- Publish Copy Field as `@nk/copy-field` (Composites — Input + copy affordance; toast, silent, editable, onCopied)
- Publish GlyphFlux as `@nk/glyph-flux` (WebGL gradient field as animated ASCII glyphs — shapes, grain, pointer scramble)
- Publish Animated Counter as `@nk/animated-counter` (digit-wheel display with mask fades; docs page)
- Publish Date Picker as `@nk/date-picker` (Popover + Calendar — single / range / input / time / presets / natural language)
- Publish Calendar as `@nk/calendar` (react-day-picker — single / multiple / range)
- Publish Combobox as `@nk/combobox` (filterable select — clear, groups, multi chips)
- Publish Table as `@nk/table` (header / body / footer / caption — selected rows)
- Publish Pagination as `@nk/pagination` (composable prev / next, links, ellipsis)
- Publish Aspect Ratio as `@nk/aspect-ratio` (native CSS ratio frames for media)
- Publish Collapsible as `@nk/collapsible` (Trigger / Panel — Base UI, animated height)
- Publish Card as `@nk/card` (Header / Title / Description / Action / Content / Footer)
- Enhance core-gap docs/API: Accordion, Alert, Avatar, Badge, Progress, Separator, Skeleton, Slider, Tabs, Toggle, Toggle Group (full previews + compositions)
- Publish core gaps: Accordion, Alert, Avatar, Badge, Progress, Separator, Skeleton, Slider, Tabs, Toggle, Toggle Group (`@nk/*`)
- Publish Shader Background as `@nk/shader-background` (small nk atmosphere set — mist/haze/current/signal/… — with scrim and pause; Paper engines; inspired by beUI, not a port of its catalog)
- Scaffold Next.js docs site with light/dark themes
- Publish Scroll Area as `@nk/scroll-area` (Base UI custom scrollbars; compose with Scroll Fade on the viewport)
- Publish Scroll Fade as `@nk/scroll-fade` (CSS utilities + optional `useScrollFadeDirection` smart hook)
- Add `utils`, `button`, `breadcrumb`, `dialog`, `field`, `input`, and `progress-button` (Base UI / composable primitives)
- Publish Dialog as `@nk/dialog` (Trigger / Content / Header / Footer / Close; RTL-safe close)
- Publish Field as `@nk/field` and Input as `@nk/input` (labeled forms with automatic associations)
- Field + Input validation chrome: `FieldSuccess`, success tokens, `data-valid` / `data-invalid` border rings
- Publish Form as `@nk/form` with docs page (required for Field `validationMode="onSubmit"`)
- Input OTP slots: `data-invalid` / `data-valid` border rings; Field failed/approved docs preview
- Input / Number Field / Phone Input / Password Input: Form failed/approved validation demos + invalid/valid rings
- Publish Checkbox, Switch, Radio Group, Select, and Textarea (`@nk/*`) with Field-aware docs previews
- Switch thumb morph animation on state change (RTL + reduced-motion aware)
- Publish Brand Icons (`@nk/brand-icons`); Select installs it for branded options
- Publish Password Input as `@nk/password-input` (Composites; show / hide toggle on Input + Button)
- Publish Number Field as `@nk/number-field` (steppers, min/max/step, optional scrub area)
- Publish Phone Input as `@nk/phone-input` (phonefield + Base UI; country picker, E.164)
- Publish Input OTP as `@nk/input-otp` (Base UI OTP Field; slots, mask, grouped layouts)
- Expand Button: soft/link variants, icon sizes, loading state
- Publish ProgressButton as `@nk/progress-button` (stable label width)
- Docs Composites catalog for composed pieces (sidebar + `/docs/composites`)
- Publish Rail Sidebar as `@nk/rail-sidebar` (Composites; concept adapted from Rare UI HookSidebar); docs site uses an internal fork
- Remove `components/extras`
- Add shadcn-compatible `@nk` registry definitions
- Docs IA: Docs + Components + Composites, scoped Persian RTL previews
- Docs View Code / Copy panel under live previews
- Establish folder boundaries: `ui` / `docs` / `site` / `shared` + ARCHITECTURE.md
