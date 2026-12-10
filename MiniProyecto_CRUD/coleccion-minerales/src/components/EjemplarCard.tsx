import type { Ejemplar } from "../tipos.ts";

interface EjemplarCardProps {
  ejemplar: Ejemplar
  onEditar: (ejemplar: Ejemplar) => void
  onBorrar: (id: number) => void
}
export function EjemplarCard({ ejemplar, onEditar, onBorrar }: EjemplarCardProps) {
    return (
        <article>
            <h3>{ejemplar.nombre}</h3>
            <p>Fórmula: {ejemplar.formula}</p>
            <p>Localidad: {ejemplar.localidad}</p>
            <p>Sistema: {ejemplar.sistema}</p>
            <p>Dureza: {ejemplar.dureza}</p>
            <p>Peso: {ejemplar.pesoGramos} g</p>
            <p>Recogido en campo: {ejemplar.recogidoEnCampo ? "Si" : "No"}</p>
            <p>{ejemplar.genesis}</p>
            <button type="button" onClick={() => onEditar(ejemplar)}>Editar</button>{" "}
            <button type="button" onClick={() => onBorrar(ejemplar.id)}>Borrar</button>
        </article>
    )
}