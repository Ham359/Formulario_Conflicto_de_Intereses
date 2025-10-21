// src/paginas/AdminPage.js
import { useUsuarios } from "../context/TaskContext";
import TaskForm_User from "../components/Task_User/TaskForm_User";
import TaskList from "../components/Task_User/TaskList";
import RegistroReal from "../components/Task_User/RegistroReal";
import { useState, useEffect } from "react";
import { supabase } from "../Supabase/Cliente";
import { useNavigate } from "react-router-dom";
import InteresForm from "../components/Interesados/InteresForm";
import InteresLista from "../components/Interesados/InteresLista";

function AdminPage() {
    const navigate = useNavigate();
    const { Usuarios, loading, currentUser, isAdmin } = useUsuarios();

    useEffect(() => {
        supabase.auth.onAuthStateChange((event, session) => {
            if (!session) {
                navigate('/login');
            } else if (!isAdmin) {
                navigate('/info');
            } else if (isAdmin) {
                navigate('/admin');
            }
        });
    }, []);

    if (loading || !currentUser) {
        return <div>Cargando...</div>;
    }

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Panel de Administración</h2>
            <TaskForm_User />
            <RegistroReal />
            <TaskList usuarios={Usuarios} loading={loading} currentUser={currentUser}/>
        </div>
    );
}

export default AdminPage;