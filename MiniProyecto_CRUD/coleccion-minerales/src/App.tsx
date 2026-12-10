import { useEffect, useMemo, useRef, useState } from "react";
import { api } from "./api.ts";
import type { Ejemplar, NuevoEjemplar } from "./tipos.ts";
import { EjemplarTable } from "./components/EjemplarTable.tsx";
import { EjemplarForm } from "./components/EjemplarForm.tsx";
import { Modal } from "./components/Modal.tsx";
import { Buscador } from "./components/Buscador.tsx";
import { EjemplarCard } from "./components/EjemplarCard.tsx";

export default function App() {
  const [ejemplares, setEjemplares] = useState<Ejemplar[]>([]);
  const [cargando, setCargando] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [recargar, setRecargar] = useState<number>(0)
  const [guardando, setGuardando] = useState<boolean>(false)
  const [modalabierto, setModalAbierto] = useState<boolean>(false)
  const [enEdicion, setEnEdicion] = useState<Ejemplar | null>(null)
  const [busqueda, setBusqueda] = useState("")
  const [busquedaDebounced, setBusquedaDebounced] = useState("")
  const timerRef = useRef<number | null>(null)
  const [vista, setVista] = useState<"tabla" | "tarjetas">("tabla")


  useEffect(() => {
    const controller = new AbortController();
    async function cargar() {
      setCargando(true)
      setError(null)

      try {
        setEjemplares(await api.listar(controller.signal))

      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);

        }
      }
      finally {
        setCargando(false);
      }
    }


    void cargar();
    return () => controller.abort();
  }, [recargar]);



  async function borrar(id: number) {
    try {
      await api.eliminar(id);
      setRecargar((n) => n + 1);
    } catch (err) {
      setError((err as Error).message);
    }
  }


  async function guardar(datos: NuevoEjemplar) {
    setGuardando(true);
    setError(null);
    try {
      if (enEdicion) {
        await api.actualizar(enEdicion.id, datos);
      } else {
        await api.crear(datos);
      }
      cerrarModal();
      setRecargar((n) => n + 1);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setGuardando(false);
    }
  }

  function abrirCrear() {
    setEnEdicion(null);
    setModalAbierto(true);
  }

  function abrirEditar(ejemplar: Ejemplar) {
    setEnEdicion(ejemplar);
    setModalAbierto(true);
  }
  function cerrarModal() {
    setModalAbierto(false);
    setEnEdicion(null);
  }



  useEffect(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current); //La segunda vez entra por este
    timerRef.current = window.setTimeout(() => setBusquedaDebounced(busqueda), 300); //La primera vez
    
    return () => { //Y sin olvidar el cleanup
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [busqueda]);

  const visibles = useMemo(
    () => ejemplares.filter((e) =>
      e.nombre.toLowerCase().includes(busquedaDebounced.toLowerCase()) ||
      e.formula.toLowerCase().includes(busquedaDebounced.toLowerCase()) ||
      e.localidad.toLowerCase().includes(busquedaDebounced.toLowerCase())
    ),
    [ejemplares, busquedaDebounced])


  return (
    <main>
      <h1>Mi colección de minerales</h1>
      <Buscador onBuscar={setBusqueda
      } />
      <button type="button" onClick={abrirCrear}>nuevo ejemplar</button>
      <button type="button" onClick={() => setVista("tabla")}>Tabla</button>
      <button type="button" onClick={() => setVista("tarjetas")}>Tarjetas</button>

      <Modal abierto={modalabierto} titulo={enEdicion ? "Editar ejemplar" : "Nuevo ejemplar"} onCerrar={cerrarModal}>
        <EjemplarForm
          key={enEdicion?.id ?? "nuevo"}
          inicial={enEdicion ?? undefined}
          guardando={guardando}
          onGuardar={guardar}
          onCancelar={cerrarModal}
        />
      </Modal>
      {cargando ? <p>Cargando...</p>
        : error ? <p>{error}</p>
          : visibles.length === 0 ? <p>no hay resultado que coincida con eso «{busquedaDebounced}».</p>
            : vista === "tabla" ? <EjemplarTable ejemplares={visibles} onEditar={abrirEditar} onBorrar={borrar} />
              : <section> {visibles.map((ejemplar) => (
                <EjemplarCard key={ejemplar.id} ejemplar={ejemplar} onEditar={abrirEditar} onBorrar={borrar} />
              ))}
              </section>}
    </main>
  );
}