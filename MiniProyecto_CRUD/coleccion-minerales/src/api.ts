import type { Ejemplar, NuevoEjemplar } from "./tipos.ts"

const URL_EJEMPLARES = "http://localhost:3000/ejemplares"

async function peticion<T>(url: string, opciones?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...opciones, // method / body / signal los aporta cada llamada
  });
  if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
  if (res.status === 204) return undefined as T; // 204 == No Content. DELETE por ejemplo no devuelve body. 
  return (await res.json()) as T;
    
    }

export const api = {
  //Indicamos que se le podría pasar una señal tipo AbortSignal
  listar: (signal?: AbortSignal) => peticion<Ejemplar[]>(URL_EJEMPLARES, { signal }),

  crear: (datos: NuevoEjemplar) =>
    peticion<Ejemplar>(URL_EJEMPLARES, {
      method: "POST",
      body: JSON.stringify(datos),
    }),

  actualizar: (id: number, datos: NuevoEjemplar) =>
    peticion<Ejemplar>(`${URL_EJEMPLARES}/${id}`, {
      method: "PUT",
      body: JSON.stringify({ ...datos, id }),
    }),

  eliminar: (id: number) =>
    peticion<unknown>(`${URL_EJEMPLARES}/${id}`, { method: "DELETE" }),
};