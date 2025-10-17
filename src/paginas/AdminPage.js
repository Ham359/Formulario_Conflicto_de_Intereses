// src/paginas/AdminPage.js
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUsuarios } from "../context/TaskContext";
import TaskForm_User from "../components/Task_User/TaskForm_User";
import TaskList from "../components/Task_User/TaskList";
import RegistroReal from "../components/Task_User/RegistroReal";
import { supabase } from "../Supabase/Cliente";

function AdminPage() {
    const navigate = useNavigate();
    const { currentUser, Usuarios, loading, isAdmin } = useUsuarios();

useEffect(() => {
    if (loading) return; // Espera a que termine de cargar
    if (!currentUser) {
        navigate('/login');
    } else if (!isAdmin) {
        navigate('/');
    }else if (isAdmin) {
        navigate('/admin');
    }
    // Si es admin, no navegues a ningún lado
}, [loading, currentUser, isAdmin, navigate]);

    if (loading || !currentUser) return <div>Cargando...</div>;

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Panel de Administración</h2>
            <TaskForm_User />
            <RegistroReal />
            <TaskList usuarios={Usuarios} loading={loading} currentUser={currentUser} isAdmin={isAdmin} />
        </div>
    );
}

export default AdminPage;