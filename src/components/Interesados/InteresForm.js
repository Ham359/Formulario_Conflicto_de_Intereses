import { useState } from "react";
import { useConflictos_I } from "../../context/InterContext";
import Swal from 'sweetalert2'

function InteresForm({ pregunta, n_pregunta }) {

  const [conflict, setConflict] = useState(false);
  const [i_nombre_1, setI_nombre_1] = useState("");
  const [i_nombre_2, setI_nombre_2] = useState("");
  const [i_apellido_1, setI_apellido_1] = useState("");
  const [i_apellido_2, setI_apellido_2] = useState("");
  const [i_cedula, setI_cedula] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [otraEmpresa, setOtraEmpresa] = useState("");
  const [cargo, setCargo] = useState("");
  const [otroCargo, setOtroCargo] = useState("");
  const [parentesco, setParentesco] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const { CrearConflicto_i, adding } = useConflictos_I();

  //Funcion para manejar el envio del formulario

  const handleSubmit = async (e) => {
    //Se evita el comportamiento por defecto del formulario

    Swal.fire(
      'Enviado',
      'Tu respuesta ha sido enviada.',
      'success'
    )

    e.preventDefault();
    await CrearConflicto_i({
      conflict,
      i_nombre_1,
      i_nombre_2,
      i_apellido_1,
      i_apellido_2,
      i_cedula,
      empresa: empresa === "Otro" ? otraEmpresa : empresa,
      cargo: cargo === "Otro" ? otroCargo : cargo, n_pregunta,
      parentesco,
      descripcion
    });
    setConflict(false);
    setI_nombre_1("");
    setI_nombre_2("");
    setI_apellido_1("");
    setI_apellido_2("");
    setI_cedula("");
    setEmpresa("");
    setOtraEmpresa("");
    setCargo("");
    setOtroCargo("");
    setParentesco("")
    setDescripcion("");
  }



  //Formulario para agregar tareas
  //Cada que se escribe en el input se actualiza la variable NombreConflicto_i
  return (
    <div>
      <form onSubmit={handleSubmit}
        className="card card-body mb-4">

        <div>
          <label>
            Selecciona sí o no
            <br />SI
            <input
              type="checkbox"
              conflict="Conflict"
              checked={conflict}
              onChange={(e) => setConflict(e.target.checked)}
            />

            <br />No
            <input
              type="checkbox"
              conflict="Conflict"
              checked={!conflict}
              onChange={(e) => setConflict(!e.target.checked)}
            />
          </label>
        </div>
        {conflict && (
          <>
            <select
              className="form-control mb-2"
              value={parentesco}
              onChange={e => setParentesco(e.target.value)}
              required
            >
              <option value="">Seleccione parentesco</option>
              <option value="Padre/Madre">Padre/Madre</option>
              <option value="Hijo/Hija">Hijo/Hija</option>
              <option value="Hermano/Hermana">Hermano/Hermana</option>
              <option value="Abuelo/Abuela">Abuelo/Abuela</option>
              <option value="Nieto/Nieta">Nieto/Nieta</option>
              <option value="Tío/Tía">Tío/Tía</option>
              <option value="Sobrino/Sobrina">Sobrino/Sobrina</option>
              <option value="Primo/Prima">Primo/Prima</option>
              <option value="Suegro/Suegra">Suegro/Suegra</option>
              <option value="Yerno/Nuera">Yerno/Nuera</option>
              <option value="Cuñado/Cuñada">Cuñado/Cuñada</option>
            </select>

            <input className="form-control mb-2"
              type="text"
              i_nombre_1="I_nombre_1"
              placeholder="Primer Nombre"
              onChange={(e) => setI_nombre_1(e.target.value)}
              value={i_nombre_1}
              required
            />
            <input className="form-control mb-2"
              type="text"
              i_nombre_2="I_nombre_2"
              placeholder="Segundo Nombre"
              onChange={(e) => setI_nombre_2(e.target.value)}
              value={i_nombre_2}
              required
            />
            <input className="form-control mb-2"
              type="text"
              i_apellido_1="I_apellido_1"
              placeholder="Primer Apellido"
              onChange={(e) => setI_apellido_1(e.target.value)}
              value={i_apellido_1}
              required
            />
            <input className="form-control mb-2"
              type="text"
              i_apellido_2="I_apellido_2"
              placeholder="Segundo Apellido"
              onChange={(e) => setI_apellido_2(e.target.value)}
              value={i_apellido_2}
              required
            />
            <input className="form-control mb-2"
              type="number"
              i_cedula="i_cedula"
              placeholder="Cédula"
              onChange={(e) => setI_cedula(e.target.value)}
              value={i_cedula}
              required
            />
            <select
              className="form-control mb-2"
              value={empresa}
              onChange={e => setEmpresa(e.target.value)}
              required
            >
              <option value="">Seleccione una empresa</option>
              <option value="Empresa A">Empresa A</option>
              <option value="Empresa B">Empresa B</option>
              <option value="Empresa C">Empresa C</option>
              <option value="Otro">Otro</option>
            </select>
            {empresa === "Otro" && (
              <input
                className="form-control mt-2"
                type="text"
                placeholder="Escriba el nombre de la empresa"
                value={otraEmpresa}
                onChange={e => setOtraEmpresa(e.target.value)}
                required
              />
            )}
            <select
              className="form-control mb-2"
              value={cargo}
              onChange={e => setCargo(e.target.value)}
              required
            >
              <option value="">Seleccione un cargo</option>
              <option value="Cargo A">Cargo A</option>
              <option value="Cargo B">Cargo B</option>
              <option value="Cargo C">Cargo C</option>
              <option value="Otro">Otro</option>
            </select>
            {cargo === "Otro" && (
              <input
                className="form-control mt-2"
                type="text"
                placeholder="Escriba el nombre del cargo"
                value={otroCargo}
                onChange={e => setOtroCargo(e.target.value)}
                required
              />
            )}
            <label className="fw-light">Es importante que por favor mencione si existe aceptación, aprobación, solicitud, evaluación, recepción de información, supervisión con respecto con la persona mencionada:</label>
              <textarea className="form-control"
                rows="3"
                placeholder="Descripción"
                value={descripcion}
                onChange={e => setDescripcion(e.target.value)}
                required
              />
            <br />
          </>
        )}


        {/* El boton se deshabilita si se esta agregando una tarea */}
        <button disabled={adding} className="btn btn-primary">
          {adding ? "Agregando..." : "Agragar Conflicto_i"}
        </button>
      </form>
    </div>

  )
}

export default InteresForm;