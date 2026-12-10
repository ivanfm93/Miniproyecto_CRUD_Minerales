import type { Ejemplar } from "../tipos.ts";

interface EjemplarRowProps {
  ejemplar: Ejemplar
  onEditar: (ejemplar: Ejemplar) => void
  onBorrar: (id: number) => void
}

export function EjemplarRow({ ejemplar, onEditar, onBorrar }: EjemplarRowProps) {
  return (
    <tr>
      
    <td>{ejemplar.id}</td>
        <td>{ejemplar.nombre}</td>
        <td>{ejemplar.formula}</td>
        <td>{ejemplar.localidad}</td>
        <td>{ejemplar.sistema}</td>
        <td>{ejemplar.dureza}</td>
        <td>{ejemplar.pesoGramos}</td>
        {ejemplar.recogidoEnCampo?<td>si</td> :<td>no</td>}
        
      
      <td>
        <button onClick={() => onEditar(ejemplar)}>Editar</button>{" "}
        <button onClick={() => onBorrar(ejemplar.id)}>Borrar</button>
      </td>
    </tr>
  );
}