# Cursor Agent Script — Intake `intake-jucampos` (Identidade Visual)

Use in the **Juliana Campos frontend** (`jucampos.vercel.app`) to render and submit the branding intake tailored to her workflow.

Backend template lives in `boxhub-nest-api` — **do not duplicate question definitions in the frontend**. Fetch via GraphQL.

---

## Read first

| Doc | Purpose |
|-----|---------|
| [`defined-jucampos-frontend-cursor-agent-tenant.md`](./defined-jucampos-frontend-cursor-agent-tenant.md) | Org lock `jucampos` |
| [`agent-handoffs/BACKEND_INTAKE_PUBLIC_LINK.md`](./agent-handoffs/BACKEND_INTAKE_PUBLIC_LINK.md) | Public share token flow |
| [`defined-frontend-cursor-agent-complete-with-testing.md`](./defined-frontend-cursor-agent-complete-with-testing.md) | Intake routes + mutations |
| This file | Juliana-specific intake UI |

Backend source of truth:

`src/apps/defined/intake-templates/jucampos-branding-intake.template.ts`

---

## Form type

| Field | Value |
|-------|--------|
| GraphQL enum | `JUCAMPOS_BRANDING_INTAKE` |
| Template key | `intake-jucampos` |
| Title | Identidade Visual — Essencial |

Create form (staff):

```graphql
mutation CreateJucamposIntake($input: CreateDefinedIntakeFormInput!) {
  createDefinedIntakeForm(input: $input) {
    id
    formType
    title
    status
  }
}
```

Variables:

```json
{
  "input": {
    "clientId": 123,
    "projectId": 456,
    "formType": "JUCAMPOS_BRANDING_INTAKE",
    "title": "Identidade Visual — Essencial",
    "description": "Briefing estratégico de identidade visual"
  }
}
```

Load template (staff preview or public respondent):

```graphql
query IntakeTemplate {
  definedIntakeTemplate(formType: JUCAMPOS_BRANDING_INTAKE)
}
```

Public respondent (no auth):

```graphql
query PublicIntake($token: String!) {
  definedIntakeFormForRespondent(token: $token) {
    title
    description
    template
    clientDisplayName
    projectName
    answers { questionKey answerValue answerType }
  }
}
```

---

## Field evaluation (Google Form → platform)

### Removed — already in CRM / platform

| Google Form field | Why removed |
|-------------------|-------------|
| Qual seu nome? | `DefinedClient.contactName` |
| Email (Google account) | `DefinedClient.email` — collected at project start |
| Contatos finais | Phone/email live on client record |
| Upload de arquivos (5 imgs) | Intake v1 has no file storage — use **URL fields** (Drive/Pinterest); file upload = Phase 2 |

### Kept — strategic for branding

| Section | Questions |
|---------|-----------|
| Contexto | Instagram @, decisores, como conheceu |
| Marca | Nome+tagline, significado, origem, ofertas, diferencial |
| Público | Cliente ideal, concorrentes |
| Personalidade | Traits (multi), top 3, sentimento desejado, evitar, tom de voz |
| Referências | Cores, símbolos, refs visuais, tipografia, fonte existente |
| Materiais | Links de fotos reais, notas extras |

### Simplified

| Original | Change |
|----------|--------|
| 50+ personality adjectives | **24 curated** traits, max 8 selections |
| Separate font sections | Merged into `font_preference` + optional notes/links |
| Required file uploads | **Links in LONG_TEXT** + helper text |

---

## Template shape (render dynamically)

```typescript
type IntakeTemplate = {
  templateKey: 'intake-jucampos';
  formType: 'JUCAMPOS_BRANDING_INTAKE';
  title: string;
  description: string;
  intro: string;
  groups: Array<{ key: string; label: string; order: number }>;
  questions: Array<{
    key: string;
    groupKey: string;
    order: number;
    label: string;
    helpText?: string;
    answerType: 'TEXT' | 'LONG_TEXT' | 'SELECT' | 'MULTI_SELECT';
    required: boolean;
    maxLength?: number;
    maxSelections?: number;
    options?: Array<{ value: string; label: string }>;
    showWhen?: { questionKey: string; equals: string };
  }>;
};
```

Render rules:

1. Sort groups by `order`, questions by `order` within group.
2. Map `answerType` → input component.
3. Honor `showWhen` (conditional fields).
4. Validate `required`, `maxLength`, `maxSelections` client-side before submit.
5. Submit `questionKey` + `answerType` + `answerValue` (string or string[] for multi-select).

---

## UI — multi-step wizard (recommended)

Match Google Forms pacing — 6 steps aligned to `groups`:

| Step | Group key | Title shown |
|------|-----------|-------------|
| 1 | `context` | Antes de começar |
| 2 | `brand` | Vamos falar de marca? |
| 3 | `audience` | Seu público |
| 4 | `personality` | Personalidade e estilo |
| 5 | `references` | Referências visuais |
| 6 | `assets` | Materiais finais |

Header on public page:

- Show `clientDisplayName` — **not** full CRM dump
- Show `intro` from template on step 1
- Progress indicator (1/6 … 6/6)

Staff backoffice CTA on project detail:

**"Enviar briefing Identidade Visual"** → creates `JUCAMPOS_BRANDING_INTAKE` + generates share link.

Default public route: `/forms/intake/:token` (locale prefix if applicable).

---

## Submit payload example

```json
{
  "token": "<share-token>",
  "answers": [
    {
      "questionKey": "brand_name_and_tagline",
      "questionLabel": "Nome exato da marca e tagline",
      "answerType": "TEXT",
      "answerValue": "Juliana Campos — Estrategista de Marcas"
    },
    {
      "questionKey": "brand_personality_traits",
      "questionLabel": "Se sua marca fosse uma pessoa, como ela seria?",
      "answerType": "MULTI_SELECT",
      "answerValue": ["moderna", "elegante", "confiavel"]
    },
    {
      "questionKey": "tone_of_voice",
      "answerLabel": "Tom de voz da marca ao falar com o público",
      "answerType": "SELECT",
      "answerValue": "educativo"
    }
  ]
}
```

Mutation: `submitDefinedIntakeFormByShareToken`

---

## Staff review screen

Group answers by `groupKey` using template metadata. Highlight:

- `brand_name_and_tagline`
- `top_three_traits`
- `avoid_perception`
- `visual_references`

Action: `markDefinedIntakeFormReviewed` when Juliana finishes review.

---

## Env (Juliana deployment)

```env
NEXT_PUBLIC_DEFINED_ORG_SLUG=jucampos
NEXT_PUBLIC_DEFAULT_INTAKE_FORM_TYPE=JUCAMPOS_BRANDING_INTAKE
```

When creating intake from UI, default `formType` to `JUCAMPOS_BRANDING_INTAKE` on this deployment (not `BRANDING_BRIEF` generic).

---

## Testing checklist

- [ ] `definedIntakeTemplate(JUCAMPOS_BRANDING_INTAKE)` returns 22 questions in 6 groups
- [ ] Conditional `decision_makers_names` only shows when `partners` selected
- [ ] Multi-select caps at 8 traits
- [ ] Public submit works without JWT
- [ ] Staff sees answers grouped on review page
- [ ] Client name/email **not** asked again on public form

---

## Copy-paste agent prompt

```
Implement intake-jucampos (JUCAMPOS_BRANDING_INTAKE) on jucampos.vercel.app.

Read boxhub-nest-api/docs/defined-jucampos-intake-frontend-cursor-agent.md

- Fetch template via definedIntakeTemplate(formType: JUCAMPOS_BRANDING_INTAKE)
- Render 6-step wizard from template.groups + template.questions
- Public route /forms/intake/:token — submit via submitDefinedIntakeFormByShareToken
- Staff: create form with formType JUCAMPOS_BRANDING_INTAKE + share link
- Do NOT ask name/email (CRM already has them)
- Use URL fields instead of file upload for references/photos
- Lock org to jucampos (see tenant doc)
```
