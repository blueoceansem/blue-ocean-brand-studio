import { useState } from "react";
import type { SyntheticEvent, ReactElement } from "react";
import { ArrowRight, CheckCircle2, Loader2, X } from "lucide-react";
import { z } from "zod";

import { supabase } from "@/integrations/supabase/client";

const FATURAMENTO = [
  "Até 10 mil",
  "De 10 mil a 30 mil",
  "De 30 mil a 50 mil",
  "De 50 mil a 100 mil",
  "De 100 mil a 250 mil",
  "De 250 mil a 500 mil",
  "Mais de 500 mil",
];

const USUARIOS = [
  "Ainda não tenho usuários ativos",
  "Até 10 usuários",
  "De 10 a 50",
  "De 50 a 200",
  "De 200 a 500",
  "De 500 a 1.000",
  "De 1.000 a 5.000",
  "Acima de 5.000",
];

const contactSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome completo").max(200),
  whatsapp: z.string().trim().min(8, "Informe um WhatsApp válido").max(30),
  email: z.email("Informe um e-mail válido").max(255),
  site: z.string().trim().min(3, "Informe o site do software").max(500),
});

type Props = { open: boolean; onClose: () => void };

const inputCls =
  "w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-hidden";

function Choice({
  options,
  value,
  onChange,
  name,
}: {
  options: Array<string>;
  value: string;
  onChange: (v: string) => void;
  name: string;
}): ReactElement {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {options.map((o) => (
        <label
          key={o}
          className={`cursor-pointer rounded-xl border px-3 py-2 text-sm transition-colors ${
            value === o
              ? "border-primary bg-primary/10 text-foreground"
              : "border-input text-muted-foreground hover:border-primary/50"
          }`}
        >
          <input
            type="radio"
            name={name}
            className="sr-only"
            checked={value === o}
            onChange={() => {
              onChange(o);
            }}
          />
          {o}
        </label>
      ))}
    </div>
  );
}

export function LeadModal({ open, onClose }: Props): ReactElement | null {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [desafio, setDesafio] = useState("");
  const [faturamento, setFaturamento] = useState("");
  const [usuarios, setUsuarios] = useState("");
  const [contact, setContact] = useState({ nome: "", whatsapp: "", email: "", site: "" });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  if (!open) {
    return null;
  }

  const close = (): void => {
    onClose();
    if (step === 3) {
      setStep(1);
      setDesafio("");
      setFaturamento("");
      setUsuarios("");
      setContact({ nome: "", whatsapp: "", email: "", site: "" });
    }
  };

  const next = (e: SyntheticEvent): void => {
    e.preventDefault();
    if (desafio.trim().length < 2 || faturamento === "" || usuarios === "") {
      setError("Responda as 3 perguntas para continuar.");
      return;
    }
    setError("");
    setStep(2);
  };

  const submit = async (e: SyntheticEvent): Promise<void> => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(contact);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Verifique os dados.");
      return;
    }
    setError("");
    setSending(true);
    const { error: dbError } = await supabase.from("lead_submissions").insert({
      desafio: desafio.trim(),
      faturamento,
      usuarios_ativos: usuarios,
      ...parsed.data,
    });
    setSending(false);
    if (dbError !== null) {
      setError("Não foi possível enviar agora. Tente novamente.");
      return;
    }
    setStep(3);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Falar com consultor"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
      onClick={close}
    >
      <div
        className="card-glass relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-8"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <button
          type="button"
          aria-label="Fechar"
          onClick={close}
          className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:text-foreground"
        >
          <X className="size-5" />
        </button>

        {step !== 3 && (
          <>
            <p className="mb-2 text-xs font-medium uppercase tracking-widest text-primary">
              Etapa {step} de 2
            </p>
            <h2 className="pr-8 text-2xl font-bold">
              Preencha o formulário para falar com um consultor nosso
            </h2>
            <p className="mt-1 text-muted-foreground">Em até 5 minutos entramos em contato.</p>
          </>
        )}

        {step === 1 && (
          <form onSubmit={next} className="mt-6 space-y-5">
            <div className="space-y-2">
              <label htmlFor="desafio" className="font-medium">
                Qual é o principal desafio do seu software hoje?
              </label>
              <textarea
                id="desafio"
                rows={3}
                maxLength={2000}
                value={desafio}
                onChange={(e) => {
                  setDesafio(e.target.value);
                }}
                className={inputCls}
              />
            </div>
            <fieldset className="space-y-2">
              <legend className="mb-2 font-medium">
                Qual é o faturamento mensal atual do seu software?
              </legend>
              <Choice name="faturamento" options={FATURAMENTO} value={faturamento} onChange={setFaturamento} />
            </fieldset>
            <fieldset className="space-y-2">
              <legend className="mb-2 font-medium">Quantos usuários ativos o seu software tem?</legend>
              <Choice name="usuarios" options={USUARIOS} value={usuarios} onChange={setUsuarios} />
            </fieldset>
            {error !== "" && <p className="text-sm text-destructive">{error}</p>}
            <button
              type="submit"
              className="btn-glow inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              Continuar <ArrowRight className="size-5" />
            </button>
          </form>
        )}

        {step === 2 && (
          <form
            onSubmit={(e) => {
              void submit(e);
            }}
            className="mt-6 space-y-4"
          >
            {(
              [
                ["nome", "Nome completo", "text"],
                ["whatsapp", "WhatsApp", "tel"],
                ["email", "E-mail", "email"],
                ["site", "Site do software", "text"],
              ] satisfies Array<[keyof typeof contact, string, string]>
            ).map(([key, label, type]) => (
              <div key={key} className="space-y-1">
                <label htmlFor={key} className="text-sm font-medium">
                  {label}
                </label>
                <input
                  id={key}
                  type={type}
                  value={contact[key]}
                  onChange={(e) => {
                    setContact({ ...contact, [key]: e.target.value });
                  }}
                  className={inputCls}
                />
              </div>
            ))}
            {error !== "" && <p className="text-sm text-destructive">{error}</p>}
            <button
              type="submit"
              disabled={sending}
              className="btn-glow inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-semibold text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-70"
            >
              {sending ? <Loader2 className="size-5 animate-spin" /> : null}
              Falar com consultor <ArrowRight className="size-5" />
            </button>
            <p className="text-center text-sm text-muted-foreground">
              Seus dados ficam só com o nosso time.
            </p>
            <button
              type="button"
              onClick={() => {
                setStep(1);
              }}
              className="w-full text-sm text-muted-foreground hover:text-foreground"
            >
              Voltar
            </button>
          </form>
        )}

        {step === 3 && (
          <div className="py-6 text-center">
            <div className="animate-pulse-ring mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-primary/15">
              <CheckCircle2 className="size-9 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Pronto! Você recebe uma ligação nos próximos 5 minutos.</h2>
            <p className="mt-3 text-muted-foreground">
              Enquanto isso, separa os números do último mês: MRR, investimento em anúncio e vendas
              fechadas.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
