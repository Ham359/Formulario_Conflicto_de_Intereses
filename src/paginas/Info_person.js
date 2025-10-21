import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUsuarios } from "../context/TaskContext";
import TaskForm_User from "../components/Task_User/TaskForm_User";
import TaskList from "../components/Task_User/TaskList";
import RegistroReal from "../components/Task_User/RegistroReal";
import { supabase } from "../Supabase/Cliente";

function Info_person() {
    const navigate = useNavigate();
    const { Usuarios, loading, currentUser, isAdmin } = useUsuarios();

    useEffect(() => {
        supabase.auth.onAuthStateChange((event, session) => {
            if (!session) {
                navigate('/login');
            } else {
                navigate('/info');
            }
        });
    }, []);

    if (loading || !currentUser) {
        return <div>Cargando...</div>;
    }
    return (
        <div className="col-md-6 offset-md-3" style={{ marginTop: '5%', marginBottom: '5%' }}>
            {isAdmin && (
                <>
                    <RegistroReal />
                </>
            )}
            {(!Usuarios || Usuarios.length === 0) && <TaskForm_User />}
            {Usuarios.length > 0
                ? <TaskList usuarios={Usuarios} loading={loading} currentUser={currentUser} />
                : <div>No tienes permiso o no se encontró tu usuario.</div>}
        </div>
    );
}

export default Info_person;