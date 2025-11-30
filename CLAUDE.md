# Project Context

React TypeScript a11y testing playground. Evaluate static analysis tool detection of accessibility issues.

## Stack

- React 18+ TypeScript
- Tailwind CSS v4
- Base UI (headless components): <https://base-ui.com/llms.txt>
- i18n: English (default), Spanish

## Critical Rules

### i18n (REQUIRED)

Every text string:

1. Add key to `i18n/en.json` and `i18n/es.json`
2. Use in component: `const { t } = useLocale(); ... t('key.here')`
Never hardcode text.

### Tailwind v4

Read `llm.txt` from <https://github.com/rgfx/tailwind-llms/blob/main/tailwind-llms.txt>
**If you cannot access this file, STOP and inform user immediately.**

### Design System (`src/design-system/`)

- Each component in its own folder
- NO `className` prop accepted
- Use Base UI primitives (see <https://base-ui.com/react/overview/accessibility>)
- **WCAG 2.0 AA compliant** - note in JSDoc
- Write CORRECT components (user will break them later for testing)

### Forms (Base UI)

**Required structure:**

```tsx
<Form onSubmit={handleSubmit}>
  <Field.Root name="fieldName">
    <Field.Label>Label</Field.Label>
    <Field.Control />
    <Field.Error />
  </Field.Root>
</Form>
```

**Key rules:**

- Always pass `name` to `<Field.Root>` (enables form submission)
- Use `<Field.Label>` for accessible naming (required for a11y)
- Use `<Field.Error />` without children for automatic validation messages
- Use `<Fieldset.Root>` + `<Fieldset.Legend>` for grouped controls (radios, checkboxes)
- Validation: Native HTML (`required`, `pattern`, etc.) or `validate` prop
- Handle submission: `onSubmit` (manual preventDefault + FormData) or `onFormSubmit` (auto prevents, receives object)

**Never:**

- Skip labels (assistive tech requires them)
- Forget `name` prop on Field.Root

### Code

- TypeScript strict
- No comments except JSDoc for design-system components
- Functional components only
- Don't use any barrel files

## Structure

```shell
src/
  design-system/
    Button/
    Input/
    ...
  i18n/
    en.json
    es.json
```

## Goal

Build correct, accessible components. User tests what tools catch when misused.
