"use client";
// Formulario de cotización.
//  - React Hook Form maneja los campos (register) y los errores.
//  - zodResolver conecta las reglas de lib/validacion.js.
//  - Al enviar: guarda la solicitud en Supabase (lib/guardar.js) y la manda
//    al correo de la agencia (lib/correo.js).
//  - WhatsApp queda solo como plan B si el correo falla.

import { useEffect, useState } from "react";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, LoaderCircle, MessageCircle, RotateCcw, Send } from "lucide-react";
import { esquemaCotizacion } from "@/lib/validacion";
import { guardarCotizacion } from "@/lib/guardar";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import { enviarCorreo, prepararCorreo } from "@/lib/correo";
import Campo, { estiloCampo } from "@/components/forms/Campo";
import SelectorDestino, { nombreDestino } from "@/components/forms/SelectorDestino";

// Fecha de hoy en formato AAAA-MM-DD (para no dejar elegir fechas pasadas)
function hoy() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

// Convierte "2026-12-20" en "20/12/2026"
const fechaBonita = (f) => (f ? f.split("-").reverse().join("/") : "");

const ERROR_CORREO =
  "No pudimos enviar tu cotización en este momento. Inténtalo de nuevo o envíala por WhatsApp.";

// Los datos tal como se ven en el correo que le llega a la agencia
function camposCorreo(d) {
  return {
    Nombre: d.nombre,
    "Teléfono / WhatsApp": d.telefono,
    Correo: d.correo,
    Destino: nombreDestino(d.destino),
    "Fecha de salida": fechaBonita(d.fechaSalida),
    "Fecha de regreso": d.fechaRegreso ? fechaBonita(d.fechaRegreso) : "(sin fecha)",
    Adultos: String(d.adultos),
    Niños: String(d.ninos),
    Comentarios: d.mensaje || "(ninguno)",
  };
}

// Plan B: el texto que se manda por WhatsApp si el correo falla
function mensajeWhatsApp(d) {
  return [
    "Hola Zen Travel Medellín, quiero cotizar un viaje ✈️",
    "",
    `*Nombre:* ${d.nombre}`,
    `*Teléfono:* ${d.telefono}`,
    `*Correo:* ${d.correo}`,
    `*Destino:* ${nombreDestino(d.destino)}`,
    `*Salida:* ${fechaBonita(d.fechaSalida)}`,
    d.fechaRegreso ? `*Regreso:* ${fechaBonita(d.fechaRegreso)}` : null,
    `*Viajeros:* ${d.adultos} adulto(s)${d.ninos ? ` y ${d.ninos} niño(s)` : ""}`,
    d.mensaje ? `*Comentarios:* ${d.mensaje}` : null,
  ]
    .filter((linea) => linea !== null) // quita los campos opcionales que no se llenaron
    .join("\n");
}

export default function FormularioCotizacion({ destinoInicial = "", mensajeInicial = "" }) {
  const [enviado, setEnviado] = useState(null); // datos enviados (o null)

  // Deja lista la conexión con el servicio de correo mientras la persona escribe
  useEffect(prepararCorreo, []);
  const [errorServidor, setErrorServidor] = useState("");

  const {
    register,
    control,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(esquemaCotizacion),
    defaultValues: {
      nombre: "",
      telefono: "",
      correo: "",
      destino: destinoInicial,
      fechaSalida: "",
      fechaRegreso: "",
      adultos: 2,
      ninos: 0,
      mensaje: mensajeInicial,
      acepta: false,
      sitioWeb: "",
    },
  });

  // Solo se llama si TODOS los campos pasaron la validación.
  // Es "async" porque espera la respuesta de Supabase (mientras tanto
  // isSubmitting es true y el botón muestra "Enviando…").
  async function alEnviar(datos) {
    setErrorServidor("");
    const respuesta = await guardarCotizacion(datos);
    if (!respuesta.ok) {
      setErrorServidor(respuesta.error);
      return;
    }
    const enviadoOk = await enviarCorreo(
      `Nueva cotización: ${nombreDestino(datos.destino)} — ${datos.nombre}`,
      camposCorreo(datos),
      datos.correo,
    );
    if (!enviadoOk) {
      setErrorServidor(ERROR_CORREO);
      return;
    }
    setEnviado(datos);
  }

  // ---------- Pantalla de "¡Listo!" ----------
  if (enviado) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center shadow-xl md:p-12">
        <CircleCheck size={56} className="mx-auto text-verde" />
        <h2 className="mt-4 text-3xl font-bold text-verde">¡Gracias, {enviado.nombre.split(" ")[0]}!</h2>
        <p className="mx-auto mt-3 max-w-md text-negro/75">
          Recibimos tu solicitud para <strong>{nombreDestino(enviado.destino)}</strong>. Un asesor
          te contactará pronto al <strong>{enviado.telefono}</strong> o a{" "}
          <strong>{enviado.correo}</strong>.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              reset();
              setEnviado(null);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-verde px-6 py-3 font-semibold text-verde transition hover:bg-verde hover:text-rosa"
          >
            <RotateCcw size={18} />
            Hacer otra cotización
          </button>
        </div>
      </div>
    );
  }

  // ---------- Formulario ----------
  return (
    <form
      onSubmit={handleSubmit(alEnviar)}
      noValidate // usamos nuestras validaciones, no las del navegador
      className="relative grid gap-5 rounded-3xl bg-white p-6 shadow-xl sm:grid-cols-2 md:p-10"
    >
      {/* Antispam: campo escondido. Las personas no lo ven; los robots sí lo llenan */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        {...register("sitioWeb")}
      />

      <Campo etiqueta="Nombre completo" htmlFor="nombre" error={errors.nombre} className="sm:col-span-2">
        <input id="nombre" autoComplete="name" className={estiloCampo(errors.nombre)} {...register("nombre")} />
      </Campo>

      <Campo etiqueta="Teléfono / WhatsApp" htmlFor="telefono" error={errors.telefono}>
        <input
          id="telefono"
          type="tel"
          autoComplete="tel"
          placeholder="300 123 4567"
          className={estiloCampo(errors.telefono)}
          {...register("telefono")}
        />
      </Campo>

      <Campo etiqueta="Correo" htmlFor="correo" error={errors.correo}>
        <input
          id="correo"
          type="email"
          autoComplete="email"
          placeholder="tucorreo@ejemplo.com"
          className={estiloCampo(errors.correo)}
          {...register("correo")}
        />
      </Campo>

      {/* El selector de destino es un componente propio: se conecta con <Controller> */}
      <Campo etiqueta="Destino" htmlFor="destino" error={errors.destino} className="sm:col-span-2">
        <Controller
          name="destino"
          control={control}
          render={({ field }) => (
            <SelectorDestino
              id="destino"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={errors.destino}
            />
          )}
        />
      </Campo>

      <Campo etiqueta="Fecha de salida" htmlFor="fechaSalida" error={errors.fechaSalida}>
        <input id="fechaSalida" type="date" min={hoy()} className={estiloCampo(errors.fechaSalida)} {...register("fechaSalida")} />
      </Campo>

      <Campo etiqueta="Fecha de regreso" htmlFor="fechaRegreso" error={errors.fechaRegreso} opcional>
        <input id="fechaRegreso" type="date" min={hoy()} className={estiloCampo(errors.fechaRegreso)} {...register("fechaRegreso")} />
      </Campo>

      {/* valueAsNumber: el campo entrega un número (2) y no un texto ("2") */}
      <Campo etiqueta="Adultos" htmlFor="adultos" error={errors.adultos}>
        <input id="adultos" type="number" min={1} max={30} className={estiloCampo(errors.adultos)} {...register("adultos", { valueAsNumber: true })} />
      </Campo>

      <Campo etiqueta="Niños" htmlFor="ninos" error={errors.ninos}>
        <input id="ninos" type="number" min={0} max={20} className={estiloCampo(errors.ninos)} {...register("ninos", { valueAsNumber: true })} />
      </Campo>

      <Campo etiqueta="Cuéntanos más" htmlFor="mensaje" error={errors.mensaje} opcional className="sm:col-span-2">
        <textarea
          id="mensaje"
          rows={4}
          placeholder="Presupuesto aproximado, tipo de hotel, si es luna de miel, viaje en familia…"
          className={estiloCampo(errors.mensaje)}
          {...register("mensaje")}
        />
      </Campo>

      {/* Autorización de datos personales */}
      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-negro/80">
          <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-verde" {...register("acepta")} />
          <span>
            Autorizo a Zen Travel Medellín a usar mis datos para responder esta solicitud, según la{" "}
            <Link href="/tratamiento-de-datos" className="font-semibold text-verde underline">
              política de tratamiento de datos
            </Link>{" "}
            (Ley 1581 de 2012).
          </span>
        </label>
        {errors.acepta && <p role="alert" className="mt-1.5 text-sm text-red-600">{errors.acepta.message}</p>}
      </div>

      {errorServidor && (
        <div role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700 sm:col-span-2">
          <p>{errorServidor}</p>
          {errorServidor === ERROR_CORREO && (
            <a
              href={enlaceWhatsApp(mensajeWhatsApp(getValues()))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 font-bold text-white transition hover:brightness-110"
            >
              <MessageCircle size={16} />
              Enviar por WhatsApp
            </a>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex items-center justify-center gap-2 rounded-xl bg-amarillo px-6 py-4 text-lg font-bold text-negro transition enabled:hover:scale-[1.02] disabled:cursor-wait disabled:opacity-80 sm:col-span-2"
      >
        {isSubmitting ? <LoaderCircle size={20} className="animate-spin" /> : <Send size={20} />}
        {isSubmitting ? "Enviando…" : "Enviar cotización"}
      </button>
    </form>
  );
}
