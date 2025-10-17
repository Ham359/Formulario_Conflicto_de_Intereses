import { useState, useEffect } from "react";
import { supabase } from "../Supabase/Cliente";
import { useNavigate } from "react-router-dom";
import {useUsuarios} from "../context/TaskContext";
import Publicaciones from '../components/Task_User/Publicaciones'


function Home() {
    const navigate = useNavigate();
    const { Usuarios } = useUsuarios();
    console.log(Usuarios);

    useEffect(() => {
        supabase.auth.onAuthStateChange((event, session) => {
            if (!session) {
                navigate('/login');
            } else {
                navigate('/');
            }
        })
    }, []);

    return (

        <div className="col-md-6 offset-md-3" style={{ textAlign: 'center', marginTop: '50%' }}>
            <h1 className="text-center mb-4" >Bienvenido a la Página Principal</h1>
        </div>
    );
}

export default Home