import { useState, useEffect } from "react";
import { supabase } from "../Supabase/Cliente";
import { useNavigate } from "react-router-dom";
import InteresForm from "../components/Interesados/InteresForm";
import InteresLista from "../components/Interesados/InteresLista";

export const preguntas = [
    "¿Tiene parentesco de consanguinidad hasta cuarto grado con algún empleado, proveedor, cliente o contratista de la empresa? (Ejemplos: padres, hijos, abuelos, nietos, hermanos, Bisabuelos, Bisnietos, tios, sobrinos, primos hermanos)",
    "¿¿Tiene parentesco por afinidad hasta segundo grado con algún empleado, proveedor, cliente o contratista de la empresa? (Ejemplos: Suegros, yernos, nueras, cuñados, abuelos del conyuge, nietos del conyuge)",
    "¿Tiene parentesco por adopción o civil (primer grado) con algún empleado, proveedor, cliente o contratista de la empresa?",
    "¿Es cónyuge o compañero(a) permanente de algún empleado, proveedor, cliente o contratista de la empresa?",
    "¿Tiene familiares directos o colaboradores hasta los grados de parentesco mencionados que puedan influir o verse afectados por decisiones en la empresa?",
    "¿Existen relaciones familiares que podrían afectar su imparcialidad en la toma de decisiones respecto a procesos, contratos o supervisión?"
];

function Interes() {
    const navigate = useNavigate();
    const [indicePregunta, setIndicePregunta] = useState(0);
    //    const [respuestas, setRespuestas] = useState({});

    useEffect(() => {
        supabase.auth.onAuthStateChange((event, session) => {
            if (!session) {
                navigate('/login');
            } else {
                navigate('/interes');
            }
        });
    }, []);

    const preguntaActual = preguntas[indicePregunta];

    const handleSiguiente = () => {
        if (indicePregunta < preguntas.length - 1) {
            setIndicePregunta(indicePregunta + 1);
        }
    };

    const handleAtras = () => {
        if (indicePregunta > 0) {
            setIndicePregunta(indicePregunta - 1);
        }
    };


    return (
        <div className="container mt-4">
            <div className="card card-body" >
                <header style={{ margin: '5%' }}>
                    <h2 className="text-center mb-4">CONFLICTO DE INTERES</h2>
                    <p className="lh-base">
                        Es una situación generada cuando una persona tiene un interés particular que podría dar lugar a afectar o influenciar la toma de decisiones. Así, la objetividad de la decisión adoptada, al confrontar los intereses, puede verse en entredicho.
                    </p>
                    <img src="/diagrama.jpg" alt="Descripción" className='img-fluid' />

                    <h2 className="text-center mb-4" style={{ display: 'flex', marginTop: '10%' }}>RELACIONES COSANGUINEAS, AFINIDAD Y CIVIL</h2>
                    <p>Siempre hay un conflicto de interés cuando se tiene el control o decisión, sobre cualquier asunto que involucre su cónyuge, compañero o compañera sentimental, o alguno de los parientes dentro del cuarto grado de consanguinidad, segundo de afinidad o primero civil.
                        <br />
                        La afinidad se refiere a los familiares que se adquieren por matrimonio o unión marital de hecho (como los parientes del cónyuge o pareja). Llega hasta los cuñados y abuelos del cónyuge
                    </p>

                    <strong>Grados de Consanguinidad:</strong> Comprende a los padres e hijos.
                    <ul>
                        <li><strong>Primer grado:</strong> Padres e hijos</li>
                        <li><strong>Segundo grado:</strong> Abuelos, nietos, hermanos</li>
                        <li><strong>Tercer grado:</strong> Bisabuelos, Bisnietos, tíos y sobrinos</li>
                        <li><strong>Cuarto grado:</strong> Primos hermanos (Hijos de un tío o tía)</li>
                    </ul>
                    <strong>Grados de afinidad:</strong> Comprende a los padres e hijos.
                    <ul>
                        <li><strong>Primer grado:</strong> Suegros, yernos y nueras</li>
                        <li><strong>Segundo grado:</strong> Cuñados, abuelos del cónyuge, nietos del cónyuge</li>
                    </ul>
                    <strong>Relación Civil:</strong> Abarca únicamente el primer grado el cual acoge padres adoptantes o hijos adoptivos, tanto propios como del cónyuge.
                    <br /><br />
                    <p>Estas relaciones aplican para identificar posibles conflictos de interés dentro de la empresa o con clientes, dado que estos vínculos familiares pueden influir en la imparcialidad y objetividad requerida en el desempeño de sus funciones o en la toma de decisiones relacionadas con la empresa.
                        <br /><br />
                        Tomando esto en cuenta, por favor responda las siguientes preguntas con completa sinceridad: </p>

                    <hr />
                    <div className="container mt-4">
                        <div className="card card-body">
                            <header>
                                <h2 className="text-center mb-4">CONFLICTO DE INTERES</h2>

                                <h2>Preguntas:</h2>
                                <div>
                                    <p>{preguntaActual} Numero {indicePregunta + 1}</p>

                                    <InteresForm key={indicePregunta} pregunta={preguntaActual} n_pregunta={indicePregunta + 1} />
                                    <div className="d-flex justify-content-between mt-2">
                                        <button
                                            onClick={handleAtras}
                                            disabled={indicePregunta === 0}
                                            className="btn btn-secondary"
                                        >
                                            Atrás
                                        </button>
                                        <button
                                            onClick={handleSiguiente}
                                            disabled={indicePregunta === preguntas.length - 1}
                                            className="btn btn-primary"
                                        >
                                            Siguiente
                                        </button>
                                    </div>
                                    <InteresLista n_pregunta={indicePregunta + 1} />
                                </div>
                                <hr />
                            </header>
                        </div>
                        <button className="btn btn-primary mt-3" onClick={() => navigate('/final')}>Ir a Resumen</button>
                    </div>
                </header>
            </div>
        </div>

    );
}

export default Interes;

