import { useState } from "react";
import { useUsuarios } from "../../context/TaskContext";
import EditarUsuario from "./EditarUsuario";

function TaskCard({ Usuario, currentUser }) {
    const { DeleteUsuario, updateUsuario } = useUsuarios();
    const [editMode, setEditMode] = useState(false);

    const esAdmin = currentUser && currentUser.email === "hamilthotote@gmail.com";
    const esMismoUsuario = currentUser && Usuario.userId === currentUser.id;

    const handleDelete = () => {
        DeleteUsuario(Usuario.id);
    };

    const handleToggleEdit = () => {
        setEditMode(!editMode);
    };

    const handleGuardar = (datosEditados) => {
        updateUsuario(Usuario.id, datosEditados);
        setEditMode(false);
    };

    return (
        <div className="card card-body mb-2">
            {editMode ? (
                <EditarUsuario
                    usuario={Usuario}
                    onGuardar={handleGuardar}
                    onCancelar={handleToggleEdit}
                />
            ) : (
                <>
                    <h1 className="card-title">
                        {Usuario.apellido_uno} {Usuario.apellido_dos} <br /> {Usuario.nombre_uno} {Usuario.nombre_dos}
                    </h1>
                    <p className="card-text">
                        <br />
                        Cedula: {JSON.stringify(Usuario.cedula)}
                    </p>
                    <p className="card-text">Fecha de Nacimiento: {JSON.stringify(Usuario.fecha_nas)}</p>
                    <p className="card-text">Genero: {JSON.stringify(Usuario.Genero)}</p>
                    <p className="card-text">Telefono: {JSON.stringify(Usuario.telefono)}</p>
                    <p className="card-text">Area: {JSON.stringify(Usuario.area)}</p>
                    <p className="card-text">Correo corporativo: {JSON.stringify(Usuario.correo_corp)}</p>
                    <p className="card-text">Correo personal: {JSON.stringify(Usuario.correo_per)}</p>
                    {(esAdmin || esMismoUsuario) && (
                        <div className="d-flex gap-2">
                            <button className="btn btn-danger" onClick={handleDelete}>
                                Eliminar
                            </button>
                            <button className="btn btn-warning" onClick={handleToggleEdit}>
                                Editar
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default TaskCard;
