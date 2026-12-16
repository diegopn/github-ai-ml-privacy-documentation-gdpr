---
title: "Documentação de Privacidade em Projetos Open Source de IA/ML no GitHub: Comparação Antes e Após o Início da Aplicação da GDPR"
title-prefix: ""
subtitle: "Documentação pública de projetos observada em dois snapshots históricos"
---

{{site_data}}

::: {.hero-band #inicio}
::: {.hero-inner}
::: {.hero-grid}
::: {.hero-copy}
<p class="eyebrow" data-i18n="heroEyebrow">PESQUISA · ESTUDO CONCLUÍDO</p>

<h1 class="hero-title" data-i18n="heroTitle">Documentação de Privacidade em Projetos Open Source de IA/ML no GitHub: Comparação Antes e Após o Início da Aplicação da GDPR</h1>

<p class="hero-description" data-i18n="heroDescription">Comparei a documentação pública dos mesmos projetos em dois snapshots históricos. A pergunta é o que ficou registrado nos arquivos versionados, não se o software aplicava essas práticas.</p>

<p class="hero-status"><span class="status-dot" aria-hidden="true"></span><span data-i18n-template="hero-status">Comparação concluída · {pairs} pares completos</span></p>
:::

::: {.hero-aside}
<div class="hero-visual" role="img" data-i18n-aria-label="heroVisualAlt" aria-label="Representação da comparação de documentação entre dois snapshots">
  <div class="visual-topline" aria-hidden="true">
    <span data-i18n="visualProjectTag">REPOSITÓRIO · HISTÓRICO</span>
    <span data-i18n="visualSnapshots">2 SNAPSHOTS</span>
  </div>
  <div class="snapshot-row" aria-hidden="true">
    <div class="snapshot-card snapshot-card--pre">
      <span class="snapshot-label" data-i18n="snapshotPre">PRÉ-GDPR</span>
      <div class="document-skeleton">
        <span class="doc-line doc-line--wide"></span>
        <span class="doc-line doc-line--short"></span>
        <span class="doc-highlight"></span>
        <span class="doc-line"></span>
        <span class="doc-line doc-line--medium"></span>
      </div>
      <span class="snapshot-date" data-i18n-template="hero-pre-date">{preDate}</span>
    </div>
    <span class="snapshot-arrow">→</span>
    <div class="snapshot-card snapshot-card--post">
      <span class="snapshot-label" data-i18n="snapshotPost">PÓS-GDPR</span>
      <div class="document-skeleton">
        <span class="doc-line doc-line--wide"></span>
        <span class="doc-line doc-line--medium"></span>
        <span class="doc-highlight doc-highlight--post"></span>
        <span class="doc-line"></span>
        <span class="doc-line doc-line--short"></span>
      </div>
      <span class="snapshot-date" data-i18n-template="hero-post-date">{postDate}</span>
    </div>
  </div>
  <div class="visual-evidence">
    <span class="evidence-label" data-i18n="heroCompareLabel">EVIDÊNCIA DOCUMENTAL · D1</span>
    <strong data-i18n-template="hero-comparison">{preD1} → {postD1}</strong>
    <span data-i18n-template="hero-pairs">{pairs} pares completos · 2 snapshots</span>
  </div>
</div>
<p class="hero-visual-caption" data-i18n="heroVisualCaption">Os mesmos projetos, observados antes e depois do início de vigência do GDPR.</p>
:::
:::
:::
:::

::: {.summary-strip}
<div class="summary-cell">
  <span class="summary-label" data-i18n="summarySampleLabel">AMOSTRA ANALISADA</span>
  <span class="summary-value" data-i18n-template="summary-sample"><strong>{pairs}</strong> repositórios com os dois snapshots íntegros</span>
</div>
<div class="summary-cell">
  <span class="summary-label" data-i18n="summaryPeriodLabel">PERÍODOS</span>
  <span class="summary-value" data-i18n-template="summary-periods">Até {preDate} e até {postDate}</span>
</div>
<div class="summary-cell">
  <span class="summary-label" data-i18n="summaryFindingLabel">ACHADO PRINCIPAL</span>
  <span class="summary-value" data-i18n-template="summary-finding">{preD1} → {postD1} repositórios ({preProportion} → {postProportion})</span>
</div>
:::

::: {.editorial-band .question-band #pergunta}
::: {.section-inner}
<p class="section-eyebrow" data-i18n="questionEyebrow">01 · A PERGUNTA</p>
<h2 data-i18n="questionHeading">O que um repositório deixa escrito sobre privacidade?</h2>
<p class="section-intro" data-i18n="questionIntro">Documentos como README, políticas e materiais relacionados podem tornar visíveis as escolhas de um projeto. O estudo compara arquivos públicos versionados para observar o que cada repositório registrou em momentos diferentes.</p>

<div class="question-pair" data-i18n="researchQuestionsBody">
  <article class="question-card">
    <p class="card-eyebrow">RQ1 · PRESENÇA</p>
    <h3>A documentação contextualizada aparece em mais repositórios no segundo snapshot?</h3>
    <p>D1 registra a presença de evidência de privacidade nos documentos analisados.</p>
    <p class="hypothesis"><strong>H0:</strong> não há diferença entre os períodos. <strong>H1:</strong> há diferença.</p>
  </article>
  <article class="question-card">
    <p class="card-eyebrow">RQ2 · ABRANGÊNCIA</p>
    <h3>Os documentos passam a cobrir mais critérios de privacidade?</h3>
    <p>O PDE Score reúne evidências encontradas em sete critérios definidos pelo protocolo.</p>
    <p class="hypothesis"><strong>H0:</strong> não há diferença entre os períodos. <strong>H1:</strong> há diferença.</p>
  </article>
</div>
<p class="section-note" data-i18n="twoSidedNote">Os dois testes são bicaudais: consideram tanto aumento quanto redução.</p>
:::
:::

::: {.editorial-band .method-band #metodologia}
::: {.section-inner}
<p class="section-eyebrow" data-i18n="methodEyebrow">02 · O MÉTODO</p>
<h2 data-i18n="methodHeading">Dos tópicos de IA/ML a dois registros históricos comparáveis</h2>
<p class="section-intro" data-i18n="methodIntro">O procedimento explicita os filtros, as datas de corte e o motivo das exclusões para que a amostra final possa ser compreendida e reproduzida.</p>

<div class="flow-heading">
  <h3 data-i18n="flowTitle">Fluxo da seleção à análise</h3>
  <p data-i18n="flowCaption">As consultas são particionadas por data quando necessário. Só pares com dois snapshots íntegros entram nas comparações pareadas.</p>
</div>

<div class="process-flow" role="list" data-i18n-aria-label="flowAriaLabel">
  <div class="flow-node flow-node--discovery" role="listitem" data-i18n-template="flow-search">Busca por {topics} tópicos de IA/ML</div>
  <div class="flow-connector" aria-hidden="true"></div>
  <div class="flow-node" role="listitem" data-i18n-template="flow-partition">Particionamento temporal em consultas com até {searchLimit} resultados</div>
  <div class="flow-connector" aria-hidden="true"></div>
  <div class="flow-node" role="listitem" data-i18n="flow-filters">Filtros de seleção do protocolo</div>
  <div class="flow-connector" aria-hidden="true"></div>
  <div class="flow-node flow-node--frozen" role="listitem" data-i18n="flow-frozen">Amostra congelada</div>
  <div class="flow-connector flow-connector--branch" aria-hidden="true"></div>
  <div class="flow-branch" role="list">
    <div class="flow-node flow-node--snapshot" role="listitem" data-i18n-template="flow-pre-snapshot">Snapshot pré-GDPR · até {preDate}</div>
    <div class="flow-node flow-node--snapshot" role="listitem" data-i18n-template="flow-post-snapshot">Snapshot pós-GDPR · até {postDate}</div>
  </div>
  <div class="flow-connector" aria-hidden="true"></div>
  <div class="flow-node" role="listitem" data-i18n="flow-classification">Classificação C1–C7 e D1 em cada snapshot</div>
  <div class="flow-connector" aria-hidden="true"></div>
  <div class="flow-node flow-node--frozen" role="listitem" data-i18n-template="flow-pairs">{pairs} pares históricos completos</div>
  <div class="flow-connector" aria-hidden="true"></div>
  <div class="flow-node" role="listitem" data-i18n="flow-tests">Testes pareados de McNemar e Wilcoxon</div>
  <div class="flow-connector" aria-hidden="true"></div>
  <div class="flow-node flow-node--outputs" role="listitem" data-i18n="flow-outputs">Datasets, relatórios e site</div>
</div>

<p class="selection-summary" data-i18n-template="sample-flow">Repositórios inicialmente selecionados: {selected}. Repositórios excluídos por ausência de par histórico completo válido para análise: {excluded}. Repositórios na amostra final analisada: {pairs}.</p>
<div class="complete-pairs-note">
  <strong data-i18n="completePairsWhyTitle">Por que pares completos?</strong>
  <span data-i18n="completePairsWhyText">Sem os dois snapshots íntegros, não é possível observar a mudança daquele mesmo projeto. Por isso, o par incompleto não entra nos testes.</span>
</div>

<div class="method-details">
  <article class="method-card">
    <h3 data-i18n="design">Desenho</h3>
    <p data-i18n-template="design-text">O estudo compara os mesmos repositórios em dois snapshots: até {preDate} e até {postDate}. A unidade de análise é o repositório público de IA/ML.</p>
  </article>
  <article class="method-card">
    <h3 data-i18n="sampleSelection">Seleção da amostra</h3>
    <p data-i18n-template="selection-description">O seletor consulta {topics} tópicos configurados no projeto e aplica os critérios de elegibilidade.</p>
    <p data-i18n-template="partition-text">As consultas são particionadas quando ultrapassam o limite de {searchLimit} resultados.</p>
    <p data-i18n-template="selection-manifest">O manifesto desta execução está disponível nos artefatos.</p>
  </article>
  <article class="method-card">
    <h3 data-i18n="documentationCriteria">Documentação e critérios</h3>
    <p data-i18n="documentationIntro">São analisados README de raiz e documentos textuais relacionados à privacidade. D1 indica evidência contextualizada; o PDE Score reúne sete critérios:</p>
    <div data-i18n="criteriaList"><ol><li>dados pessoais;</li><li>finalidade do tratamento;</li><li>base legal;</li><li>direitos dos titulares;</li><li>retenção ou exclusão;</li><li>compartilhamento ou transferência;</li><li>proteção contra acesso não autorizado.</li></ol></div>
    <p class="method-footnote" data-i18n="documentationNegative">Menções isoladas, bibliografia, testes, exemplos, dependências e listas de links não bastam para marcar um critério.</p>
  </article>
  <article class="method-card">
    <h3 data-i18n="statistics">Estatística</h3>
    <p data-i18n-template="statistics-text">McNemar exato para D1 e Wilcoxon pareado exato para o PDE Score, com α={alpha}.</p>
    <p class="method-footnote" data-i18n="statisticsDetail">O teste de Wilcoxon exclui diferenças zero e usa postos médios em empates. Os testes são bicaudais.</p>
  </article>
</div>
:::
:::

::: {.editorial-band .results-band #resultados}
::: {.section-inner}
<p class="section-eyebrow" data-i18n="resultsEyebrow">03 · O QUE APARECEU</p>
<h2 data-i18n="resultsHeading">A documentação ficou mais visível, mas continuou rara na amostra</h2>
<p class="section-intro" data-i18n-template="results-lead">D1 apareceu em {preD1} repositórios antes e em {postD1} depois. A comparação usa os mesmos {pairs} pares completos.</p>

<div class="result-lead">
  <p data-i18n-template="main-result">Na amostra final analisada, {preD1} de {pairs} repositórios apresentaram evidência documental de privacidade no período pré-GDPR. No período pós-GDPR, foram {postD1}. O teste exato de McNemar bicaudal resultou em {mcnemar}.</p>
  <p data-i18n-template="score-result">O PDE Score médio passou de {preScore} para {postScore}. O teste exato de Wilcoxon pareado resultou em {wilcoxon}.</p>
</div>

<div class="result-panels">
  <article class="result-panel">
    <p class="card-eyebrow" data-i18n="documentaryPresence">RQ1 · PRESENÇA DOCUMENTAL</p>
    <h3 data-i18n="d1ChartTitle">Repositórios com evidência D1</h3>
    <p class="chart-caption" data-i18n-template="d1ChartCaption">Contagem e proporção entre os mesmos {pairs} projetos.</p>
    <img class="result-chart" src="{{output_root}}/figures/d1_pre_post.png" alt="Contagem de repositórios com evidência D1 antes e depois" data-i18n-alt="chartD1Alt">
    <table>
      <caption data-i18n="d1TableCaption">Medidas de presença documental</caption>
      <thead><tr><th>Medida</th><th>Resultado</th></tr></thead>
      <tbody>
        <tr><td>D1 pré-GDPR</td><td>{{pre_d1}} ({{pre_proportion}})</td></tr>
        <tr><td>D1 pós-GDPR</td><td>{{post_d1}} ({{post_proportion}})</td></tr>
        <tr><td>Pré 1 → pós 0</td><td>{{losses}}</td></tr>
        <tr><td>Pré 0 → pós 1</td><td>{{gains}}</td></tr>
        <tr><td>p exato de McNemar bicaudal</td><td>{{mcnemar_p}}</td></tr>
      </tbody>
    </table>
  </article>

  <article class="result-panel">
    <p class="card-eyebrow" data-i18n="pdeScore">RQ2 · ABRANGÊNCIA DOCUMENTAL</p>
    <h3 data-i18n="criteriaChartTitle">Frequência dos critérios C1–C7 no período pós-GDPR</h3>
    <p class="chart-caption" data-i18n="criteriaChartCaption">Número de repositórios por critério documental.</p>
    <img class="result-chart" src="{{output_root}}/figures/criteria_post_gdpr.png" alt="Frequência dos critérios documentais no período pós-GDPR" data-i18n-alt="chartCriteriaAlt">
    <table>
      <caption data-i18n="scoreTableCaption">Estatísticas do PDE Score</caption>
      <thead><tr><th>Medida</th><th>Pré</th><th>Pós</th></tr></thead>
      <tbody>
        <tr><td>Média</td><td>{{pre_mean}}</td><td>{{post_mean}}</td></tr>
        <tr><td>Mediana</td><td>{{pre_median}}</td><td>{{post_median}}</td></tr>
        <tr><td>IQR</td><td>{{pre_iqr}}</td><td>{{post_iqr}}</td></tr>
      </tbody>
    </table>
    <table>
      <caption data-i18n="pairedScoreTableCaption">Comparação pareada do PDE Score</caption>
      <thead><tr><th>Medida pareada</th><th>Resultado</th></tr></thead>
      <tbody>
        <tr><td>Aumentos / reduções / iguais</td><td>{{increased}} / {{decreased}} / {{unchanged}}</td></tr>
        <tr><td>W+ / W−</td><td>{{w_plus}} / {{w_minus}}</td></tr>
        <tr><td>p exato de Wilcoxon bicaudal</td><td>{{wilcoxon_p}}</td></tr>
        <tr><td>Correlação bisserial de postos</td><td>{{rank_biserial}}</td></tr>
      </tbody>
    </table>
  </article>
</div>

<div class="pvalue-note">
  <p data-i18n-template="result-change-note">Dos {pairs} pares, {increased} tiveram aumento, {decreased} redução e {unchanged} não mudaram no PDE Score. A mediana passou de {preMedian} para {postMedian}.</p>
  <p data-i18n-template="pvalue-explanation">O p-value é interpretado sob a hipótese nula; com α={alpha}, um valor abaixo de α leva à rejeição de H0, sem provar H1.</p>
  <p data-i18n-template="pvalue-result">O p-value exato de McNemar foi {mcnemar}; o de Wilcoxon foi {wilcoxon}. A interpretação deve considerar o tamanho das diferenças e os limites do desenho observacional.</p>
</div>

<div class="result-table-grid">
  <article class="result-table-card">
    <h3 data-i18n="criteriaFrequency">Frequência dos critérios</h3>
    {{criteria_table}}
  </article>
  <article class="result-table-card">
    <h3 data-i18n="transitions">Transições observadas em D1</h3>
    {{transition_table}}
  </article>
</div>

<div class="topic-coverage">
  <h3 data-i18n="vocabularyCoverage">Cobertura dos tópicos de busca</h3>
  <p data-i18n-template="vocabulary-coverage">A busca usa {topics} tópicos de IA/ML. Eles servem para descoberta, não como prova automática de escopo técnico.</p>
  {{topic_table}}
</div>
:::
:::

::: {.editorial-band .limits-band #limites}
::: {.section-inner}
<p class="section-eyebrow" data-i18n="limitsEyebrow">04 · LIMITES DA CONCLUSÃO</p>
<h2 data-i18n="limitsHeading">Mais documentação observada não prova o que o sistema faz</h2>
<p class="section-intro" data-i18n="resultLimitations">A comparação descreve diferenças entre dois períodos. Ela não demonstra que o GDPR, sozinho, causou essas diferenças, nem que um documento corresponda às práticas reais do projeto.</p>

<div class="limits-grid" data-i18n="limitationsGrid">
  <article><h3>Documentos públicos</h3><p>A análise depende do que estava versionado e dos tipos de arquivo reconhecidos pelo protocolo.</p></article>
  <article><h3>Amostra selecionada</h3><p>Filtros de atividade, popularidade e licença definem o conjunto; os resultados não representam todos os projetos de IA/ML.</p></article>
  <article><h3>Sem auditoria de conformidade</h3><p>O estudo mede evidência documental. Não determina cumprimento ou violação de leis.</p></article>
</div>
:::
:::

::: {.editorial-band .data-band #dados-e-reproducao}
::: {.section-inner}
<p class="section-eyebrow" data-i18n="dataEyebrow">05 · DADOS E REPRODUÇÃO</p>
<h2 data-i18n="dataHeading">Consulte os arquivos e reproduza a análise</h2>
<p class="section-intro" data-i18n="dataIntro">A amostra, as evidências e os resultados estatísticos estão versionados junto ao código. O fluxo completo começa com uma nova seleção e coleta; a análise offline usa a coleta já concluída.</p>

<div class="data-grid">
  <article class="data-card">
    <h3 data-i18n="dataFilesHeading">Dados e evidências</h3>
    <p data-i18n="inspectionIntro">Os registros detalhados não são repetidos nesta página. Consulte os arquivos versionados da amostra, documentos, classificações e evidências.</p>
    <ul class="artifact-links">
      <li><a href="{{sample_path}}" data-i18n="filePublishedSample">Amostra publicada</a></li>
      <li><a href="{{output_root}}/tables/analyzed_sample.csv" data-i18n="fileAnalyzedSample">Amostra final analisada</a></li>
      <li><a href="{{output_root}}/tables/analyzed_dataset.csv" data-i18n="fileAnalyzedDataset">Dataset da amostra final analisada</a></li>
      <li><a href="{{output_root}}/tables/final_privacy_gdpr_dataset.csv" data-i18n="fileFullDataset">Dataset completo para rastreabilidade</a></li>
      <li><a href="{{output_root}}/tables/positive_evidence.csv" data-i18n="filePositiveEvidence">Evidências positivas</a></li>
      <li><a href="{{output_root}}/tables/sample_used.csv" data-i18n="fileInitialSample">Seleção inicial desta execução</a></li>
      <li><a href="{{raw_path}}" data-i18n="fileRawJsonl">Checkpoint bruto JSONL</a></li>
      <li><a href="{{output_root}}/metadata/statistics.json" data-i18n="fileStatistics">Estatísticas da execução</a></li>
      <li><a href="{{output_root}}/metadata/manifest.json" data-i18n="fileManifest">Manifesto da execução</a></li>
      <li><a href="{{output_root}}/reports/privacy_documentation_experiment_gdpr.md" data-i18n="fileReport">Relatório do experimento</a></li>
      <li><a href="{{output_root}}/reports/statistical_results.md" data-i18n="fileStatisticalReport">Relatório estatístico</a></li>
      <li><a href="inputs/reference/ai_ml_topics_used.csv" data-i18n="fileTopics">Vocabulário de tópicos configurado</a></li>
    </ul>
    <p data-i18n-template="selection-manifest">{{manifest_link}}</p>
  </article>

  <article class="data-card">
    <h3 data-i18n="reproduction">Código e reprodução</h3>
    <p data-i18n="reproductionIntro">O README descreve requisitos, comandos, etapas do pipeline e arquivos produzidos. O comando completo inicia uma nova seleção e coleta; a análise offline usa uma coleta já concluída.</p>
    <p><a class="text-link" href="https://github.com/diegopn/github-ai-ml-privacy-documentation-gdpr/blob/main/README.md" data-i18n="readmeLink">Ler o README e as instruções de reprodução</a></p>

    <details class="reproduction-details">
      <summary data-i18n="reproductionCommands">Comandos do pipeline</summary>
      <h4 data-i18n="completePipeline">Pipeline completo</h4>
      <p data-i18n="completePipelineIntro">Para executar tudo do zero — nova seleção, coleta, análise e site:</p>
      ~~~bash
      export GITHUB_TOKEN="seu-token"
      Rscript main.R --run
      ~~~

      <h4 data-i18n="newSample">Nova amostra e snapshots</h4>
      <p data-i18n="newSampleIntro">Para criar uma nova amostra e coletar os snapshots históricos:</p>
      ~~~bash
      Rscript main.R --select
      ~~~

      <h4 data-i18n="offlineAnalysis">Análise offline</h4>
      <p data-i18n="analyzeIntro">Após concluir a coleta, execute a análise offline e gere o site:</p>
      ~~~bash
      Rscript main.R --analyze
      ~~~

      <p data-i18n="stagedModeNote">O modo --analyze exige a coleta completa da amostra atual. O pipeline oferece --run, --select, --analyze e --help.</p>
      <p data-i18n="helpIntro">Para consultar a ajuda do pipeline:</p>
      ~~~bash
      Rscript main.R --help
      ~~~
    </details>

    <details class="reproduction-details">
      <summary data-i18n="reproductionRequirements">Requisitos e estado</summary>
      <div data-i18n="requirementsList">R, pacotes do projeto, Quarto e curl são necessários conforme a etapa; GITHUB_TOKEN só é necessário para novas chamadas à API.</div>
      <p data-i18n="statusText">main.R informa o progresso das etapas e registra o estado da execução em outputs/metadata/run_status.json.</p>
      <p data-i18n="artifactsIntro">O repositório mantém a amostra final analisada, registros de rastreabilidade, checkpoint bruto, dataset, evidências, estatísticas, gráficos e relatórios.</p>
    </details>

    <p class="repository-link"><a class="text-link" href="https://github.com/diegopn/github-ai-ml-privacy-documentation-gdpr" data-i18n="repositoryLink">Abrir o repositório da pesquisa</a></p>
  </article>
</div>
:::
:::

::: {.editorial-band .sources-band #fontes}
::: {.section-inner}
<p class="section-eyebrow" data-i18n="sourcesEyebrow">06 · FONTES</p>
<h2 data-i18n="sourcesHeading">O que sustenta a busca e a análise</h2>
<p class="section-intro" data-i18n="sourcesIntro">A bibliografia distingue proveniência histórica de alguns termos, apoio conceitual, marco temporal e métodos estatísticos. As decisões de composição da lista e de operacionalização pertencem ao protocolo.</p>
<div class="source-content" data-i18n="referencesText">
  <p>A proveniência documentada no projeto separa a origem de algumas etiquetas, o apoio conceitual e as referências metodológicas.</p>
  <p>Openja et al. enumeram doze etiquetas; Gonzalez, Zimmermann e Nagappan citam natural-language-processing como exemplo. As demais escolhas — nlp e dez termos — são decisões deste protocolo.</p>
  <p>Kumar, Vaswani et al., Feuerriegel et al., Ho et al., Lewis et al. e Wang et al. apoiam a interpretação conceitual de termos de IA/ML, mas não forneceram a lista de busca. O artigo 99(2) do Regulamento (UE) 2016/679 estabelece a data de aplicação da GDPR; McNemar, Wilcoxon e Efron apoiam os métodos estatísticos usados. C1–C7 e o PDE Score são operacionalizações do protocolo.</p>
  <p><a href="inputs/reference/literature_methods.md">Ler a bibliografia e a proveniência metodológica</a></p>
</div>
:::
:::

<script src="site/site.js"></script>
