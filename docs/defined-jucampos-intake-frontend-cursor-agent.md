# Cursor Agent Script — Intake Juliana Campos (`intake-jucampos`)

**Full implementation brief** for the **Juliana Campos frontend** (`jucampos.vercel.app`):

1. **Staff backoffice** — create intake, generate public link, copy/send (same flow as Defined)
2. **Public respondent experience** — multi-step wizard, elegant, interactive, low-friction for the end client

Backend template is the **single source of truth** — do not hardcode questions in the frontend.

---

## Read first

| Doc (`boxhub-nest-api/docs/`) | Purpose |
|-------------------------------|---------|
| [`defined-jucampos-frontend-cursor-agent-tenant.md`](./defined-jucampos-frontend-cursor-agent-tenant.md) | Lock org to `jucampos` |
| [`agent-handoffs/BACKEND_INTAKE_PUBLIC_LINK.md`](./agent-handoffs/BACKEND_INTAKE_PUBLIC_LINK.md) | Share token contract |
| [`defined-frontend-cursor-agent-complete-with-testing.md`](./defined-frontend-cursor-agent-complete-with-testing.md) | Intake ops map + QA |
| This file | UX + staff + public implementation |

Backend template:

`src/apps/defined/intake-templates/jucampos-branding-intake.template.ts`

---

## Product goals

| Actor | Goal |
|-------|------|
| **Juliana (staff)** | From project detail → one click → copy link → send to client via WhatsApp/email |
| **End client** | Feels guided, not interrogated — ~12–15 min, save progress, beautiful on mobile |
| **Platform** | Same GraphQL flow as Defined; only form type + visual skin differ |

Form type: `JUCAMPOS_BRANDING_INTAKE` · Template key: `intake-jucampos`

---

## Hard constraints

1. **Do not duplicate** question copy in frontend — render from `template.questions`.
2. **Public route** `/forms/intake/:token` — **outside** authenticated `/defined/*` layout.
3. **No login** for respondent. **No** name/email fields (CRM already has them).
4. **Org header** `X-Defined-Organization-Id` on all staff GraphQL (see tenant doc).
5. Reuse existing GraphQL client, toast, form primitives — **extend**, do not rewrite the app.
6. Match Juliana's site aesthetic: refined, warm, editorial — not generic SaaS forms.

---

## Environment

```env
NEXT_PUBLIC_API_URL=https://www.discart.me
NEXT_PUBLIC_GRAPHQL_URL=https://www.discart.me/graphql
NEXT_PUBLIC_SITE_URL=https://jucampos.vercel.app
NEXT_PUBLIC_DEFINED_ORG_SLUG=jucampos
NEXT_PUBLIC_DEFAULT_INTAKE_FORM_TYPE=JUCAMPOS_BRANDING_INTAKE
```

Build public URL:

```typescript
export function buildIntakePublicUrl(relativePath: string) {
  const base = process.env.NEXT_PUBLIC_SITE_URL!.replace(/\/$/, '');
  return `${base}${relativePath.startsWith('/') ? relativePath : `/${relativePath}`}`;
}
// generateDefinedIntakeShareLink returns relativePath: "/forms/intake/{token}"
```

---

# Part A — Staff flow (mirror Defined)

Same UX pattern as Defined backoffice — Juliana should feel zero learning curve.

## A.1 GraphQL operations

```graphql
mutation CreateJucamposIntake($input: CreateDefinedIntakeFormInput!) {
  createDefinedIntakeForm(input: $input) {
    id
    formType
    title
    status
    clientId
    projectId
  }
}

mutation GenerateShareLink($intakeFormId: Int!) {
  generateDefinedIntakeShareLink(intakeFormId: $intakeFormId) {
    intakeFormId
    shareToken
    relativePath
    shareTokenExpiresAt
  }
}

query IntakeFormDetail($id: Int!) {
  definedIntakeForm(id: $id) {
    id
    title
    status
    formType
    submittedAt
    shareToken
    answers { questionKey questionLabel answerType answerValue }
  }
}

mutation MarkReviewed($input: MarkDefinedIntakeFormReviewedInput!) {
  markDefinedIntakeFormReviewed(input: $input) { id status }
}
```

Create defaults on Juliana deployment:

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

## A.2 Staff UI — project detail panel

Add **Intake** section on client/project detail:

```
┌─────────────────────────────────────────────────────────┐
│  Briefing · Identidade Visual                           │
│  Status: Rascunho | Enviado | Preenchido | Revisado     │
│                                                         │
│  [ Criar briefing ]     (if none exists)                │
│  [ Copiar link ] [ Abrir preview ] [ Marcar revisado ]  │
└─────────────────────────────────────────────────────────┘
```

### Flow: "Enviar briefing ao cliente"

1. `createDefinedIntakeForm` (if not exists) with `JUCAMPOS_BRANDING_INTAKE`
2. `generateDefinedIntakeShareLink(intakeFormId)` — regenerates token if needed
3. Build full URL: `buildIntakePublicUrl(relativePath)`
4. **Copy to clipboard** + toast: *"Link copiado — envie ao cliente"*
5. Optional secondary actions (phase 2): `mailto:` pre-filled, WhatsApp share URL

### Copy link component

```typescript
async function copyIntakeLink(intakeFormId: number) {
  const { data } = await apollo.mutate({
    mutation: GENERATE_SHARE_LINK,
    variables: { intakeFormId },
  });
  const url = buildIntakePublicUrl(data.generateDefinedIntakeShareLink.relativePath);
  await navigator.clipboard.writeText(url);
  toast.success('Link copiado! Cole no WhatsApp ou e-mail do cliente.');
  return url;
}
```

### Status badges (staff)

| Backend status | Label PT | Color hint |
|----------------|----------|------------|
| `DRAFT` | Rascunho | neutral |
| `SENT` | Link enviado | blue |
| `SUBMITTED` | Preenchido pelo cliente | green |
| `REVIEWED` | Revisado | purple |

After generating link, optionally PATCH/update status to `SENT` if your flow supports it (or infer "link generated" in UI).

## A.3 Staff review screen

When `status === SUBMITTED`:

- Group answers by `template.groups`
- Show question label + formatted answer
- **MULTI_SELECT** → chip list
- **SELECT** → human-readable option label (map via template options)
- Primary CTA: **Marcar como revisado**
- Highlight cards: `brand_name_and_tagline`, `top_three_traits`, `avoid_perception`, `visual_references`

---

# Part B — Public respondent experience (senior UX)

> **Design north star:** The client should feel like they're having a conversation with Juliana — not filling a bureaucratic form. One question at a time where it helps; generous whitespace; progress that motivates; zero jargon.

## B.1 Information architecture

**Route:** `/forms/intake/[token]` (no auth layout)

**Layout zones:**

```
┌──────────────────────────────────────────┐
│  [Juliana mark]     Identidade Visual    │  ← minimal header
│  ─────────────────────────────────────   │
│  Olá, {clientDisplayName} · passo 2/6    │  ← personalized + progress
│  ████████░░░░░░░░░░  33%                 │
│                                          │
│  {Section title — editorial H2}          │
│  {One group of questions — max 4/screen} │
│                                          │
│  [ ← Voltar ]              [ Continuar → ]│
└──────────────────────────────────────────┘
```

On **mobile**: full-width, sticky footer with primary CTA.

## B.2 Wizard structure (6 steps = template groups)

| Step | Group | Screen title (PT) | Emotional tone |
|------|-------|-------------------|----------------|
| 1 | `context` | Antes de começar | Welcoming, low pressure |
| 2 | `brand` | Sua marca | Storytelling |
| 3 | `audience` | Seu público | Strategic |
| 4 | `personality` | Personalidade visual | Playful (chips) |
| 5 | `references` | Referências visuais | Creative |
| 6 | `assets` | Quase lá! | Closure, optional items |

**Step 1** shows full `template.intro` in a warm callout box — reuse Juliana's voice from Google Form.

## B.3 UX principles (implement all)

### 1. Progressive disclosure

- **One step = one group** — never show all 22 questions at once.
- Within a step, max **4 questions**; if more, split visually with subtle dividers.
- Conditional `showWhen` fields animate in (150ms fade/slide) — never jump layout.

### 2. Cognitive ease

- **One primary action per screen:** "Continuar" (not Submit until final step).
- Labels = questions; `helpText` = secondary muted text below label — not tooltips hidden behind icons.
- Placeholders with real examples from template (e.g. tagline example).
- **No required asterisk overload** — use copy: *"Esta pergunta nos ajuda muito"* on key fields only.

### 3. Progress & motivation

- Top: `{currentStep}/{totalSteps}` + thin progress bar (animate width on step change).
- Micro-copy on step transition: *"Ótimo — agora vamos falar da sua marca."*
- Step 6: *"Última parte — depois disso é comigo."*

### 4. Autosave (local)

- Persist answers in `sessionStorage` keyed by token: `intake-draft:{token}`
- Restore on reload — show toast: *"Continuamos de onde você parou."*
- Clear draft after successful submit.

### 5. Validation — friendly, inline

- Validate on **Continue**, not on blur (less annoying for long text).
- Errors below field, plain language: *"Conte um pouco mais — isso ajuda na estratégia da sua marca."*
- Scroll to first error with `scrollIntoView({ behavior: 'smooth' })`.
- Disable Continue while step invalid; show subtle shake on bar if user tries to skip.

### 6. Input components by `answerType`

| Type | Component | UX notes |
|------|-----------|----------|
| `TEXT` | Single-line input | Auto-focus first field on step enter |
| `LONG_TEXT` | Textarea, min 4 rows | Character count if `maxLength`; soft limit color at 90% |
| `SELECT` | **Card radio buttons** (not native `<select>`) | Large tap targets, full label visible |
| `MULTI_SELECT` | **Toggle chips** in flex wrap | Show `{n}/8 selecionadas`; disable chips at max |

**Personality step (`brand_personality_traits`):** chips with selected state — border + subtle fill matching brand accent. Deselect on second tap.

### 7. Links instead of uploads

For reference fields, use textarea + helper:

> *"Cole links do Pinterest, Drive ou Instagram. Se preferir enviar arquivos depois, deixe uma nota."*

Optional: detect URL pattern and show clickable preview link below field.

### 8. Personalization

From `definedIntakeFormForRespondent`:

- Greet: *"Olá, {clientDisplayName}"* (first name if parseable)
- If `projectName`: subtitle *"Projeto: {projectName}"*

Do **not** expose internal IDs, org slug, or staff notes.

### 9. Motion (subtle)

- Step transitions: 200ms fade + 8px vertical slide (respect `prefers-reduced-motion`)
- Progress bar: CSS transition width 300ms ease-out
- Success screen: gentle scale-in checkmark

### 10. Accessibility

- `aria-current="step"` on progress
- Focus trap not needed (linear wizard) but restore focus to heading on step change
- All chips/radios keyboard navigable
- Color contrast WCAG AA on all text

## B.4 Screen-by-screen UX notes

### Step 1 — Contexto

- Instagram @: prefix visual `@` in input adornment
- Decision makers: two large cards; selecting "juntos" reveals names field with animation
- "Como me conheceu": optional — label says *(opcional)* explicitly

### Step 2 — Marca

- `brand_name_and_tagline`: most important field — slightly larger typography
- Story fields (`origin_story`, `brand_name_meaning`): taller textarea, encourage depth
- Tip callout: *"Não se preocupe com termos técnicos — escreva como você fala."*

### Step 3 — Público

- `ideal_client`: prompt with bullet hints in helpText
- `competitors`: optional — placeholder with @ examples

### Step 4 — Personalidade

- Chip grid 2 cols mobile / 4 cols desktop
- After 8 selections, unselected chips dimmed
- `top_three_traits`: separate field — validate non-empty if traits selected
- `tone_of_voice`: 4 card options with one-line description each

### Step 5 — Referências

- Group feels "mood board" — slightly wider text areas
- `font_preference`: horizontal card picker with icons (optional simple SVG)

### Step 6 — Materiais

- Both fields optional — headline: *"Tudo opcional aqui"*
- Primary button text: **"Enviar briefing"** (not "Submit")
- Loading state on button: *"Enviando..."*

## B.5 Success screen

After `submitDefinedIntakeFormByShareToken`:

```
        ✓
   Briefing recebido!

   Obrigada, {firstName}. Agora é comigo —
   em breve você terá novidades sobre o projeto.

   [ Voltar ao site ]  (link to jucampos.vercel.app)
```

- No redirect to login
- Confetti optional — **off by default** (keep elegant); subtle check animation enough

## B.6 Error states

| Case | UX |
|------|-----|
| Invalid/expired token | Full page: *"Este link não está mais disponível."* + contact email |
| Already submitted | *"Você já enviou este briefing. Obrigada!"* — read-only summary optional |
| Network error on submit | Retain draft; button *"Tentar novamente"*; never lose answers |
| Archived project | Same as expired — friendly message |

## B.7 Visual design tokens (adapt to Juliana site)

If design system exists, map to it. Otherwise:

```css
/* Suggested — align with jucampos.vercel.app */
--intake-bg: #faf9f7;           /* warm off-white */
--intake-surface: #ffffff;
--intake-text: #1a1a1a;
--intake-muted: #6b6560;
--intake-accent: #2c2c2c;        /* or brand accent from site */
--intake-border: #e8e4df;
--intake-radius: 12px;
--intake-shadow: 0 1px 3px rgba(0,0,0,.06);
--intake-font-serif: /* match site headings */;
--intake-font-sans: /* match site body */;
```

- Max content width: `640px` centered
- Section titles: serif/editorial if site uses it
- Buttons: full-width mobile, auto desktop; primary = dark fill, secondary = ghost

---

# Part C — Technical implementation

## C.1 File structure (suggested)

```
src/features/intake/
  api/
    intake.graphql.ts
    intake-public.graphql.ts
  components/
    IntakeWizard.tsx
    IntakeStepProgress.tsx
    IntakeQuestionField.tsx
    IntakeChipMultiSelect.tsx
    IntakeCardRadio.tsx
    IntakeSuccessScreen.tsx
    IntakeStaffPanel.tsx          # staff: create + copy link
    IntakeStaffReview.tsx
  hooks/
    useIntakeTemplate.ts
    useIntakeDraft.ts             # sessionStorage autosave
    useIntakeWizard.ts            # step navigation + validation
  lib/
    build-intake-public-url.ts
    map-answers-for-submit.ts
    validate-step.ts
  pages or app/
    forms/intake/[token]/page.tsx # public — NO auth layout
```

## C.2 Data loading (public page)

```typescript
// app/forms/intake/[token]/page.tsx
export default function PublicIntakePage({ params }: { params: { token: string } }) {
  const { data, loading, error } = useQuery(PUBLIC_INTAKE_QUERY, {
    variables: { token: params.token },
    fetchPolicy: 'network-only',
  });

  if (loading) return <IntakeSkeleton />;
  if (error) return <IntakeErrorState type="invalid" />;

  const { template, status, clientDisplayName, projectName, answers } =
    data.definedIntakeFormForRespondent;

  if (status === 'SUBMITTED' || status === 'REVIEWED') {
    return <IntakeAlreadySubmitted clientDisplayName={clientDisplayName} />;
  }

  return (
    <IntakeWizard
      token={params.token}
      template={template}
      clientDisplayName={clientDisplayName}
      projectName={projectName}
      initialAnswers={answersToMap(answers)}
    />
  );
}
```

## C.3 Submit mutation

```graphql
mutation SubmitPublicIntake($input: SubmitDefinedIntakeFormByShareTokenInput!) {
  submitDefinedIntakeFormByShareToken(input: $input) {
    id
    status
    submittedAt
  }
}
```

```typescript
function mapAnswersForSubmit(
  template: IntakeTemplate,
  values: Record<string, unknown>,
) {
  return template.questions
    .filter((q) => isQuestionVisible(q, values))
    .filter((q) => values[q.key] !== undefined && values[q.key] !== '')
    .map((q) => ({
      questionKey: q.key,
      questionLabel: q.label,
      answerType: q.answerType,
      answerValue: values[q.key],
    }));
}
```

## C.4 Validation helper

```typescript
function validateStep(
  questions: IntakeQuestion[],
  values: Record<string, unknown>,
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const q of questions) {
    if (!isQuestionVisible(q, values)) continue;
    const v = values[q.key];
    if (q.required && (v == null || v === '' || (Array.isArray(v) && v.length === 0))) {
      errors[q.key] = 'Esta resposta é importante para o briefing.';
    }
    if (q.maxLength && typeof v === 'string' && v.length > q.maxLength) {
      errors[q.key] = `Máximo de ${q.maxLength} caracteres.`;
    }
    if (q.maxSelections && Array.isArray(v) && v.length > q.maxSelections) {
      errors[q.key] = `Selecione no máximo ${q.maxSelections} opções.`;
    }
  }
  return errors;
}
```

---

# Part D — Testing checklist

### Staff

- [ ] Create intake from project → type `JUCAMPOS_BRANDING_INTAKE`
- [ ] Copy link → URL opens in incognito
- [ ] Second copy regenerates or reuses token per backend rules
- [ ] After client submits → staff sees answers grouped
- [ ] Mark reviewed works

### Public UX

- [ ] Mobile 375px — all steps usable, sticky CTA
- [ ] Draft restores after refresh mid-form
- [ ] Conditional field appears when "preenchendo juntos"
- [ ] Chip multi-select stops at 8
- [ ] Final submit → success screen
- [ ] Second submit blocked gracefully
- [ ] Invalid token → friendly error page

### Tenant isolation

- [ ] Staff calls include `X-Defined-Organization-Id` for jucampos org
- [ ] Public route works **without** auth headers

---

# Part E — Copy-paste agent prompt

```text
Implement the full intake-jucampos experience on jucampos.vercel.app.

Read from boxhub-nest-api/docs/:
1) defined-jucampos-intake-frontend-cursor-agent.md (THIS FILE — UX + staff + public)
2) defined-jucampos-frontend-cursor-agent-tenant.md (org lock)
3) agent-handoffs/BACKEND_INTAKE_PUBLIC_LINK.md

STAFF (same as Defined):
- Project detail: create intake JUCAMPOS_BRANDING_INTAKE + "Copiar link" via generateDefinedIntakeShareLink
- Review screen grouped by template sections + markDefinedIntakeFormReviewed

PUBLIC (/forms/intake/[token]):
- Fetch definedIntakeFormForRespondent — render template dynamically (22 questions, 6 steps)
- Senior UX: wizard, card radios, chip multi-select, autosave sessionStorage, friendly validation
- Warm editorial design aligned with jucampos.vercel.app — NOT generic form UI
- No name/email fields; success screen after submitDefinedIntakeFormByShareToken
- Handle expired/submitted/invalid tokens gracefully

Do not hardcode questions. Do not break existing Defined routes on other deployments.
```

---

## Out of scope (phase 2)

- File upload on intake (use URLs for now)
- Email send from backoffice (copy link is enough for MVP)
- Client editing after submit
