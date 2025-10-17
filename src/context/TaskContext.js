import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "../Supabase/Cliente";

export const TaskContext = createContext();

export const useUsuarios = () => {
    const context = useContext(TaskContext);
    if (!context) throw new Error("Usa a task we");
    return context;
};

export const TaskContextProvider = ({ children }) => {
    const [Usuarios, setUsuarios] = useState([]);
    const [adding, setAdding] = useState(false);
    const [loading, setLoading] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);

    // Obtiene el usuario autenticado y verifica si es admin
    const getCurrentUser = async () => {
        const { data: { user }, error } = await supabase.auth.getUser();
        if (error || !user) {
            setCurrentUser(null);
            setIsAdmin(false);
            return;
        }

        setCurrentUser(user);

        // Verifica si el usuario es admin
        const { data: userData, error: userError } = await supabase
            .from("Usuarios")
            .select("is_admin")
            .eq("userId", user.id)
            .single();

        if (userError) {
            console.error("Error al verificar admin:", userError.message);
            setIsAdmin(false);
        } else {
            console.log("userData:", userData);
            setIsAdmin(userData?.is_admin || false);
        }
    };

    useEffect(() => {
        getCurrentUser();
    }, []);

    useEffect(() => {
        if (currentUser) {
            getUsuarios();
        } else {
            setUsuarios([]);
        }
    }, [currentUser]);

    const getUsuarios = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from("Usuarios")
            .select();

        if (error) {
            console.error("Error en getUsuarios:", error.message || JSON.stringify(error));
            setUsuarios([]);
        } else {
            setUsuarios(data);
        }

        setLoading(false);
    };

    const CrearUsuario = async (
        nombre_uno,
        nombre_dos,
        apellido_uno,
        apellido_dos,
        cedula,
        correo_corp,
        correo_per,
        area,
        telefono,
        Genero,
        fecha_nas
    ) => {
        setAdding(true);
        try {
            if (!currentUser) throw new Error("No hay usuario autenticado");

            const { data, error } = await supabase
                .from("Usuarios")
                .insert({
                    nombre_uno,
                    nombre_dos,
                    apellido_uno,
                    apellido_dos,
                    cedula,
                    correo_corp,
                    correo_per,
                    area,
                    telefono,
                    Genero,
                    fecha_nas,
                    userId: currentUser.id
                })
                .select();

            if (error) throw error;
            setUsuarios([...Usuarios, ...data]);
            return { success: true };
        } catch (error) {
            console.error("Error en CrearUsuario:", error.message || JSON.stringify(error));
            return { success: false, error };
        } finally {
            setAdding(false);
        }
    };

    const DeleteUsuario = async (id) => {
        if (!currentUser) return;
        const { error } = await supabase
            .from("Usuarios")
            .delete()
            .eq("id", id);

        if (error) {
            console.error("Error en DeleteUsuario:", error.message || JSON.stringify(error));
            return;
        }

        setUsuarios(Usuarios.filter((usuario) => usuario.id !== id));
    };

    const updateUsuario = async (id, updateFields) => {
        if (!currentUser) return;
        const { data, error } = await supabase
            .from("Usuarios")
            .update(updateFields)
            .eq("id", id)
            .select();

        if (error) {
            console.error("Error en updateUsuario:", error.message || JSON.stringify(error));
            return;
        }

        setUsuarios(
            Usuarios.map((usuario) =>
                usuario.id === id ? { ...usuario, ...data[0] } : usuario
            )
        );
    };

    return (
        <TaskContext.Provider
            value={{
                Usuarios,
                getUsuarios,
                CrearUsuario,
                adding,
                loading,
                DeleteUsuario,
                updateUsuario,
                currentUser,
                isAdmin,
                setLoading,
            }}
        >
            {children}
        </TaskContext.Provider>
    );
};