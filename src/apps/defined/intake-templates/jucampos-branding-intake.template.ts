/**
 * Juliana Campos — Identidade Visual (Essencial)
 * Template key: intake-jucampos
 *
 * Fields intentionally omitted (already in CRM / project):
 * - contact name, email, phone (DefinedClient record)
 * - full business intake (use BUSINESS_INTAKE separately if needed)
 */
export const jucamposBrandingIntakeTemplate = {
  templateKey: 'intake-jucampos',
  formType: 'JUCAMPOS_BRANDING_INTAKE',
  title: 'Identidade Visual — Essencial',
  description:
    'Briefing estratégico para construção da sua identidade visual. Responda com sinceridade — quanto mais contexto, mais única será sua marca.',
  intro:
    'Oiê! Este formulário foi criado para que eu conheça melhor você, seu negócio e suas expectativas. Não se preocupe com termos técnicos. Quanto mais histórias e detalhes compartilhar, mais estratégica e única será sua marca.',
  groups: [
    { key: 'context', label: 'Contexto do projeto', order: 1 },
    { key: 'brand', label: 'Sobre a marca', order: 2 },
    { key: 'audience', label: 'Público e mercado', order: 3 },
    { key: 'personality', label: 'Personalidade e estilo visual', order: 4 },
    { key: 'references', label: 'Referências visuais', order: 5 },
    { key: 'assets', label: 'Materiais complementares', order: 6 },
  ],
  questions: [
    // --- context (CRM already has name/email) ---
    {
      key: 'instagram_handle',
      groupKey: 'context',
      order: 1,
      label: 'Qual o @ do Instagram da marca?',
      helpText: 'Se ainda não tiver, deixe em branco ou escreva "ainda não tenho".',
      answerType: 'TEXT',
      required: false,
      maxLength: 80,
    },
    {
      key: 'decision_makers',
      groupKey: 'context',
      order: 2,
      label:
        'Além de você, há mais alguém que decide e aprova este projeto?',
      helpText:
        'Se sim, recomendo preencher juntos. Quem aprova precisa participar desde o início.',
      answerType: 'SELECT',
      required: true,
      options: [
        { value: 'solo', label: 'Não, apenas eu decido tudo.' },
        {
          value: 'partners',
          label: 'Sim, estamos preenchendo juntos (sócio/sócia ou parceiros).',
        },
      ],
    },
    {
      key: 'decision_makers_names',
      groupKey: 'context',
      order: 3,
      label: 'Quem mais participa das decisões? (nomes e funções)',
      helpText: 'Preencha apenas se marcou a opção "preenchendo juntos".',
      answerType: 'TEXT',
      required: false,
      maxLength: 300,
      showWhen: { questionKey: 'decision_makers', equals: 'partners' },
    },
    {
      key: 'how_they_found_us',
      groupKey: 'context',
      order: 4,
      label: 'Como você me conheceu e por que me escolheu para este projeto?',
      helpText:
        'Ex.: "Te vi no Instagram e escolhi você pelo portfólio limpo e estratégico."',
      answerType: 'LONG_TEXT',
      required: false,
      maxLength: 2000,
    },

    // --- brand ---
    {
      key: 'brand_name_and_tagline',
      groupKey: 'brand',
      order: 1,
      label: 'Nome exato da marca e tagline',
      helpText:
        'Escreva com grafia, espaços e acentuação exatos. Ex.: Juliana Campos — Estrategista de Marcas',
      answerType: 'TEXT',
      required: true,
      maxLength: 200,
    },
    {
      key: 'brand_name_meaning',
      groupKey: 'brand',
      order: 2,
      label: 'O que esse nome significa para você?',
      helpText: 'História, homenagem, insight ou symbologia por trás do nome.',
      answerType: 'LONG_TEXT',
      required: true,
      maxLength: 3000,
    },
    {
      key: 'origin_story',
      groupKey: 'brand',
      order: 3,
      label: 'O que fez você começar esse negócio?',
      helpText: 'Sua história e por que escolheu essa profissão, produto ou serviço.',
      answerType: 'LONG_TEXT',
      required: true,
      maxLength: 4000,
    },
    {
      key: 'current_offerings',
      groupKey: 'brand',
      order: 4,
      label: 'O que você oferece hoje?',
      helpText: 'Principais serviços, produtos ou formatos de entrega.',
      answerType: 'LONG_TEXT',
      required: true,
      maxLength: 2000,
    },
    {
      key: 'client_praise',
      groupKey: 'brand',
      order: 5,
      label: 'Quando um cliente te elogia, o que essa pessoa costuma dizer?',
      helpText:
        'Paciência, organização, método, clareza no processo, entrega rápida…',
      answerType: 'LONG_TEXT',
      required: true,
      maxLength: 2000,
    },

    // --- audience ---
    {
      key: 'ideal_client',
      groupKey: 'audience',
      order: 1,
      label: 'Quem é o seu cliente ideal?',
      helpText:
        'Perfil, momento de vida, faixa etária, tipo de negócio, dores e desejos.',
      answerType: 'LONG_TEXT',
      required: true,
      maxLength: 3000,
    },
    {
      key: 'competitors',
      groupKey: 'audience',
      order: 2,
      label: 'Quem são seus concorrentes ou referências de mercado?',
      helpText: '@ do Instagram, site ou nome. Ajuda a garantir posicionamento único.',
      answerType: 'LONG_TEXT',
      required: false,
      maxLength: 2000,
    },

    // --- personality ---
    {
      key: 'brand_personality_traits',
      groupKey: 'personality',
      order: 1,
      label: 'Se sua marca fosse uma pessoa, como ela seria?',
      helpText: 'Marque todas que se aplicam (máx. 8).',
      answerType: 'MULTI_SELECT',
      required: true,
      maxSelections: 8,
      options: [
        { value: 'moderna', label: 'Moderna' },
        { value: 'elegante', label: 'Elegante' },
        { value: 'acessivel', label: 'Acessível' },
        { value: 'exclusiva', label: 'Exclusiva' },
        { value: 'criativa', label: 'Criativa' },
        { value: 'confiavel', label: 'Confiável' },
        { value: 'profissional', label: 'Profissional' },
        { value: 'calma', label: 'Calma' },
        { value: 'energetica', label: 'Energética' },
        { value: 'ousada', label: 'Ousada' },
        { value: 'sobria', label: 'Sóbria' },
        { value: 'delicada', label: 'Delicada' },
        { value: 'divertida', label: 'Divertida' },
        { value: 'intuitiva', label: 'Intuitiva' },
        { value: 'racional', label: 'Racional' },
        { value: 'artística', label: 'Artística' },
        { value: 'refinada', label: 'Refinada' },
        { value: 'contemporanea', label: 'Contemporânea' },
        { value: 'tradicional', label: 'Tradicional' },
        { value: 'minimalista', label: 'Minimalista' },
        { value: 'acolhedora', label: 'Acolhedora' },
        { value: 'estrategica', label: 'Estratégica' },
        { value: 'humana', label: 'Humana' },
        { value: 'tecnica', label: 'Técnica' },
      ],
    },
    {
      key: 'top_three_traits',
      groupKey: 'personality',
      order: 2,
      label: 'Das palavras marcadas, quais são as 3 mais cruciais?',
      helpText: 'Ex.: Prática, Acolhedora e Confiável.',
      answerType: 'TEXT',
      required: true,
      maxLength: 200,
    },
    {
      key: 'desired_perception',
      groupKey: 'personality',
      order: 3,
      label: 'O que você espera que as pessoas sintam ao olhar para sua marca?',
      answerType: 'LONG_TEXT',
      required: true,
      maxLength: 1500,
    },
    {
      key: 'avoid_perception',
      groupKey: 'personality',
      order: 4,
      label: 'Como você NÃO quer que sua marca seja percebida visualmente?',
      helpText: 'Ex.: infantil, fria, corporativa demais, extravagante…',
      answerType: 'LONG_TEXT',
      required: true,
      maxLength: 1500,
    },
    {
      key: 'tone_of_voice',
      groupKey: 'personality',
      order: 5,
      label: 'Tom de voz da marca ao falar com o público',
      answerType: 'SELECT',
      required: true,
      options: [
        {
          value: 'educativo',
          label: 'Educativo e didático — ensina, explica, dá dicas',
        },
        {
          value: 'inspirador',
          label: 'Inspirador e emocional — motiva e conta histórias',
        },
        {
          value: 'direto',
          label: 'Direto ao ponto — prático, sem enrolação',
        },
        {
          value: 'leve',
          label: 'Descontraído e leve — dinamismo e leveza',
        },
      ],
    },

    // --- references (URLs until file upload on intake) ---
    {
      key: 'color_references',
      groupKey: 'references',
      order: 1,
      label: 'Referências de cores ou paletas',
      helpText:
        'Cole links (Pinterest, Drive, site) ou descreva cores. Anexe imagens depois se preferir enviar por email.',
      answerType: 'LONG_TEXT',
      required: false,
      maxLength: 3000,
    },
    {
      key: 'symbol_preferences',
      groupKey: 'references',
      order: 2,
      label: 'Símbolos: o que explorar ou evitar?',
      helpText:
        'Ex.: iniciais, formas geométricas. Evitar coroas, clichês do nicho…',
      answerType: 'LONG_TEXT',
      required: true,
      maxLength: 2000,
    },
    {
      key: 'visual_references',
      groupKey: 'references',
      order: 3,
      label: 'Referências visuais (marcas, logos, letras)',
      helpText: 'Links para imagens, Pinterest ou portfólios que você admira.',
      answerType: 'LONG_TEXT',
      required: true,
      maxLength: 4000,
    },
    {
      key: 'font_preference',
      groupKey: 'references',
      order: 4,
      label: 'Preferência de tipografia',
      answerType: 'SELECT',
      required: true,
      options: [
        { value: 'basica', label: 'Básica / sans-serif limpa' },
        { value: 'escrita_mao', label: 'Escrita à mão' },
        { value: 'cursiva', label: 'Cursiva' },
        { value: 'corporativa', label: 'Corporativa / serifada' },
        { value: 'sem_preferencia', label: 'Sem preferência' },
      ],
    },
    {
      key: 'existing_font_notes',
      groupKey: 'references',
      order: 5,
      label: 'Já existe fonte ou logo definido?',
      helpText:
        'Se sim, descreva ou cole links. Pode ser adaptado se fizer sentido estrategicamente.',
      answerType: 'LONG_TEXT',
      required: false,
      maxLength: 2000,
    },
    {
      key: 'font_reference_links',
      groupKey: 'references',
      order: 6,
      label: 'Exemplos de fontes que você gosta (links)',
      answerType: 'LONG_TEXT',
      required: false,
      maxLength: 2000,
    },

    // --- assets ---
    {
      key: 'real_photos_links',
      groupKey: 'assets',
      order: 1,
      label: 'Fotos reais (suas, do produto ou do espaço)',
      helpText:
        'Link para pasta (Drive/Dropbox) ou descreva se enviará depois. Opcional.',
      answerType: 'LONG_TEXT',
      required: false,
      maxLength: 2000,
    },
    {
      key: 'additional_notes',
      groupKey: 'assets',
      order: 2,
      label: 'Algo mais que eu precise saber?',
      answerType: 'LONG_TEXT',
      required: false,
      maxLength: 3000,
    },
  ],
} as const;

export type JucamposBrandingIntakeTemplate =
  typeof jucamposBrandingIntakeTemplate;
