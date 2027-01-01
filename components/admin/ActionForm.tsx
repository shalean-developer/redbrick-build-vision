"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import type { State } from "@/app/admin/actions";

type Props = { action: (state: State, data: FormData) => Promise<State>; label: string; busy?: string; className?: string; buttonClass?: string; reset?: boolean; children: React.ReactNode };

/** A form that shows the server's answer and keeps what was typed when something needs fixing. */
export function ActionForm({ action, label, busy = "Saving…", className = "panel", buttonClass = "btn small", reset, children }: Props) {
  const [state, setState] = useState<State>();
  const [pending, start] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => { if (state?.ok && reset) form.current?.reset(); }, [state, reset]);
  return (
    <form ref={form} className={className} onSubmit={(e) => { e.preventDefault(); const data = new FormData(e.currentTarget); start(async () => setState(await action(undefined, data))); }}>
      {children}
      {state?.error && <p className="alert" role="alert">{state.error}</p>}
      {state?.ok && <p className="alert good" role="status">{state.ok}</p>}
      <button className={buttonClass} type="submit" disabled={pending}>{pending ? busy : label}</button>
    </form>
  );
}
