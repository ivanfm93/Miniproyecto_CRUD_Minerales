import type { Ejemplar } from "../tipos.ts";
import { EjemplarRow } from "./EjemplarRow.tsx";

interface EjemplarTableProps {
    ejemplares: Ejemplar[]
    onEditar: (ejemplar: Ejemplar) => void;
    onBorrar: (id: number) => void;
}

export function EjemplarTable({ ejemplares, onEditar, onBorrar }: EjemplarTableProps) {
    return (
        <table>
        <thead>
            <tr>
                <th>#</th>
                <th>nombre</th>
                <th>formula</th>
                <th>localidad</th>
                <th>sistema</th>
                <th>dureza</th>
                <th>pesoGramos</th>
                <th>recogidoEnCampo</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
           {ejemplares.map((ejemplar)=> <EjemplarRow key={ejemplar.id} ejemplar={ejemplar} onEditar={onEditar} onBorrar={onBorrar} />)}
        </tbody>
        </table>

  );
}