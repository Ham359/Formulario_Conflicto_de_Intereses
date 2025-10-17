import { useEffect } from "react";
import { useConflictos_I } from "../../context/InterContext";
import InterCard from "./InterCard";

function InteresLista({ n_pregunta }) {

    // usa task de Conflictos_I context
    const { Conflictos_I, getConflictos_I, loading } = useConflictos_I();

    useEffect(() => {
        getConflictos_I();
    }, []);

    function renderConflictos_I() {
        if (loading) {
            return (<h1>Cargando...</h1>);
        } else {
            // Filtra por el número de pregunta recibido
            const filtrados = Conflictos_I.filter(
                c => Number(c.n_pregunta) === Number(n_pregunta)
            );
            if (filtrados.length === 0) {
                return (<h1>No hay respuestas para esta pregunta</h1>);
            }
            return (
                <div>
                    <h5>Respuestas para esta pregunta:</h5>
                    {filtrados.map(Conflicto_i => (
                        <InterCard key={Conflicto_i.id} Conflicto_i={Conflicto_i} />
                    ))}
                </div>
            );
        }
    }
    return (
        <div> {renderConflictos_I()} </div>
    )
}


export default InteresLista;