import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import type { Ejemplar, ErroresForm, NuevoEjemplar, SistemaCristalino } from "../tipos.ts";
import { LOCALIDADES } from "../tipos.ts";

interface EjemplarFormProps {
    inicial?: Partial<Ejemplar>;
    guardando?: boolean;
    onGuardar: (datos: NuevoEjemplar) => void;
    onCancelar: () => void;
}

type EjemplarFormValores = {
    nombre: string
    formula: string
    localidad: string
    sistema: SistemaCristalino
    dureza: string
    pesoGramos: string
    recogidoEnCampo: boolean
    genesis: string

};

export function EjemplarForm({ inicial = {}, guardando = false, onGuardar, onCancelar }: EjemplarFormProps) {
    const [valores, setValores] = useState<EjemplarFormValores>(() => ({
        nombre: inicial.nombre ?? "",
        formula: inicial.formula ?? "",
        localidad: inicial.localidad ?? "",
        sistema: inicial.sistema ?? "cúbico",
        dureza: String(inicial.dureza ?? ""),
        pesoGramos: String(inicial.pesoGramos ?? ""),
        recogidoEnCampo: inicial.recogidoEnCampo ?? false,
        genesis: inicial.genesis ?? ""

    }));

    const [errores, setErrores] = useState<ErroresForm>({})

    function handleChange(
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setValores(v => ({ ...v, [name]: type === "checkbox" ? checked : value }) as EjemplarFormValores);
    }

    function enviar(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const errs = validar(valores);
        setErrores(errs);
        if (Object.keys(errs).length === 0) {
            onGuardar({
                nombre: valores.nombre.trim(),
                formula: valores.formula.trim(),
                localidad: valores.localidad.trim(),
                sistema: valores.sistema,
                dureza: Number.parseFloat(valores.dureza),
                pesoGramos: Number.parseInt(valores.pesoGramos, 10),
                recogidoEnCampo: valores.recogidoEnCampo,
                genesis: valores.genesis.trim(),
            });
            setValores({
                nombre: "", formula: "", localidad: "", sistema: "cúbico", dureza: "", pesoGramos: "", recogidoEnCampo: false, genesis: ""

            })
            setErrores({})
        }
    }


    function validar(v: EjemplarFormValores): ErroresForm {
        const nuevosErrores: ErroresForm = {};
        if (!v.nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio";
        if (!v.formula.trim()) nuevosErrores.formula = "formula es obligatoria";
        if (v.localidad === "") nuevosErrores.localidad = "la localidad es obligatoria";
        if (Number(v.dureza) > 10 || Number(v.dureza) < 1 || !v.dureza) nuevosErrores.dureza = "Dureza entre 1 - 10";
        if (Number(v.pesoGramos) <= 0) nuevosErrores.pesoGramos = "Debes ser mayor de 0";
        if ((v.genesis).length < 10) nuevosErrores.genesis = "Debes tener al menos 10 caracteres";
        return nuevosErrores;
    }





    return (
        <form onSubmit={enviar}>
            <label>
                Nombre
                <input name="nombre" value={valores.nombre} onChange={handleChange} />
                 {errores.nombre && <p>{errores.nombre}</p>}
            </label>
            <label>
                Fórmula
                <input name="formula" value={valores.formula} onChange={handleChange} />
                 {errores.formula && <p>{errores.formula}</p>}
            </label>
            <label>
                Génesis
                <textarea name="genesis" value={valores.genesis} onChange={handleChange} />
                 {errores.genesis && <p>{errores.genesis}</p>}
            </label>

            <label>
                Dureza
                <input type="number" step={0.5} name="dureza" value={valores.dureza} onChange={handleChange} />
                 {errores.dureza && <p>{errores.dureza}</p>}
            </label>

            <label>
                Peso
                <input type="number" name="pesoGramos" value={valores.pesoGramos} onChange={handleChange} />
                  {errores.pesoGramos && <p>{errores.pesoGramos}</p>}
            </label>

            <label>
                Recogido en campo
                <input type="checkbox" name="recogidoEnCampo" checked={valores.recogidoEnCampo} onChange={handleChange} />
            </label>


            <label>
                Localidad

                <select name="localidad" value={valores.localidad} onChange={handleChange}>
                    <option value="">Selecciona…</option>
                    {LOCALIDADES.map((g) => (
                        <option key={g} value={g}>
                            {g}
                        </option>
                    ))}
                </select>
                  {errores.localidad && <p>{errores.localidad}</p>}
            </label>
            <label>
                cúbico
                <input type="radio" name="sistema" value="cúbico"
                    checked={valores.sistema === "cúbico"} onChange={handleChange} />

            </label>

            <label> hexagonal
                <input type="radio" name="sistema" value="hexagonal"
                    checked={valores.sistema === "hexagonal"} onChange={handleChange} /></label>

            <label> monoclinico
                <input type="radio" name="sistema" value="monoclínico"
                    checked={valores.sistema === "monoclínico"} onChange={handleChange} /></label>

            <label> ortorrómbico
                <input type="radio" name="sistema" value="ortorrómbico"
                    checked={valores.sistema === "ortorrómbico"} onChange={handleChange} /></label>


            <label> tetragonal
                <input type="radio" name="sistema" value="tetragonal"
                    checked={valores.sistema === "tetragonal"} onChange={handleChange} /></label>


            <label> triclínico
                <input type="radio" name="sistema" value="triclínico"
                    checked={valores.sistema === "triclínico"} onChange={handleChange} /></label>


            <label> trigonal
                <input type="radio" name="sistema" value="trigonal"
                    checked={valores.sistema === "trigonal"} onChange={handleChange} /></label>


            <button type="submit" disabled={guardando}>Guardar</button>
            <button type="button" onClick={onCancelar} disabled={guardando}>Cancelar</button>
        </form>
    );
}