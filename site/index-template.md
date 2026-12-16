---
title: "Documentação de Privacidade em Projetos Open Source de IA/ML no GitHub: Comparação Antes e Após o Início da Aplicação da GDPR"
title-prefix: ""
subtitle: "Documentação pública de projetos observada em dois snapshots históricos"
---

{{site_data}}

```{=html}
<section id="inicio" class="research-case-hero">
  <div class="container research-case-hero-grid">
    <div class="research-case-copy">
      <p class="section-index" data-i18n="heroEyebrow">PESQUISA · ESTUDO CONCLUÍDO</p>
      <h1 data-i18n="heroTitle">Documentação de Privacidade em Projetos Open Source de IA/ML no GitHub: <span class="hero-subtitle">Comparação Antes e Após o Início da Aplicação da GDPR</span></h1>
      <p class="lead" data-i18n="heroDescription">Comparei a documentação pública dos mesmos projetos em dois snapshots históricos. A pergunta é o que ficou registrado nos arquivos versionados, não se o software aplicava essas práticas.</p>
      <p class="research-case-status research-case-status--published">
        <span class="research-status-dot" aria-hidden="true"></span>
        <span data-i18n-template="hero-status">Comparação concluída · {pairs} pares completos</span>
      </p>
    </div>

    <figure class="research-case-art">
      <img src="site/research-documentation-featured.svg" width="900" height="620" alt="Cada repositório aparece em dois snapshots históricos, e os documentos são observados por sete critérios de privacidade." data-i18n-alt="heroVisualAlt">
      <figcaption data-i18n="heroVisualCaption">Os mesmos projetos, observados antes e depois do início de vigência do GDPR.</figcaption>
    </figure>
  </div>

  <div class="container">
    <dl class="research-case-facts">
      <div>
        <dt data-i18n="summarySampleLabel">Amostra analisada</dt>
        <dd data-i18n-template="summary-sample">{pairs} repositórios com os dois snapshots íntegros</dd>
      </div>
      <div>
        <dt data-i18n="summaryPeriodLabel">Períodos</dt>
        <dd data-i18n-template="summary-periods">Até {preDate} e até {postDate}</dd>
      </div>
      <div>
        <dt data-i18n="summaryFindingLabel">Achado principal</dt>
        <dd data-i18n-template="summary-finding">{postD1} de {pairs} registravam evidência no snapshot mais recente</dd>
      </div>
    </dl>
  </div>
</section>

<section id="pergunta" class="catalog-section research-case-section">
  <div class="container research-case-reading">
    <p class="section-index" data-i18n="questionEyebrow">01 · A pergunta</p>
    <div class="research-section-heading">
      <h2 data-i18n="questionHeading">O que um repositório deixa escrito sobre privacidade?</h2>
      <p data-i18n="questionIntro">Documentos como README, políticas e materiais relacionados podem tornar visíveis as escolhas de um projeto. O estudo compara arquivos públicos versionados, pois eles permitem observar o que cada repositório registrou em momentos diferentes.</p>
    </div>

    <div class="research-case-explainer">
      <div>
        <h3 data-i18n="pairedComparisonHeading">Uma comparação pareada</h3>
        <p data-i18n="pairedComparisonText">Cada repositório é comparado consigo mesmo. Assim, a análise acompanha a mudança nos mesmos projetos em vez de comparar dois grupos diferentes.</p>
      </div>
      <div>
        <h3 data-i18n="documentMeasureHeading">Uma medida documental</h3>
        <p data-i18n="documentMeasureText">O protocolo identifica evidências textuais contextualizadas. Ele não executa o código, entrevista equipes ou verifica a operação do sistema.</p>
      </div>
    </div>

    <div class="research-question-grid research-question-grid--two">
      <article class="research-question">
        <p class="research-question-index" data-i18n="rq1Label">RQ1 · PRESENÇA</p>
        <h3 data-i18n="rq1Heading">A documentação contextualizada aparece em mais repositórios no segundo snapshot?</h3>
        <p data-i18n="rq1Description">O indicador D1 registra presença de evidência de privacidade nos documentos analisados.</p>
        <p class="hypothesis" data-i18n="rq1Hypothesis"><strong>H0:</strong> não há diferença entre os períodos. <strong>H1:</strong> há diferença.</p>
      </article>
      <article class="research-question">
        <p class="research-question-index" data-i18n="rq2Label">RQ2 · ABRANGÊNCIA</p>
        <h3 data-i18n="rq2Heading">Os documentos passam a cobrir mais critérios de privacidade?</h3>
        <p data-i18n="rq2Description">O PDE Score reúne as evidências encontradas em sete critérios definidos pelo protocolo.</p>
        <p class="hypothesis" data-i18n="rq2Hypothesis"><strong>H0:</strong> não há diferença entre os períodos. <strong>H1:</strong> há diferença.</p>
      </article>
    </div>

    <div class="research-case-note research-case-note--caution">
      <strong data-i18n="twoSidedNoteTitle">Testes bicaudais</strong>
      <p data-i18n="twoSidedNote">Os dois testes consideram tanto aumento quanto redução.</p>
    </div>
  </div>
</section>

<section id="metodo" class="catalog-section catalog-section--soft research-case-section">
  <div class="container research-case-reading">
    <p class="section-index" data-i18n="methodEyebrow">02 · O método</p>
    <div class="research-section-heading">
      <h2 data-i18n="methodHeading">Dos tópicos de IA/ML a dois registros históricos comparáveis</h2>
      <p data-i18n="methodIntro">O procedimento deixa explícitos os filtros, as datas de corte e o motivo de cada exclusão para que a amostra final possa ser entendida e reproduzida.</p>
    </div>

    <ol class="research-case-flow" data-i18n-aria-label="flowAriaLabel">
      <li>
        <span>01</span>
        <h3 data-i18n="flowDiscoveryHeading">Descobrir</h3>
        <p data-i18n-template="flow-discovery">Buscar repositórios públicos associados a {topics} tópicos de IA/ML; particionar as consultas que excedem {searchLimit} resultados.</p>
      </li>
      <li>
        <span>02</span>
        <h3 data-i18n="flowSelectionHeading">Selecionar</h3>
        <p data-i18n-template="flow-selection">Aplicar os critérios do protocolo e congelar a amostra: {selected} selecionados, {excluded} par incompleto excluído.</p>
      </li>
      <li>
        <span>03</span>
        <h3 data-i18n="flowSnapshotsHeading">Recuperar os snapshots</h3>
        <p data-i18n-template="flow-snapshots">Obter a última versão até {preDate} e até {postDate} para cada projeto elegível.</p>
      </li>
      <li>
        <span>04</span>
        <h3 data-i18n="flowAnalysisHeading">Classificar e comparar</h3>
        <p data-i18n-template="flow-analysis">Identificar D1 e C1–C7 em cada snapshot, comparar os pares e guardar os resultados, relatórios e artefatos.</p>
      </li>
    </ol>

    <div class="research-sample-note">
      <strong data-i18n="sampleFlowTitle">Da seleção à análise</strong>
      <span data-i18n-template="sample-selected">{selected} repositórios selecionados</span>
      <span data-i18n-template="sample-excluded">{excluded} par incompleto excluído</span>
      <span data-i18n-template="sample-analyzed">{pairs} pares analisados</span>
    </div>

    <div class="research-case-note">
      <strong data-i18n="completePairsWhyTitle">Por que pares completos?</strong>
      <p data-i18n="completePairsWhyText">Sem os dois snapshots íntegros, não é possível observar a mudança daquele mesmo projeto. Por isso, o par incompleto não entra nos testes pareados.</p>
    </div>

    <div class="method-visual-grid">
        <article class="method-card">
          <h3 data-i18n="design">Desenho</h3>
          <p data-i18n-template="design-text">O estudo compara os mesmos repositórios em dois snapshots históricos: até {preDate} e até {postDate}. A unidade de análise é o repositório público de IA/ML.</p>
          <figure class="method-figure">
            <svg class="method-figure-svg" viewBox="0 0 520 164" aria-hidden="true" focusable="false">
              <g class="diagram-lines" fill="none" stroke-width="2">
                <path d="M260 54v23H126v19 M260 77h134v19"/>
              </g>
              <g class="diagram-box">
                <rect x="223" y="8" width="74" height="46" rx="7"/>
                <rect x="92" y="96" width="68" height="60" rx="6"/>
                <rect x="360" y="96" width="68" height="60" rx="6"/>
              </g>
              <g class="diagram-icon" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M240 25h15l5 5h20v15h-40z"/>
                <path d="M109 107h21l12 12v25h-33z M130 107v12h12 M116 127h19 M116 135h14"/>
                <path d="M377 107h21l12 12v25h-33z M398 107v12h12 M384 127h19 M384 135h14"/>
              </g>
              <g class="diagram-dot"><circle cx="260" cy="77" r="4"/><circle cx="126" cy="96" r="4"/><circle cx="394" cy="96" r="4"/></g>
            </svg>
            <figcaption>
              <strong class="method-figure-label" data-i18n="designVisualRepository">Mesmo repositório</strong>
              <div class="method-figure-pair">
                <div><strong data-i18n="designVisualPre">Snapshot pré-GDPR</strong><small data-i18n-template="chart-pre-label">Até {preDate}</small></div>
                <div><strong data-i18n="designVisualPost">Snapshot pós-GDPR</strong><small data-i18n-template="chart-post-label">Até {postDate}</small></div>
              </div>
            </figcaption>
          </figure>
        </article>
        <article class="method-card">
          <h3 data-i18n="statistics">Estatística</h3>
          <p data-i18n-template="statistics-text">McNemar exato para D1 e Wilcoxon pareado exato para o PDE Score, com α={alpha}.</p>
          <p class="method-footnote" data-i18n="statisticsDetail">O teste de Wilcoxon exclui diferenças zero e usa postos médios em empates. Os testes são bicaudais.</p>
          <figure class="method-figure">
            <svg class="method-figure-svg" viewBox="0 0 520 164" aria-hidden="true" focusable="false">
              <g class="diagram-box">
                <rect x="12" y="8" width="496" height="65" rx="7"/>
                <rect x="12" y="89" width="496" height="65" rx="7"/>
              </g>
              <g class="diagram-text" font-size="15" font-weight="600" text-anchor="middle">
                <text x="52" y="46">D1</text><text x="52" y="127">PDE</text>
                <text x="125" y="46">0</text><text x="169" y="46">1</text>
                <text x="111" y="127">0</text><text x="137" y="127">1</text><text x="163" y="127">2</text><text x="189" y="127">3</text>
                <text x="215" y="127">4</text><text x="241" y="127">5</text><text x="267" y="127">6</text><text x="293" y="127">7</text>
                <text x="423" y="46">McNemar</text><text x="423" y="127">Wilcoxon</text>
              </g>
              <g class="diagram-lines" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="108" y="20" width="34" height="37" rx="5"/><rect x="152" y="20" width="34" height="37" rx="5"/>
                <path d="M111 136h182 M111 133v6 M137 133v6 M163 133v6 M189 133v6 M215 133v6 M241 133v6 M267 133v6 M293 133v6"/>
                <path d="M205 40h119l-8-7m8 7-8 7 M312 121h34l-8-7m8 7-8 7"/>
                <rect x="356" y="20" width="134" height="37" rx="5"/><rect x="356" y="101" width="134" height="37" rx="5"/>
              </g>
            </svg>
            <figcaption data-i18n="statisticsVisualCaption">Cada teste compara os valores dos mesmos repositórios nos dois períodos.</figcaption>
          </figure>
        </article>
    </div>

    <details class="method-details-disclosure">
      <summary data-i18n="methodDetailsSummary">Detalhes do protocolo e da análise</summary>
      <div class="method-details">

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

      </div>
    </details>
  </div>
</section>

<section id="resultados" class="catalog-section research-case-section research-results-section">
  <div class="container research-case-reading">
    <p class="section-index" data-i18n="resultsEyebrow">03 · O que apareceu</p>
    <div class="research-section-heading">
      <h2 data-i18n="resultsHeading">A documentação ficou mais visível, mas continuou rara na amostra</h2>
      <p data-i18n-template="results-lead">O indicador D1 apareceu em {preD1} repositórios antes e em {postD1} depois. Entre os mesmos {pairs} pares completos, a proporção final foi de {postProportion}.</p>
    </div>

    <div class="research-results-grid">
      <figure class="research-chart">
        <figcaption>
          <span class="meta-label" data-i18n="documentaryPresence">RQ1 · PRESENÇA DOCUMENTAL</span>
          <strong data-i18n="d1ChartTitle">Repositórios com evidência D1</strong>
          <small data-i18n-template="d1ChartCaption">Contagem e proporção entre os mesmos {pairs} projetos.</small>
        </figcaption>
        <div class="research-bar-chart" role="list" data-i18n-aria-label="d1ChartAlt">
          <div class="research-bar-row" role="listitem">
            <span data-i18n-template="chart-pre-label">Até {preDate}</span>
            <div class="research-bar-track" aria-hidden="true"><i class="research-bar research-bar--pre" data-chart-bar="d1-pre"></i></div>
            <strong data-i18n-template="chart-pre-value">{preD1} · {preProportion}</strong>
          </div>
          <div class="research-bar-row" role="listitem">
            <span data-i18n-template="chart-post-label">Até {postDate}</span>
            <div class="research-bar-track" aria-hidden="true"><i class="research-bar research-bar--post" data-chart-bar="d1-post"></i></div>
            <strong data-i18n-template="chart-post-value">{postD1} · {postProportion}</strong>
          </div>
        </div>
        <div class="research-chart-note">
          <strong data-i18n="pairChangesTitle">Como os pares mudaram</strong>
          <span data-i18n-template="pair-gains">{gains} passaram a apresentar evidência</span>
          <span data-i18n-template="pair-losses">{losses} deixaram de apresentar</span>
          <span data-i18n-template="pair-stable">{bothD1} já tinham evidência nos dois períodos</span>
        </div>
      </figure>

      <figure class="research-chart">
        <figcaption>
          <span class="meta-label" data-i18n="pdeScore">RQ2 · VARIAÇÃO NO PDE SCORE</span>
          <strong data-i18n="scoreChangeTitle">Em quantos pares o escore mudou?</strong>
          <small data-i18n="scoreChangeCaption">Direção da diferença entre os dois snapshots.</small>
        </figcaption>
        <div class="research-outcome-chart" role="list" data-i18n-aria-label="scoreChartAlt">
          <div class="research-outcome-row" role="listitem">
            <span data-i18n="scoreUnchangedLabel">Sem mudança</span>
            <div class="research-bar-track" aria-hidden="true"><i class="research-bar research-bar--unchanged" data-chart-bar="score-unchanged"></i></div>
            <strong data-score-value="unchanged">—</strong>
          </div>
          <div class="research-outcome-row" role="listitem">
            <span data-i18n="scoreIncreasedLabel">Aumentou</span>
            <div class="research-bar-track" aria-hidden="true"><i class="research-bar research-bar--post" data-chart-bar="score-increased"></i></div>
            <strong data-score-value="increased">—</strong>
          </div>
          <div class="research-outcome-row" role="listitem">
            <span data-i18n="scoreDecreasedLabel">Diminuiu</span>
            <div class="research-bar-track" aria-hidden="true"><i class="research-bar research-bar--decline" data-chart-bar="score-decreased"></i></div>
            <strong data-score-value="decreased">—</strong>
          </div>
        </div>
        <div class="research-score-summary">
          <div><span data-i18n="meanBeforeLabel">Média antes</span><strong data-i18n-template="score-mean-before">{preScore}</strong></div>
          <div><span data-i18n="meanAfterLabel">Média depois</span><strong data-i18n-template="score-mean-after">{postScore}</strong></div>
          <div><span data-i18n="medianBothLabel">Medianas antes / depois</span><strong data-i18n-template="score-median">{preMedian} / {postMedian}</strong></div>
        </div>
      </figure>
    </div>

    <p class="research-stat-note" data-i18n-template="pvalue-summary">Os testes pareados encontraram diferenças estatísticas nas medidas observadas (McNemar exato: p={mcnemar}; Wilcoxon exato: p={wilcoxon}). Isso não significa que a maioria passou a documentar privacidade nem demonstra causalidade.</p>

    <figure class="research-chart research-criteria-chart">
      <figcaption>
        <span class="meta-label" data-i18n="criteriaEyebrow">SETE CRITÉRIOS · C1–C7</span>
        <strong data-i18n="criteriaChartTitle">Que aspectos aparecem nos documentos?</strong>
        <small data-i18n="criteriaChartCaption">Número de repositórios por critério; cada par apresenta antes / depois.</small>
      </figcaption>
      <div class="research-criteria-rows" data-chart-criteria role="list" data-i18n-aria-label="criteriaChartAlt"></div>
      <div class="research-chart-legend">
        <span><i class="research-bar research-bar--pre" aria-hidden="true"></i><span data-i18n-template="chart-pre-legend">Até {preDate}</span></span>
        <span><i class="research-bar research-bar--post" aria-hidden="true"></i><span data-i18n-template="chart-post-legend">Até {postDate}</span></span>
      </div>
    </figure>

    <div class="research-case-explainer research-case-explainer--three">
      <div>
        <h3 data-i18n="d1DefinitionHeading">D1 · Presença</h3>
        <p data-i18n="d1DefinitionText">Registra se há evidência contextualizada de privacidade nos arquivos avaliados.</p>
      </div>
      <div>
        <h3 data-i18n="criteriaDefinitionHeading">C1–C7 · Abrangência</h3>
        <p data-i18n="criteriaDefinitionText">Dados pessoais, finalidade, base legal, direitos, retenção, compartilhamento e proteção.</p>
      </div>
      <div>
        <h3 data-i18n="scoreDefinitionHeading">PDE Score · Síntese</h3>
        <p data-i18n="scoreDefinitionText">Resume quantos dos sete critérios aparecem na documentação de cada snapshot.</p>
      </div>
    </div>

    <details class="result-details">
      <summary data-i18n="resultsDetailsSummary">Ver tabelas estatísticas, transições e tópicos da amostra</summary>
      <div class="result-table-grid">
        <article class="result-table-card">
          <h3 data-i18n="d1TableCaption">Medidas de presença documental</h3>
          <table>
            <thead><tr><th data-i18n="tableMeasure">Medida</th><th data-i18n="tableResult">Resultado</th></tr></thead>
            <tbody>
              <tr><td data-i18n="tablePreD1">D1 pré-GDPR</td><td>{{pre_d1}} ({{pre_proportion}})</td></tr>
              <tr><td data-i18n="tablePostD1">D1 pós-GDPR</td><td>{{post_d1}} ({{post_proportion}})</td></tr>
              <tr><td data-i18n="tableTransition10">Pré 1 → pós 0</td><td>{{losses}}</td></tr>
              <tr><td data-i18n="tableTransition01">Pré 0 → pós 1</td><td>{{gains}}</td></tr>
              <tr><td data-i18n="tableMcNemar">p exato de McNemar bicaudal</td><td>{{mcnemar_p}}</td></tr>
            </tbody>
          </table>
        </article>
        <article class="result-table-card">
          <h3 data-i18n="criteriaFrequency">Frequência dos critérios</h3>
          <div data-criteria-table>{{criteria_table}}</div>
        </article>
        <article class="result-table-card">
          <h3 data-i18n="transitions">Transições observadas em D1</h3>
          {{transition_table}}
        </article>
        <article class="result-table-card">
          <h3 data-i18n="pairedScoreTableCaption">Comparação pareada do PDE Score</h3>
          <table>
            <thead><tr><th data-i18n="tableMeasure">Medida</th><th data-i18n="tableResult">Resultado</th></tr></thead>
            <tbody>
              <tr><td data-i18n="tableChanges">Aumentos / reduções / iguais</td><td>{{increased}} / {{decreased}} / {{unchanged}}</td></tr>
              <tr><td data-i18n="tableW">W+ / W−</td><td>{{w_plus}} / {{w_minus}}</td></tr>
              <tr><td data-i18n="tableWilcoxon">p exato de Wilcoxon bicaudal</td><td>{{wilcoxon_p}}</td></tr>
              <tr><td data-i18n="tableRankBiserial">Correlação bisserial de postos</td><td>{{rank_biserial}}</td></tr>
            </tbody>
          </table>
        </article>
      </div>
      <div class="topic-coverage">
        <h3 data-i18n="vocabularyCoverage">Cobertura dos tópicos de busca</h3>
        <p data-i18n-template="vocabulary-coverage">A busca usa {topics} tópicos de IA/ML. Eles servem para descoberta, não como prova automática de escopo técnico.</p>
        {{topic_table}}
      </div>
      <div class="result-method-notes">
        <p data-i18n-template="main-result">Na amostra final analisada, {preD1} de {pairs} repositórios apresentaram evidência documental de privacidade no período pré-GDPR. No período pós-GDPR, foram {postD1}. O teste exato de McNemar bicaudal resultou em {mcnemar}.</p>
        <p data-i18n-template="score-result">O PDE Score médio passou de {preScore} para {postScore}. O teste exato de Wilcoxon pareado resultou em {wilcoxon}.</p>
        <p data-i18n-template="pvalue-explanation">O p-value é interpretado sob a hipótese nula; com α={alpha}, um valor abaixo de α leva à rejeição de H0, sem provar H1.</p>
        <p data-i18n-template="pvalue-result">O p-value exato de McNemar foi {mcnemar}; o de Wilcoxon foi {wilcoxon}. A interpretação deve considerar o tamanho das diferenças e os limites do desenho observacional.</p>
      </div>
    </details>
  </div>
</section>

<section id="limites" class="catalog-section catalog-section--soft research-case-section">
  <div class="container research-case-reading">
    <p class="section-index" data-i18n="limitsEyebrow">04 · Limites da conclusão</p>
    <div class="research-section-heading">
      <h2 data-i18n="limitsHeading">Mais documentação observada não prova o que o sistema faz</h2>
      <p data-i18n="resultLimitations">A comparação descreve diferenças entre dois períodos. Ela não mostra que o GDPR, sozinho, causou essas diferenças, nem que um documento corresponde às práticas reais do projeto.</p>
    </div>
    <div class="research-limit-grid" data-i18n="limitationsGrid">
      <div><strong>Documentos públicos</strong><p>A análise depende do que estava versionado e dos tipos de arquivo reconhecidos pelo protocolo.</p></div>
      <div><strong>Amostra selecionada</strong><p>Os filtros de atividade, popularidade e licença definem o conjunto; os números não representam todos os projetos de IA/ML.</p></div>
      <div><strong>Sem auditoria de conformidade</strong><p>O estudo mede evidência documental. Não determina cumprimento ou violação de leis.</p></div>
    </div>
    <div class="research-resource-links">
      <a class="text-link" href="https://github.com/diegopn/github-ai-ml-privacy-documentation-gdpr" data-i18n="repositoryLink">Repositório, protocolo e artefatos</a>
      <a class="text-link" href="https://diegopn.github.io/github-ai-ml-privacy-documentation-gdpr/" data-i18n="publishedStudyLink">Abrir a publicação do estudo</a>
      <a class="text-link" href="https://diegopn.github.io/pesquisa/conversas-privacidade-ia-ml/" data-i18n="ongoingResearchLink">Ver a pesquisa em andamento</a>
    </div>
  </div>
</section>

<section id="dados-e-reproducao" class="catalog-section research-case-section data-reproduction-section">
  <div class="container research-case-reading">
    <p class="section-index" data-i18n="dataEyebrow">05 · Dados e reprodução</p>
    <div class="research-section-heading">
      <h2 data-i18n="dataHeading">Inspecione os arquivos e reproduza a análise</h2>
      <p data-i18n="dataIntro">A amostra, as evidências e os resultados estatísticos são versionados junto com o código. A execução completa inicia nova seleção e coleta; a análise offline usa a coleta concluída.</p>
    </div>

    <div class="data-grid">
      <article class="data-card">
        <h3 data-i18n="dataFilesHeading">Dados e evidências</h3>
        <p data-i18n="inspectionIntro">Os registros detalhados não são repetidos nesta página. A amostra analisada, os documentos, as classificações, as evidências e os metadados permanecem disponíveis nos arquivos versionados:</p>
        <div data-i18n="dataLinksList"><ul><li><a href="outputs/tables/analyzed_dataset.csv">Dataset final analisado</a></li><li><a href="outputs/tables/analyzed_sample.csv">Amostra final analisada</a></li><li><a href="outputs/tables/positive_evidence.csv">Evidências positivas</a></li><li><a href="outputs/metadata/manifest.json">Manifesto da execução</a></li></ul></div>
        <p data-i18n-template="selection-manifest">O manifesto das consultas desta execução está disponível nos artefatos.</p>
      </article>

      <article class="data-card">
        <h3 data-i18n="reproductionHeading">Código e reprodução</h3>
        <p data-i18n="reproductionIntro">O README descreve requisitos, comandos, etapas do pipeline e arquivos produzidos. A execução completa inicia uma nova seleção e coleta; a análise offline usa a coleta concluída.</p>
        <p><a class="text-link" href="README.md" data-i18n="readmeLink">Ler o README e as instruções de reprodução</a></p>
        <details class="reproduction-details">
          <summary data-i18n="reproductionCommands">Comandos do pipeline</summary>
          <h4 data-i18n="completePipeline">Pipeline completo</h4>
          <p data-i18n="completePipelineIntro">Para executar tudo desde o início — nova amostra, coleta histórica, análise e geração do site:</p>
          <pre><code>Rscript main.R --run</code></pre>
          <h4 data-i18n="newSample">Nova amostra e snapshots</h4>
          <p data-i18n="newSampleIntro">Para criar uma nova amostra e coletar os snapshots históricos:</p>
          <pre><code>Rscript main.R --select</code></pre>
          <h4 data-i18n="offlineAnalysis">Análise offline</h4>
          <p data-i18n="analyzeIntro">Depois de --select, para analisar offline e gerar o site:</p>
          <pre><code>Rscript main.R --analyze</code></pre>
          <p data-i18n="stagedModeNote">--analyze exige a coleta completa da amostra atual, produzida por --select ou --run.</p>
          <h4 data-i18n="requirements">Requisitos e estado da execução</h4>
          <div data-i18n="requirementsList"><ul><li>R 4.6 ou superior;</li><li>pacotes R6, jsonlite e yaml para o pipeline;</li><li>knitr, rmarkdown e Quarto para renderizar o site;</li><li>curl para chamadas à API do GitHub;</li><li>GITHUB_TOKEN apenas quando for necessária uma nova coleta.</li></ul></div>
        </details>
        <p><a class="text-link" href="https://github.com/diegopn/github-ai-ml-privacy-documentation-gdpr" data-i18n="repositoryLink">Abrir o repositório da pesquisa</a></p>
      </article>
    </div>
  </div>
</section>

<section id="fontes" class="catalog-section catalog-section--soft research-case-section sources-section">
  <div class="container research-case-reading">
    <p class="section-index" data-i18n="sourcesEyebrow">06 · Fontes</p>
    <div class="research-section-heading">
      <h2 data-i18n="sourcesHeading">O que sustenta a busca e a análise</h2>
      <p data-i18n="sourcesIntro">A bibliografia distingue proveniência histórica de alguns termos, apoio conceitual, marco temporal e métodos estatísticos. As decisões de composição da lista e de operacionalização pertencem ao protocolo.</p>
    </div>
    <div class="source-content" data-i18n="referencesText">
      <p>A proveniência documentada no projeto separa a origem de algumas etiquetas, o apoio conceitual e as referências metodológicas.</p>
      <p>Openja et al. enumeram doze etiquetas; Gonzalez, Zimmermann e Nagappan citam natural-language-processing como exemplo. As demais escolhas — nlp e dez termos — são decisões deste protocolo.</p>
      <p>Kumar, Vaswani et al., Feuerriegel et al., Ho et al., Lewis et al. e Wang et al. apoiam a interpretação conceitual de termos de IA/ML, mas não forneceram a lista de busca. O artigo 99(2) do Regulamento (UE) 2016/679 estabelece a data de aplicação da GDPR; McNemar, Wilcoxon e Efron apoiam os métodos estatísticos usados. C1–C7 e o PDE Score são operacionalizações do protocolo.</p>
      <p><a href="inputs/reference/literature_methods.md">Ler a bibliografia e a proveniência metodológica</a></p>
    </div>
    <div class="bibliography">
      <h3 data-i18n="bibliographyHeading">Referências bibliográficas</h3>
      <ol>
      <li><span>SERPRO</span>. <a href="https://www.serpro.gov.br/lgpd/noticias/lgpd-versao-brasileira-gdpr-dados-pessoais">LGPD: a versão brasileira do regulamento europeu</a>. <cite>Portal de Notícias do Serpro, 2019.</cite></li>
      <li><span>G. M. Kapitsaki e M. Papoutsoglou</span>. <a href="https://doi.org/10.1016/j.jss.2025.112515">Evolution of repositories and privacy laws: Commit activities in the GDPR and CCPA era</a>. <cite>Journal of Systems and Software, vol. 230, art. 112515, 2025.</cite></li>
      <li><span>L. Franke, H. Liang, A. Brantly, J. C. Davis e C. Brown</span>. <a href="https://doi.org/10.1145/3639478.3643077">A first look at the General Data Protection Regulation (GDPR) in open-source software</a>. <cite>Proc. 2024 IEEE/ACM 46th Int. Conf. Software Engineering: Companion Proceedings, pp. 268–269, 2024.</cite></li>
      <li><span>E. D. Canedo et al.</span>. <a href="https://doi.org/10.1007/s00766-022-00382-8">Privacy requirements elicitation: A systematic literature review and perception analysis of IT practitioners</a>. <cite>Requirements Engineering, vol. 28, no. 2, pp. 177–194, 2023.</cite></li>
      <li><span>S. A. de Chaves e F. B. V. Benitti</span>. <a href="https://doi.org/10.1145/3555776.3577626">Privacy by Design in Software Engineering: An update of a systematic mapping study</a>. <cite>Proc. 38th ACM/SIGAPP Symposium on Applied Computing, pp. 1362–1369, 2023.</cite></li>
      <li><span>D. A. Cerqueira, R. M. de Mello, J. S. da Costa e G. H. Travassos</span>. <a href="https://doi.org/10.1007/s10664-025-10681-7">Experimental evaluation of a checklist-based inspection technique to verify the compliance of software systems with the Brazilian General Data Protection Law</a>. <cite>Empirical Software Engineering, vol. 30, no. 5, art. 122, 2025.</cite></li>
      <li><span>D. Gonzalez, T. Zimmermann e N. Nagappan</span>. <a href="https://doi.org/10.1145/3379597.3387473">The state of the ML-universe: 10 years of artificial intelligence and machine learning software development on GitHub</a>. <cite>Proc. 17th Int. Conf. on Mining Software Repositories, pp. 431–442, 2020.</cite></li>
      <li><span>M. Openja et al.</span>. <a href="https://doi.org/10.1145/3680463">An empirical study of testing machine learning in the wild</a>. <cite>ACM Transactions on Software Engineering and Methodology, vol. 34, no. 1, art. 7, pp. 1–63, 2025.</cite></li>
      <li><span>P. Kumar</span>. <a href="https://doi.org/10.1007/s10462-024-10888-y">Large language models (LLMs): Survey, technical frameworks, and future challenges</a>. <cite>Artificial Intelligence Review, vol. 57, art. 260, 2024.</cite></li>
      <li><span>A. Vaswani et al.</span>. <a href="https://papers.nips.cc/paper/2017/hash/3f5ee243547dee91fbd053c1c4a845aa-Abstract.html">Attention is all you need</a>. <cite>Advances in Neural Information Processing Systems, vol. 30, 2017.</cite></li>
      <li><span>S. Feuerriegel, J. Hartmann, C. Janiesch e P. Zschech</span>. <a href="https://doi.org/10.1007/s12599-023-00834-7">Generative AI</a>. <cite>Business &amp; Information Systems Engineering, vol. 66, pp. 111–126, 2024.</cite></li>
      <li><span>J. Ho, A. Jain e P. Abbeel</span>. <a href="https://proceedings.neurips.cc/paper/2020/hash/4c5bcfec8584af0d967f1ab10179ca4b-Abstract.html">Denoising diffusion probabilistic models</a>. <cite>Advances in Neural Information Processing Systems, vol. 33, pp. 6840–6851, 2020.</cite></li>
      <li><span>P. Lewis et al.</span>. <a href="https://proceedings.neurips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html">Retrieval-augmented generation for knowledge-intensive NLP tasks</a>. <cite>Advances in Neural Information Processing Systems, vol. 33, 2020.</cite></li>
      <li><span>L. Wang et al.</span>. <a href="https://doi.org/10.1007/s11704-024-40231-1">A survey on large language model based autonomous agents</a>. <cite>Frontiers of Computer Science, vol. 18, art. 186345, 2024.</cite></li>
      <li><span>D. P. do Nascimento</span>. <a href="https://github.com/diegopn/github-ai-ml-privacy-documentation-gdpr">GitHub AI/ML Privacy Documentation GDPR</a>. <cite>GitHub repository, 2026.</cite></li>
      <li><span>Q. McNemar</span>. <a href="https://doi.org/10.1007/BF02295996">Note on the sampling error of the difference between correlated proportions or percentages</a>. <cite>Psychometrika, vol. 12, no. 2, pp. 153–157, 1947.</cite></li>
      <li><span>F. Wilcoxon</span>. <a href="https://doi.org/10.2307/3001968">Individual comparisons by ranking methods</a>. <cite>Biometrics Bulletin, vol. 1, no. 6, pp. 80–83, 1945.</cite></li>
      </ol>
    </div>
  </div>
</section>

<script src="site/site.js"></script>
```
