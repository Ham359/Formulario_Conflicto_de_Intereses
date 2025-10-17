import { createContext, useCallback, useContext, useState } from "react";
import { supabase } from "../Supabase/Cliente";

export const TareaContext = createContext();

export const useTareas = () => {
    const context = useContext(TareaContext);
    if (!context) throw new Error("useTareas debe usarse dentro de TareaContextProvider");
    return context;
};

export const TareaContextProvider = ({ children }) => {
    const [tareas, setTareas] = useState([]);
    const [loading, setLoading] = useState(false);

    const getTareas = useCallback(async () => {
        setLoading(true);
        const { data, error } = await supabase.from("Tareas").select("*").order("created_at", { ascending: false });
        if (!error) setTareas(data);
        setLoading(false);
    }, []);

    const crearPublicacion = async (publicacion, userId) => {
        const { error } = await supabase.from("Tareas").insert([{ publicacion, userId }]);
        if (!error) await getTareas();
    };

    return (
        <TareaContext.Provider value={{ tareas, getTareas, crearPublicacion, loading }}>
            {children}
        </TareaContext.Provider>
    );
};