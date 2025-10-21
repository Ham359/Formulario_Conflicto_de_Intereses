import { createContext, useContext, useState } from "react";
import { supabase } from "../Supabase/Cliente";

export const InterContext = createContext()

export const useConflictos_I = () => {
    const context = useContext(InterContext)
    // hace una excepcion
    if (!context) throw new Error("Usa a Inter we");
    return context
}

// children son los componentes que van a estar dentro del provider
export const InterContextProvider = ({ children }) => {
    // el usestate sirve para una variable que se cambia a si misma 
    const [Conflictos_I, setConflictos_I] = useState([]);
    const [adding, setAdding] = useState(false);
    const [loading, setLoading] = useState(false);

    const getConflictos_I = async () => {
        setLoading(true);
        const { data: { user } } = await supabase.auth.getUser();
        const { data, error } = await supabase
            .from("Conflictos_I")
            .select()
            .eq("userId", user.id)

        if (error) throw error;
        setConflictos_I(data);
        setLoading(false);
    }

    // en async resive un parametro
    const CrearConflicto_i = async ({
        conflict,
        i_nombre_1,
        i_nombre_2,
        i_apellido_1,
        i_apellido_2,
        i_cedula,
        empresa,
        cargo,
        parentesco,
        descripcion,
        n_pregunta }) => {
        setAdding(true);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            const cedula = i_cedula ? Number(i_cedula) : null
            //Se hace la coneccion con bases de datos para insertar el nombre de Inter

            const { data, error } = await supabase
                .from("Conflictos_I")
                .insert({
                    conflict,
                    i_nombre_1,
                    i_nombre_2,
                    i_apellido_1,
                    i_apellido_2,
                    i_cedula: cedula,
                    empresa,
                    cargo,
                    parentesco,
                    descripcion,
                    n_pregunta,
                    userId: user.id
                })
                .select(); //QUE PASA SI LO BORRO? = no hace coneccion con CrearConflicto_i

            if (error) throw error;
            //se hace una copia de los arreglos y los muestra en la pantalla inmediatamente, esta conectado con provider
            setConflictos_I([...Conflictos_I, ...data])


        }
        catch (error) {
            console.error(error);
        } finally {
            setAdding(false)
        }

    }

    const DeleteConflicto_i = async (id) => {


        const { data: { user } } = await supabase.auth.getUser();
        //Se hace la coneccion con bases de datos para insertar el nombre de Inter
        const { data, error } = await supabase
            .from("Conflictos_I")
            .delete()
            .eq('userId', user.id)
            .eq('id', id)

        if (error) throw error;
        setConflictos_I(Conflictos_I.filter(conflicto_i => conflicto_i.id !== id));

    }

    const updateConflicto_i = async (id, updateFields) => {

        const { data: { user } } = await supabase.auth.getUser();
        //Se hace la coneccion con bases de datos para insertar el nombre de Inter
        const cedula = updateFields.i_cedula ? Number(updateFields.i_cedula) : null
        const { error, data } = await supabase
            .from("Conflictos_I")
            .update({ ...updateFields, i_cedula: cedula })
            .eq('userId', user.id)
            .eq('id', id)
            .select(); // <-- Esto retorna el registro actualizado

        if (error) throw error;
        setConflictos_I(Conflictos_I.map(conflicto_i => conflicto_i.id == id ?
            { ...conflicto_i, ...data[0] } : conflicto_i));
    }



    // lo que quiero compartir con value y todas las funciones que se pueden ejecutar
    return (<InterContext.Provider
        value={{
            Conflictos_I,
            getConflictos_I,
            CrearConflicto_i,
            adding, loading,
            DeleteConflicto_i,
            updateConflicto_i
        }}>
        {children}
    </InterContext.Provider>)
}