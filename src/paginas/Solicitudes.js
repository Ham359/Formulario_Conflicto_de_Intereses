import { useEffect, useState } from "react";
import { useUsuarios } from "../context/TaskContext";
import { supabase } from "../Supabase/Cliente";

function Solicitudes() {
    const { currentUser, Usuarios } = useUsuarios();
    const [solicitudes, setSolicitudes] = useState([]);
    const isAdmin = Usuarios.find(u => u.userId === currentUser?.id)?.is_admin;

    useEffect(() => {
        const fetchSolicitudes = async () => {
            let query = supabase.from("Solicitudes").select();
            if (!isAdmin) {
                query = query.eq("userId", currentUser.id);
            }
            const { data } = await query;
            setSolicitudes(data || []);
        };
        fetchSolicitudes();
    }, [currentUser, isAdmin]);

    return (
        <div>
            <h2>Solicitudes</h2>
            {solicitudes.map(s => (
                <div key={s.id} className="card card-body mb-2">
                    <p><strong>Tipo:</strong> {s.tipo}</p>
                    <p><strong>Estado:</strong> {s.estado}</p>
                    <p><strong>Usuario:</strong> {s.nombre_usuario} ({s.cedula_usuario})</p>
                    <p><strong>Fecha:</strong> {s.fecha}</p>
                    {s.tipo === "edicion" && (
                        <pre>{JSON.stringify(JSON.parse(s.datos), null, 2)}</pre>
                    )}
                </div>
            ))}
        </div>
    );
}

export default Solicitudes;