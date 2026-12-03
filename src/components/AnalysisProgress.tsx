import React from "react";
import { Icon } from "./icons.tsx";
import "./loading.css";

export type ServerStatus = "idle" | "waking" | "ready" | "offline";

type StepState = "done" | "active" | "pending";

/**
 * Tela de espera da análise. Mostra em que etapa o trabalho está, quanto
 * tempo passou e uma prévia do resultado, para a espera não parecer travada.
 * Só a frase da etapa atual é anunciada a leitores de tela (e só quando muda).
 */
export function AnalysisProgress({
  live,
  url,
  serverStatus,
  elapsed,
  progress,
  onCancel
}: {
  live: boolean;
  url?: string;
  serverStatus: ServerStatus;
  elapsed: number;
  progress: number;
  onCancel: () => void;
}) {
  const serverReady = serverStatus === "ready";

  const steps: { title: string; detail: string; state: StepState }[] = live
    ? [
        {
          title: "Conectar ao servidor de análise",
          detail: serverReady
            ? "Servidor pronto."
            : "O servidor gratuito dorme quando fica sem uso e pode levar até 1 minuto para acordar.",
          state: serverReady ? "done" : "active"
        },
        {
          title: "Abrir a página e executar o axe-core",
          detail:
            "Validamos o destino, carregamos a página em um navegador isolado e aplicamos as regras automáticas.",
          state: serverReady ? "active" : "pending"
        },
        {
          title: "Organizar os achados",
          detail: "Traduzimos e agrupamos os problemas por gravidade.",
          state: "pending"
        }
      ]
    : [
        "Validar o formato da URL",
        "Simular o carregamento da página",
        "Preparar os achados de exemplo"
      ].map((title, i) => ({
        title,
        detail: "Nenhuma varredura real está em execução.",
        state: progress > i ? "done" : progress === i ? "active" : "pending"
      }));

  const current = steps.find((s) => s.state === "active");
  const statusText = live
    ? serverReady
      ? "Abrindo a página e executando o axe-core…"
      : "Conectando ao servidor de análise…"
    : current
      ? `${current.title}…`
      : "Concluído";

  return (
    <div className="analysis-progress">
      <p className="lead">
        {live ? "Avaliando" : "Preparando demonstração para"}{" "}
        <strong className="analysis-url">{url}</strong>
      </p>

      {live ? (
        <div
          className="progress-indeterminate"
          role="progressbar"
          aria-label="Análise em andamento"
        >
          <span />
        </div>
      ) : (
        <progress value={progress} max="3" aria-label="Etapas concluídas" />
      )}

      <p role="status" aria-live="polite" className="sr-only">
        {statusText}
      </p>

      <ol className="analysis-steps">
        {steps.map((s, i) => (
          <li key={s.title} className={"analysis-step is-" + s.state}>
            <span className="analysis-step-mark" aria-hidden="true">
              {s.state === "done" ? (
                <Icon name="check" size={16} />
              ) : s.state === "active" ? (
                <span className="analysis-spinner" />
              ) : (
                i + 1
              )}
            </span>
            <span className="analysis-step-text">
              <strong>{s.title}</strong>
              <span className="sr-only">
                {s.state === "done"
                  ? " (concluída)"
                  : s.state === "active"
                    ? " (em andamento)"
                    : " (aguardando)"}
              </span>
              {s.state !== "pending" && <small>{s.detail}</small>}
            </span>
          </li>
        ))}
      </ol>

      {live && (
        <p className="elapsed">
          <strong>{elapsed} s</strong> decorridos.{" "}
          {!serverReady && elapsed >= 5
            ? "Primeiro acesso do dia: o servidor está acordando, a análise começa logo em seguida."
            : elapsed < 20
              ? "Páginas simples levam alguns segundos."
              : "Portais grandes podem levar até 1 minuto e meio — a análise continua."}
        </p>
      )}

      <div className="analysis-preview" aria-hidden="true">
        <span className="analysis-preview-label">Prévia do resultado</span>
        {[0, 1, 2].map((i) => (
          <div className="skeleton-card" key={i}>
            <span className="skeleton-dot" />
            <span className="skeleton-lines">
              <span className="skeleton-line wide" />
              <span className="skeleton-line" />
            </span>
          </div>
        ))}
      </div>

      <p>
        {live
          ? "A página é processada somente para produzir esta avaliação."
          : "Nenhuma varredura real está em execução."}
      </p>
      <button type="button" className="secondary" onClick={onCancel}>
        Cancelar análise
      </button>
    </div>
  );
}
