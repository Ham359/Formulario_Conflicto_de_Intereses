//import { useEffect } from "react";
//import { useUsuarios } from "../context/TaskContext";
import TaskCard from "./TaskCard";

function TaskList({ usuarios, loading, currentUser }) {
    function renderUsuarios() {
        if (loading) {
            return (<h1>Cargando...</h1>);
        } else if (!usuarios || usuarios.length === 0) {
            return (<h1>No hay usuarios aun</h1>);
        } else {
            return (
                <div>
                    <h2 className="display-1" style={{ marginBottom: '20px', textAlign: 'center' }}>Usuarios</h2>
                    {usuarios.map(Usuario => (
                        <TaskCard key={Usuario.id} Usuario={Usuario} currentUser={currentUser} />
                    ))}
                </div>
            );
        }
    }

    return <div>{renderUsuarios()}</div>;
}

export default TaskList;
