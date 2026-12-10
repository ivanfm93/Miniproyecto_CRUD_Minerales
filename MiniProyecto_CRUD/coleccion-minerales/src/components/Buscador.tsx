import { useState } from "react";
import type { ChangeEvent } from "react";

interface BuscadorProps {
    onBuscar: (texto: string) => void;
}
export function Buscador({ onBuscar }: BuscadorProps) {
    const [texto, setTexto] = useState("")

    function alEscribir(e: ChangeEvent<HTMLInputElement>) {
        const valor = e.target.value
        setTexto(valor)
        onBuscar(valor)
    }

    return (
        <label>
            Buscar:
            <input value={texto} onChange={alEscribir} placeholder="Nombre, formula o localidad…" />
        </label>
    );
}