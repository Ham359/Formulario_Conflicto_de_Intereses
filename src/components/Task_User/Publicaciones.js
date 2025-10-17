import { useState, useEffect } from "react";
import { useTareas } from "../../context/TareaContext";
import { supabase } from "../../Supabase/Cliente";

function Publicaciones() {
    const { tareas, getTareas, crearPublicacion, loading } = useTareas();
    const [comentario, setComentario] = useState("");
    const [userId, setUserId] = useState(null);

    useEffect(() => {
        getTareas();
        supabase.auth.getUser().then(({ data: { user } }) => {
            if (user) setUserId(user.id);
        });
    }, [getTareas]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (comentario.trim() && userId) {
            await crearPublicacion(comentario, userId);
            setComentario("");
        }
    };

    return (
        <div className="mb-4">
            <h3>Publicaciones</h3>
            <form onSubmit={handleSubmit} className="mb-3">
                <textarea
                    className="form-control mb-2"
                    placeholder="Escribe un comentario público..."
                    value={comentario}
                    onChange={e => setComentario(e.target.value)}
                    rows={2}
                />
                <button className="btn btn-primary" type="submit" disabled={!comentario.trim() || loading}>
                    Publicar
                </button>
            </form>
            <div>
                {loading && <p>Cargando publicaciones...</p>}
                {tareas.map((tarea) => (
                    <div key={tarea.id} className="card card-body mb-2">
                        <p>{tarea.publicacion}</p>
                        <small className="text-muted">Publicado el {new Date(tarea.created_at).toLocaleString()}</small>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Publicaciones;