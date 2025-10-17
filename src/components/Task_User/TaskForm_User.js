import { useState, useRef, useEffect } from "react";
//import { supabase } from "../../Supabase/Cliente";
import { useUsuarios } from "../../context/TaskContext";
import Swal from 'sweetalert2'

function TaskForm_User() {

  const [nombre_uno, setNombre_uno] = useState("");
  const [nombre_dos, setNombre_dos] = useState("");
  const [apellido_uno, setApellido_uno] = useState("");
  const [apellido_dos, setApellido_dos] = useState("");
  const [cedula, setCedula] = useState("");
  const [correo_corp, setCorreoCorp] = useState("");
  const [correo_per, setCorreoPer] = useState("");
  const [area, setArea] = useState("");
  const [otraArea, setOtraArea] = useState("");
  const [telefono, setTelefono] = useState("");
  const [Genero, setGenero] = useState("");
  const [otroGenero, setOtroGenero] = useState("");
  const [fecha_nas, setFecha_nas] = useState("");

  const { CrearUsuario, adding } = useUsuarios();

  const [mostrar, setMostrar] = useState(false);
  const formRef = useRef(null);
  const [mensaje, setMensaje] = useState("");
  useEffect(() => {
    if (mostrar && formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [mostrar]);

  //Funcion para manejar el envio del formulario

  const handleSubmit = async (e) => {

    //Se evita el comportamiento por defecto del formulario
    e.preventDefault();
    setMensaje("");
    const result = await CrearUsuario(
      nombre_uno,
      nombre_dos,
      apellido_uno,
      apellido_dos,
      cedula,
      correo_corp,
      correo_per,
      area === "Otra" ? otraArea : area,
      telefono,
      Genero === "Otro" ? otroGenero : Genero,
      fecha_nas,

    );
    if (result.success) {
      setMensaje("Perfil de usuario creada");
      setNombre_uno("");
      setNombre_dos("");
      setApellido_uno("");
      setApellido_dos("");
      setCedula("");
      setCorreoCorp("");
      setCorreoPer("");
      setArea("");
      setTelefono("");
      setGenero("");
      setFecha_nas("");
      setOtraArea("");
      setOtroGenero("");

    } else {
      setMensaje("Error: " + result.error.message);
    }
  }

  const handleChange = (e) => {
    setGenero(e.target.value)
    if (e.target.value !== "Otro") {
      setOtroGenero("")
    }
  }

  //Formulario para agregar tareas
  //Cada que se escribe en el input se actualiza la variable NombreUsuario
  return (
    <div style={{ width: "100%" }}>
      <button
        className="btn btn-primary"
        type="button"
        //data-bs-toggle="dropdown" 
        //data-bs-auto-close="outside" 
        //aria-expanded="false" 
        style={{ width: "100%" }}
        onClick={() => setMostrar(!mostrar)}
      > {mostrar ? "Ocultar" : "Agregar Usuario"}
      </button>
      {mostrar && (
        <form ref={formRef} onSubmit={handleSubmit}
          className="card card-body mb-4"
          style={{ width: "100%" }}>
          <input className="form-control mb-2"
            type="text"
            nombre_uno="Nombre_uno"
            placeholder="Primer nombre"
            onChange={(e) => setNombre_uno(e.target.value)}
            value={nombre_uno}
            required
          />
          <input className="form-control mb-2"
            type="text"
            nombre_dos="Nombre_dos"
            placeholder="Segundo nombre"
            onChange={(e) => setNombre_dos(e.target.value)}
            value={nombre_dos}
            required
          />
          <input className="form-control mb-2"
            type="text"
            apellido_uno="Apellido_uno"
            placeholder="Primer apellido"
            onChange={(e) => setApellido_uno(e.target.value)}
            value={apellido_uno}
            required
          />
          <input className="form-control mb-2"
            type="text"
            apellido_dos="Apellido_dos"
            placeholder="Segundo apellido"
            onChange={(e) => setApellido_dos(e.target.value)}
            value={apellido_dos}
            required
          />
          <input className="form-control mb-2"
            type="number"
            cedula="Cedula"
            placeholder="Cédula"
            onChange={(e) => setCedula(e.target.value)}
            value={cedula}
            required
          />
          <input className="form-control mb-2"
            type="email"
            correo_corp="Correo_corp"
            placeholder="Correo corporativo (opcional)"
            onChange={(e) => setCorreoCorp(e.target.value)}
            value={correo_corp}
          />
          <input className="form-control mb-2"
            type="email"
            correo_per="Correo_per"
            placeholder="Correo personal"
            onChange={(e) => setCorreoPer(e.target.value)}
            value={correo_per}
            required
          />
          <select
            className="form-control mb-2"
            value={area}
            onChange={e => setArea(e.target.value)}
            required
          >
            <option value="">Seleccione un área</option>
            <option value="Área A">Área A</option>
            <option value="Área B">Área B</option>
            <option value="Área C">Área C</option>
            <option value="Otro">Otro</option>
          </select>
          {area === "Otro" && (
            <input
              className="form-control mt-2"
              type="text"
              placeholder="Escriba el nombre del área"
              value={otraArea}
              onChange={e => setOtraArea(e.target.value)}
              required
            />
          )}
          <input className="form-control mb-2"
            type="number"
            telefono="Telefono"
            placeholder="Teléfono"
            onChange={(e) => setTelefono(e.target.value)}
            value={telefono}
            required
          />
          <select
            className="form-control mb-2"
            value={Genero}
            onChange={handleChange}
          >
            <option value="">Seleccione género</option>
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
            <option value="Otro">Otro</option>
          </select>
          {Genero === "Otro" && (
            <input className="form-control mb-2"
              type="text"
              genero="Genero"
              placeholder="Género"
              onChange={(e) => setOtroGenero(e.target.value)}
              value={otroGenero}
              required
            />)}

          <input className="form-control mb-2"
            type="date"
            fecha_nas="Fecha_nas"
            placeholder="DD/MM/AA"
            onChange={(e) => setFecha_nas(e.target.value)}
            value={fecha_nas}
            required
          />
          {/* El boton se deshabilita si se esta agregando una tarea */}
          <button disabled={adding} className="btn btn-primary">
            {adding ? "Agregando..." : "Agragar Usuario"}
          </button>
          {mensaje && <div className="alert alert-info mt-2">{mensaje}</div>}
        </form>
      )}
    </div>

  )
}

export default TaskForm_User