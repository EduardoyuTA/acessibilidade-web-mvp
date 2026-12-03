import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  CHECKLIST,
  LEGACY_CHECKLIST_SIZE,
  QUESTIONS,
  checklistFor,
  STORAGE_KEY,
  CHECKLIST_CATEGORIES,
  computeAccessibilityMetrics,
  findingGain,
  projectFixPlan,
  ruleIdOf,
  parseRoute,
  routeFor,
  occurrenceMultiplier,
  loadStoredRecords,
  localizeFailureReason,
  localizeFinding,
  persistRecords,
  requestAnalysis,
  resolveEvaluationState,
  validateTargetUrl,
  warmUpApi
} from "../src/evaluation.mjs";
import { AUDIENCES, FIX_GUIDES, guideFor } from "../src/fixGuides.mjs";

const app = await readFile(new URL("../src/App.tsx", import.meta.url), "utf8");
const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const inspection = await readFile(
  new URL("../src/components/ManualInspection.tsx", import.meta.url),
  "utf8"
);
const css = await readFile(new URL("../src/styles.css", import.meta.url), "utf8");

test("uses the AcessoClaro identity in the document and interface", () => {
  assert.match(html, /<title>AcessoClaro \| MVP de acessibilidade web<\/title>/);
  assert.match(html, /<link rel="icon" type="image\/svg\+xml" href="\/favicon\.svg"\s*\/>/);
  assert.match(app, />AcessoClaro<\/a>/);
  assert.doesNotMatch(app, />Acessibilidade Web<\/a>/);
});

test("keeps structural labels and live status announcements", () => {
  assert.match(app, /aria-label="Navegação principal"/);
  assert.match(app, /aria-label="Etapas da avaliação"/);
  assert.match(app, /aria-live="polite"/);
  assert.match(app, /aria-busy="true"/);
});

test("keeps touch targets and mobile navigation rules", () => {
  assert.match(css, /min-height:\s*44px/);
  assert.match(css, /@media \(max-width: 720px\)/);
  assert.match(css, /grid-template-columns:\s*repeat\(3, minmax\(0, 1fr\)\)/);
});

test("CT01: validates public HTTP/HTTPS URLs and blocks invalid or private targets", () => {
  assert.equal(validateTargetUrl("").ok, false);
  assert.equal(validateTargetUrl("   ").ok, false);
  assert.equal(validateTargetUrl("ftp://example.com").ok, false);
  assert.equal(validateTargetUrl("https://user:pass@example.com").ok, false);

  const portResult = validateTargetUrl("https://example.com:8080/pagina");
  assert.equal(portResult.ok, false);
  assert.match(portResult.error, /portas públicas/i);

  for (const blocked of [
    "http://localhost:80",
    "http://127.0.0.1/teste",
    "http://0.0.0.0",
    "http://10.0.0.1",
    "http://192.168.1.10",
    "http://172.16.0.5",
    "http://169.254.169.254/latest/meta-data",
    "http://[::1]/",
    "http://servidor.local/painel",
    "http://intranet/portal"
  ]) {
    const res = validateTargetUrl(blocked);
    assert.equal(res.ok, false, `Expected ${blocked} to be rejected`);
    assert.match(res.error, /Endereços locais/i);
  }

  const valid = validateTargetUrl("  https://example.com/acessibilidade#topo  ");
  assert.equal(valid.ok, true);
  assert.equal(valid.href, "https://example.com/acessibilidade");
});

test("CT02, CT06 & CT07: resolves findings, empty scenario, and interruptions accurately", () => {
  const withFindings = resolveEvaluationState({
    id: "1",
    url: "https://example.com/",
    date: "2026-10-29T12:00:00.000Z",
    scenario: "findings",
    source: "simulation",
    answers: {}
  });
  assert.equal(withFindings.incomplete, false);
  assert.equal(withFindings.data.length, 3);
  assert.deepEqual(withFindings.availableFilters, ["Todos", "Crítico", "Sério"]);

  const emptyScenario = resolveEvaluationState({
    id: "2",
    url: "https://example.com/",
    date: "2026-10-29T12:00:00.000Z",
    scenario: "empty",
    source: "simulation",
    answers: {}
  });
  assert.equal(emptyScenario.incomplete, false);
  assert.equal(emptyScenario.data.length, 0);

  const timeoutScenario = resolveEvaluationState({
    id: "3",
    url: "https://example.com/",
    date: "2026-10-29T12:00:00.000Z",
    scenario: "timeout",
    source: "simulation",
    answers: {}
  });
  assert.equal(timeoutScenario.incomplete, true);
  assert.equal(timeoutScenario.data.length, 0);
  assert.match(timeoutScenario.reason, /Limite de tempo/i);

  const blockedScenario = resolveEvaluationState({
    id: "4",
    url: "https://example.com/",
    date: "2026-10-29T12:00:00.000Z",
    scenario: "blocked",
    source: "simulation",
    answers: {}
  });
  assert.equal(blockedScenario.incomplete, true);
  assert.match(blockedScenario.reason, /Redirecionamento/i);

  const realWithModerate = resolveEvaluationState({
    id: "5",
    url: "https://example.com/",
    date: "2026-10-29T12:00:00.000Z",
    scenario: "findings",
    source: "real",
    findings: [
      {
        title: "Região principal ausente",
        impact: "Moderado",
        rule: "landmark-one-main · wcag2a",
        element: "<html>",
        evidence: "Document does not have a main landmark",
        fix: "https://dequeuniversity.com/rules/axe/4.14/landmark-one-main",
        occurrences: 2
      }
    ],
    answers: {}
  });
  assert.equal(realWithModerate.data.length, 1);
  assert.deepEqual(realWithModerate.availableFilters, [
    "Todos",
    "Crítico",
    "Sério",
    "Moderado"
  ]);
});

test("CT03 & CT05: tracks checklist progress and pending items for partial evaluations", () => {
  const state = resolveEvaluationState({
    id: "1",
    url: "https://example.com/",
    date: "2026-10-29T12:00:00.000Z",
    scenario: "findings",
    checklistSize: QUESTIONS.length,
    answers: {
      0: { value: "Atende", note: "Teclado funciona em todos os links" },
      1: { value: "Não atende", note: "Sem outline no menu" },
      2: { value: "Não verificado", note: "A revisar" }
    }
  });
  assert.equal(state.count, 2);
  assert.equal(state.pending, QUESTIONS.length - 2);
});

test("expanded checklist keeps WCAG references and old evaluations keep 6 items", () => {
  assert.ok(CHECKLIST.length >= 12);
  for (const item of CHECKLIST) {
    assert.match(item.criterion, /^WCAG \d/);
    assert.ok(item.howTo.length > 20);
  }
  assert.deepEqual(QUESTIONS.slice(0, LEGACY_CHECKLIST_SIZE), [
    "Todos os controles podem ser usados somente pelo teclado?",
    "O foco permanece visível durante a navegação?",
    "A ordem de navegação acompanha o conteúdo?",
    "As alternativas textuais descrevem adequadamente as imagens?",
    "As instruções dos formulários são compreensíveis?",
    "O conteúdo permanece utilizável com ampliação de 200%?"
  ], "existing answers are stored by position");

  const allAnswered = Object.fromEntries(
    Array.from({ length: LEGACY_CHECKLIST_SIZE }, (_, i) => [i, { value: "Atende", note: "" }])
  );
  const legacy = {
    id: "old",
    url: "https://example.com/",
    date: "2026-10-01T12:00:00.000Z",
    scenario: "empty",
    source: "simulation",
    answers: allAnswered
  };
  assert.equal(checklistFor(legacy).length, LEGACY_CHECKLIST_SIZE);
  const legacyMetrics = computeAccessibilityMetrics(legacy);
  assert.equal(legacyMetrics.manualComplete, true, "a finished old evaluation stays finished");
  assert.equal(legacyMetrics.totalManual, LEGACY_CHECKLIST_SIZE);

  const current = { ...legacy, checklistSize: CHECKLIST.length };
  const currentMetrics = computeAccessibilityMetrics(current);
  assert.equal(currentMetrics.manualComplete, false);
  assert.equal(currentMetrics.pendingManual, CHECKLIST.length - LEGACY_CHECKLIST_SIZE);
  assert.equal(checklistFor(null).length, CHECKLIST.length);
});

test("CT04 & CT09: loads and persists records and preserves warning on storage failure", () => {
  const store = new Map();
  const mockStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, val) => store.set(key, val)
  };

  const sample = [
    {
      id: "abc",
      url: "https://example.com/",
      date: "2026-10-29T12:00:00.000Z",
      scenario: "findings",
      answers: { 0: { value: "Atende", note: "OK" } }
    }
  ];

  const saved = persistRecords(sample, mockStorage);
  assert.equal(saved.saved, true);
  assert.equal(saved.notice, "");

  const loaded = loadStoredRecords(mockStorage);
  assert.deepEqual(loaded.records, sample);
  assert.equal(loaded.notice, "");

  // Corrupted storage
  store.set(STORAGE_KEY, "{invalid-json");
  const corrupted = loadStoredRecords(mockStorage);
  assert.deepEqual(corrupted.records, []);
  assert.match(corrupted.notice, /Não foi possível recuperar o histórico local/);

  // Storage throwing QuotaExceededError (CT09)
  const failingStorage = {
    getItem: () => {
      throw new Error("SecurityError");
    },
    setItem: () => {
      throw new Error("QuotaExceededError");
    }
  };
  const failedSave = persistRecords(sample, failingStorage);
  assert.equal(failedSave.saved, false);
  assert.match(failedSave.notice, /Não foi possível salvar no navegador/);

  // Regression check: go("results") must precede save(...) in start() so notice is not cleared
  assert.doesNotMatch(app, /save\(\[[^\]]+\]\);\s*go\(["']results["']/);
  assert.match(app, /go\(["']results["'](, \w+)?\);\s*save\(\[/);
});

test("handles real API analysis responses using standard Fetch Response.ok boolean", async () => {
  assert.doesNotMatch(app, /response\.ok\(\)/);

  const okResponse = new Response(
    JSON.stringify({
      url: "https://example.com/",
      engine: "axe-core 4.14.0",
      findings: [{ title: "Teste", impact: "Sério", rule: "r1", element: "<p>", evidence: "e", fix: "f" }]
    }),
    { status: 200, headers: { "content-type": "application/json" } }
  );

  const controller = new AbortController();
  const result = await requestAnalysis(
    "https://api.example.test/",
    "https://example.com/",
    async (_url, init) => {
      assert.equal(init.signal, controller.signal);
      return okResponse;
    },
    { signal: controller.signal }
  );
  assert.equal(result.url, "https://example.com/");
  assert.equal(result.engine, "axe-core 4.14.0");
  assert.equal(result.findings.length, 1);

  const errorResponse = new Response(
    JSON.stringify({ error: "O analisador está ocupado. Tente novamente em instantes." }),
    { status: 429, headers: { "content-type": "application/json" } }
  );

  await assert.rejects(
    () =>
      requestAnalysis(
        "https://api.example.test",
        "https://example.com/",
        async () => errorResponse
      ),
    /analisador está ocupado/
  );
});

test("computes accessibility percentage chart metrics from automatic and manual criteria", () => {
  // Before manual review, the provisional index reflects only the automatic analysis.
  const initial = computeAccessibilityMetrics({
    id: "m1",
    url: "https://example.com/",
    date: "2026-10-29T12:00:00.000Z",
    scenario: "findings",
    source: "simulation",
    answers: {}
  });
  assert.equal(initial.autoScore, 53);
  assert.equal(initial.manualScore, 0);
  assert.equal(initial.overallScore, 53);
  assert.equal(initial.manualCoverage, 0);
  assert.equal(initial.manualScoreAvailable, false);
  assert.equal(initial.manualComplete, false);
  assert.equal(initial.isProvisional, true);

  // A partial checklist reports coverage without lowering or inflating the provisional index.
  const partial = computeAccessibilityMetrics({
    id: "m-partial",
    url: "https://example.com/",
    date: "2026-10-29T12:00:00.000Z",
    scenario: "findings",
    source: "simulation",
    answers: { 0: { value: "Atende", note: "" } }
  });
  assert.equal(partial.manualScore, 100);
  assert.equal(partial.manualCoverage, 17);
  assert.equal(partial.overallScore, 53);
  assert.equal(partial.isProvisional, true);

  // Empty automatic findings + all 6 manual criteria marked 'Atende' (auto: 100%, manual: 100%, overall: 100%)
  const full = computeAccessibilityMetrics({
    id: "m2",
    url: "https://example.com/",
    date: "2026-10-29T12:00:00.000Z",
    scenario: "empty",
    source: "simulation",
    answers: {
      0: { value: "Atende", note: "" },
      1: { value: "Atende", note: "" },
      2: { value: "Atende", note: "" },
      3: { value: "Atende", note: "" },
      4: { value: "Atende", note: "" },
      5: { value: "Não se aplica", note: "" }
    }
  });
  assert.equal(full.autoScore, 100);
  assert.equal(full.manualScore, 100);
  assert.equal(full.overallScore, 100);
  assert.equal(full.manualCoverage, 100);
  assert.equal(full.manualComplete, true);
  assert.equal(full.isProvisional, false);
  assert.equal(full.tone, "success");

  // Verify the report SVG gauge and interactive controls exist in App.tsx
  assert.match(app, /aria-label="Gráfico de porcentagem de acessibilidade"/);
  assert.match(app, /className="score-gauge"/);
});

test("translates English axe-core findings and Playwright errors into pt-BR", () => {
  const translated = localizeFinding({
    title: "Document should have one main landmark",
    impact: "Moderado",
    rule: "landmark-one-main · wcag2a",
    element: "<html>",
    evidence: "Document does not have a main landmark",
    fix: "Consulte a orientação da regra landmark-one-main: https://dequeuniversity.com/rules/axe/4.14/landmark-one-main",
    helpUrl: "https://dequeuniversity.com/rules/axe/4.14/landmark-one-main"
  });

  assert.match(translated.title, /região principal/i);
  assert.match(translated.evidence, /não contém uma região principal/i);
  assert.match(translated.rule, /WCAG 2\.0 Nível A/);

  const translatedTwice = localizeFinding({
    ...translated,
    rule: `${translated.rule} · Boas práticas (Boas práticas (axe-core))`
  });
  assert.doesNotMatch(translatedTwice.rule, /Boas práticas \(Boas práticas/);

  const allNotApplicable = computeAccessibilityMetrics({
    id: "m-na",
    url: "https://example.com/",
    date: "2026-10-29T12:00:00.000Z",
    scenario: "empty",
    source: "simulation",
    answers: Object.fromEntries(
      QUESTIONS.map((_, index) => [index, { value: "Não se aplica", note: "" }])
    )
  });
  assert.equal(allNotApplicable.manualComplete, true);
  assert.equal(allNotApplicable.manualScoreAvailable, false);
  assert.equal(allNotApplicable.overallScore, 100);

  const timeoutReason = localizeFailureReason(
    'page.goto: Timeout 20000ms exceeded. Call log: - navigating to "https://careiro.am.gov.br/"'
  );
  assert.match(timeoutReason, /Tempo limite excedido ao aguardar o carregamento/);
});



test("weights automatic findings by number of affected elements", () => {
  assert.equal(occurrenceMultiplier(undefined), 1);
  assert.equal(occurrenceMultiplier(1), 1);
  assert.equal(occurrenceMultiplier(10), 1.5);
  assert.equal(occurrenceMultiplier(100), 2);
  assert.equal(occurrenceMultiplier(5000), 2);

  const withOccurrences = (occurrences) =>
    computeAccessibilityMetrics({
      id: "occ",
      url: "https://example.com/",
      date: "2026-11-11T12:00:00.000Z",
      scenario: "findings",
      source: "real",
      findings: [{ title: "Contraste", impact: "Sério", rule: "color-contrast", element: "<p>", evidence: "e", fix: "f", occurrences }],
      answers: {}
    }).autoScore;

  assert.equal(withOccurrences(1), 88);
  assert.equal(withOccurrences(10), 82);
  assert.equal(withOccurrences(200), 76);
});

test("keeps items that need manual review apart from the score", async () => {
  const response = new Response(
    JSON.stringify({
      url: "https://example.com/",
      findings: [],
      needsReview: [{ title: "Revisar contraste", impact: "Sério", rule: "color-contrast", element: "<h2>", evidence: "e", fix: "f" }]
    }),
    { status: 200, headers: { "content-type": "application/json" } }
  );
  const result = await requestAnalysis("https://api.example.test", "https://example.com/", async () => response);
  assert.equal(result.needsReview.length, 1);

  const record = {
    id: "r",
    url: "https://example.com/",
    date: "2026-11-11T12:00:00.000Z",
    scenario: "findings",
    source: "real",
    findings: result.findings,
    needsReview: result.needsReview,
    answers: {}
  };
  assert.equal(resolveEvaluationState(record).review.length, 1);
  assert.equal(computeAccessibilityMetrics(record).autoScore, 100);

  // Old records saved before this field existed still load.
  assert.deepEqual(resolveEvaluationState({ ...record, needsReview: undefined }).review, []);
  // Interrupted evaluations have nothing to review.
  assert.deepEqual(resolveEvaluationState({ ...record, scenario: "error" }).review, []);
  // The simulated demo shows an example review item.
  assert.ok(resolveEvaluationState({ ...record, source: "simulation" }).review.length > 0);
});

test("maps screens to addresses so back/forward and reload work", () => {
  assert.deepEqual(parseRoute(""), { page: "new" });
  assert.deepEqual(parseRoute("#/"), { page: "new" });
  assert.deepEqual(parseRoute("#/historico"), { page: "history" });
  assert.deepEqual(parseRoute("#/ajuda"), { page: "help" });
  assert.deepEqual(parseRoute("#/avaliacao/abc-123"), { page: "results", id: "abc-123" });
  assert.deepEqual(parseRoute("#/avaliacao/abc-123/checklist"), { page: "checklist", id: "abc-123" });
  assert.deepEqual(parseRoute("#/avaliacao/abc-123/relatorio"), { page: "report", id: "abc-123" });
  assert.deepEqual(parseRoute("#/qualquer-coisa"), { page: "new" });
  assert.deepEqual(parseRoute("#/avaliacao/abc/desconhecido"), { page: "new" });
  // The skip link "#main" is not a route and must not change the screen.
  assert.equal(parseRoute("#main"), null);

  for (const [page, id] of [["new"], ["history"], ["help"], ["results", "x1"], ["checklist", "x1"], ["report", "x1"]]) {
    assert.deepEqual(parseRoute(routeFor(page, id)), id ? { page, id } : { page });
  }
  assert.equal(routeFor("loading", "x1"), null);
  assert.equal(routeFor("report", undefined), "#/");
});

test("saves typed notes after a pause instead of on every keystroke", () => {
  assert.match(inspection, /e\.target\.value, \{\s*deferSave: true\s*\}\)/);
  assert.match(app, /addEventListener\("pagehide"/);
  assert.match(app, /addEventListener\("popstate"/);
});

test("fix guides explain why, who is affected and how to fix with examples", () => {
  assert.ok(Object.keys(FIX_GUIDES).length >= 20);
  for (const [id, guide] of Object.entries(FIX_GUIDES)) {
    assert.ok(guide.why.length > 20, id);
    assert.ok(guide.steps.length >= 1, id);
    assert.ok(guide.before && guide.after && guide.before !== guide.after, id);
    for (const audience of guide.audiences) assert.ok(AUDIENCES[audience], `${id}: ${audience}`);
  }
  const known = guideFor({ rule: "image-alt · WCAG 2.2 / 1.1.1", fix: "f" });
  assert.equal(known.id, "image-alt");
  assert.equal(known.generic, false);

  const unknown = guideFor({ rule: "regra-nova · wcag2a", evidence: "Evidência", fix: "Corrija assim." });
  assert.equal(unknown.generic, true);
  assert.deepEqual(unknown.steps, ["Corrija assim."]);
  assert.equal(ruleIdOf({ rule: "color-contrast · WCAG 2.0 Nível AA" }), "color-contrast");
});

test("fix plan projects the automatic index without changing the official score", () => {
  const findings = [
    { title: "A", impact: "Crítico", rule: "button-name · x" },
    { title: "B", impact: "Sério", rule: "color-contrast · x", occurrences: 10 },
    { title: "C", impact: "Leve", rule: "list · x" }
  ];
  // 100 - 20 - 18 - 4 = 58
  assert.deepEqual(projectFixPlan(findings, []), { current: 58, projected: 58, gain: 0, fixedCount: 0, total: 3 });
  const plan = projectFixPlan(findings, ["button-name", "color-contrast"]);
  assert.equal(plan.projected, 96);
  assert.equal(plan.gain, 38);
  assert.equal(plan.fixedCount, 2);
  assert.equal(findingGain(findings, findings[1]), 18);
  assert.equal(findingGain(findings, findings[2]), 4);

  // The official metrics ignore the plan.
  const record = { id: "p", url: "https://example.com/", date: "2026-11-11T12:00:00.000Z", scenario: "findings", source: "real", findings, fixPlan: ["button-name"], answers: {} };
  assert.equal(computeAccessibilityMetrics(record).autoScore, 58);
});

test("checklist items carry a category and practical steps for the guided mode", () => {
  assert.deepEqual(CHECKLIST_CATEGORIES, ["Teclado e foco", "Conteúdo e imagens", "Formulários", "Visual e leitura", "Mídia e movimento"]);
  for (const item of CHECKLIST) {
    assert.ok(CHECKLIST_CATEGORIES.includes(item.category), item.question);
    assert.ok(item.steps.length >= 3, item.question);
  }
});

test("welcome screen has its own address and opens the app at the root", () => {
  assert.deepEqual(parseRoute("#/boas-vindas"), { page: "welcome" });
  assert.equal(routeFor("welcome"), "#/boas-vindas");
  assert.match(app, /shouldShowWelcomeOnOpen\(\)/);
  assert.match(app, /replaceState\(null, "", "#\/boas-vindas"\)/);
});

test("dark mode follows the system, can be chosen, and applies before first paint", async () => {
  const init = await readFile(new URL("../public/theme-init.js", import.meta.url), "utf8");
  assert.match(html, /<script src="\/theme-init\.js"><\/script>/);
  assert.match(html, /<meta name="color-scheme" content="light dark"/);
  assert.match(init, /acessoclaro-tema/);
  assert.match(css, /@media \(prefers-color-scheme: dark\)\s*\{\s*:root:not\(\[data-theme="light"\]\)/);
  assert.match(css, /:root\[data-theme="dark"\]\s*\{/);
  assert.match(app, /<ThemeToggle \/>/);
});

test("warms up the API through /health and retries while the server wakes", async () => {
  const calls = [];
  let attempt = 0;
  const fetchImpl = async (url, options) => {
    calls.push([url, options.method]);
    attempt += 1;
    if (attempt === 1) throw new TypeError("Failed to fetch");
    if (attempt === 2) return { ok: false };
    return { ok: true };
  };
  const ready = await warmUpApi("https://api.example.com/", fetchImpl, {
    wait: async () => {}
  });
  assert.equal(ready, true);
  assert.equal(calls.length, 3);
  assert.deepEqual(calls[0], ["https://api.example.com/health", "GET"]);

  const never = await warmUpApi("https://api.example.com", async () => ({ ok: false }), {
    attempts: 2,
    wait: async () => {}
  });
  assert.equal(never, false);
  assert.equal(await warmUpApi("", fetchImpl), false);

  const controller = new AbortController();
  controller.abort();
  assert.equal(
    await warmUpApi("https://api.example.com", fetchImpl, { signal: controller.signal }),
    false
  );
});
