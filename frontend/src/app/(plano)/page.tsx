"use client";

import { useState } from "react";
import { Boton } from "@/components/boton";
import { detectarSenalesEdad } from "@/lib/detectar-senales-edad";

export default function Bienvenida() {
  const [texto, setTexto] = useState("");
  const [senales, setSenales] = useState<string[] | null>(null);
  const preview = process.env.NEXT_PUBLIC_PREVIEW_LOCAL === "true";
  return (
    <section className="flex flex-1 flex-col justify-center gap-6 py-8">
      <header className="flex flex-col gap-3">
        <span className="font-bold text-texto-suave">EMPLEO PLUS 40</span>
        <h1 className="text-3xl font-bold text-texto">Tu experiencia cuenta. Analiza la oferta antes de postularte.</h1>
        <p className="text-base text-texto-suave">Identifica indicios explícitos de requisitos por edad. Esta herramienta local no envía ni almacena el texto.</p>
      </header>
      <div className="flex flex-col gap-4">
        <label htmlFor="vacante-local" className="font-medium text-texto">Texto de la vacante</label>
        <textarea id="vacante-local" className="min-h-48 w-full rounded-xl border border-acento-foco bg-transparent p-4 text-texto" value={texto} maxLength={20000} placeholder="Pega el anuncio, sin datos personales." onChange={e => {setTexto(e.target.value); setSenales(null);}}/>
        <Boton tamano="lg" anchoCompleto deshabilitado={!texto.trim()} onClick={() => setSenales(detectarSenalesEdad(texto))}>Revisar lenguaje de edad</Boton>
      </div>
      {senales !== null && <div role="status" className="rounded-xl border border-acento-foco p-4 text-texto">
        <h2 className="font-bold">{senales.length ? "Expresiones que conviene revisar" : "Sin señales explícitas detectadas por estas reglas"}</h2>
        {senales.length > 0 && <ul className="mt-3 list-disc pl-5">{senales.map(s => <li key={s}>{s}</li>)}</ul>}
        <p className="mt-3 text-sm text-texto-suave">Un resultado negativo no descarta discriminación. El análisis no determina si existe una infracción legal ni garantiza un resultado de selección. Consulta a un profesional si necesitas orientación jurídica.</p>
      </div>}
      {preview ? <p className="text-sm text-texto-suave">Vista de demostración local: perfiles, hojas de vida, análisis con IA y registro de cuentas están deshabilitados hasta incorporar autenticación real.</p>
        : <div className="flex flex-col gap-3"><Boton href="/perfil/metodo" tamano="lg" anchoCompleto>Crear mi perfil</Boton><Boton href="/vacante/analizar" variante="fantasma" tamano="lg" anchoCompleto>Análisis completo de vacante</Boton></div>}
    </section>
  );
}
