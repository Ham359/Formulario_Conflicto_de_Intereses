import { useState } from "react";
import { useConflictos_I } from "../../context/InterContext";
import { useUsuarios } from "../../context/TaskContext";
import { supabase } from "../../Supabase/Cliente";

function InterCard({ Conflicto_i }) {
    const { DeleteConflicto_i, updateConflicto_i } = useConflictos_I();
    const [editMode, setEditMode] = useState(false);
    const { currentUser, Usuarios } = useUsuarios();
    const isAdmin = Usuarios.find(u => u.userId === currentUser?.id)?.is_admin;

    // Estados para edición
    const [conflict, setConflict] = useState(Conflicto_i.conflict);
    const [i_nombre_1, setI_nombre_1] = useState(Conflicto_i.i_nombre_1);
    const [i_nombre_2, setI_nombre_2] = useState(Conflicto_i.i_nombre_2);
    const [i_apellido_1, setI_apellido_1] = useState(Conflicto_i.i_apellido_1);
    const [i_apellido_2, setI_apellido_2] = useState(Conflicto_i.i_apellido_2);
    const [i_cedula, setI_cedula] = useState(Conflicto_i.i_cedula);
    const [empresa, setEmpresa] = useState(
        ["Empresa A", "Empresa B", "Empresa C"].includes(Conflicto_i.empresa) ? Conflicto_i.empresa : "Otro"
    );
    const [otraEmpresa, setOtraEmpresa] = useState(
        ["Empresa A", "Empresa B", "Empresa C"].includes(Conflicto_i.empresa) ? "" : Conflicto_i.empresa
    );
    const [cargo, setCargo] = useState(
        ["Cargo A", "Cargo B", "Cargo C"].includes(Conflicto_i.cargo) ? Conflicto_i.cargo : "Otro"
    );
    const [otroCargo, setOtroCargo] = useState(
        ["Cargo A", "Cargo B", "Cargo C"].includes(Conflicto_i.cargo) ? "" : Conflicto_i.cargo
    );
    const [parentesco, setParentesco] = useState(
        ["Conyuge o compañer@ sentimental", "Padre/Madre", "Hijo/Hija", "Hermano/Hermana", "Abuelo/Abuela", "Nieto/Nieta", "Tío/Tía", "Sobrino/Sobrina", "Primo/Prima", "Suegro/Suegra", "Yerno/Nuera", "Cuñado/Cuñada"].includes(Conflicto_i.parentesco)
    );
    const [descripcion, setDescripcion] = useState(Conflicto_i.descripcion);

    const handleDelete = async () => {
        if (isAdmin) {
            DeleteConflicto_i(Conflicto_i.id);
        } else {
            // Solicitud de eliminación
            const usuario = Usuarios.find(u => u.userId === currentUser?.id);
            await supabase.from("Solicitudes").insert({
                tipo: "eliminacion",
                estado: "pendiente",
                conflicto_id: Conflicto_i.id,
                userId: currentUser.id,
                nombre_usuario: usuario?.nombre_uno + " " + usuario?.apellido_uno,
                cedula_usuario: usuario?.cedula,
                fecha: new Date().toISOString()
            });
            alert("Solicitud de eliminación enviada al administrador.");
        }
    };

    const handleToggleEdit = () => {
        setEditMode(!editMode);
        // Si entras a editar, inicializa los estados con los datos actuales
        if (!editMode) {
            setConflict(Conflicto_i.conflict);
            setI_nombre_1(Conflicto_i.i_nombre_1);
            setI_nombre_2(Conflicto_i.i_nombre_2);
            setI_apellido_1(Conflicto_i.i_apellido_1);
            setI_apellido_2(Conflicto_i.i_apellido_2);
            setI_cedula(Conflicto_i.i_cedula);
            setEmpresa(
                ["Empresa A", "Empresa B", "Empresa C"].includes(Conflicto_i.empresa) ? Conflicto_i.empresa : "Otro"
            );
            setOtraEmpresa(
                ["Empresa A", "Empresa B", "Empresa C"].includes(Conflicto_i.empresa) ? "" : Conflicto_i.empresa
            );
            setCargo(
                ["Cargo A", "Cargo B", "Cargo C"].includes(Conflicto_i.cargo) ? Conflicto_i.cargo : "Otro"
            );
            setOtroCargo(
                ["Cargo A", "Cargo B", "Cargo C"].includes(Conflicto_i.cargo) ? "" : Conflicto_i.cargo
            );
            setParentesco(
                ["Padre/Madre", "Hijo/Hija", "Hermano/Hermana", "Abuelo/Abuela", "Nieto/Nieta", "Tío/Tía", "Sobrino/Sobrina", "Primo/Prima", "Suegro/Suegra", "Yerno/Nuera", "Cuñado/Cuñada"].includes(Conflicto_i.parentesco)
            )
            setDescripcion(Conflicto_i.descripcion)
        }
    };

    const handleGuardar = async (e) => {
        e.preventDefault();
        if (isAdmin) {
            await updateConflicto_i(Conflicto_i.id, {
                conflict,
                i_nombre_1,
                i_nombre_2,
                i_apellido_1,
                i_apellido_2,
                i_cedula,
                empresa: empresa === "Otro" ? otraEmpresa : empresa,
                cargo: cargo === "Otro" ? otroCargo : cargo,
                parentesco,
                descripcion,
                n_pregunta: Conflicto_i.n_pregunta
            });
            setEditMode(false);
        } else {
            // Solicitud de edición
            const usuario = Usuarios.find(u => u.userId === currentUser?.id);
            await supabase.from("Solicitudes").insert({
                tipo: "edicion",
                estado: "pendiente",
                conflicto_id: Conflicto_i.id,
                userId: currentUser.id,
                nombre_usuario: usuario?.nombre_uno + " " + usuario?.apellido_uno,
                cedula_usuario: usuario?.cedula,
                fecha: new Date().toISOString(),
                datos: JSON.stringify({
                    conflict,
                    i_nombre_1,
                    i_nombre_2,
                    i_apellido_1,
                    i_apellido_2,
                    i_cedula,
                    empresa: empresa === "Otro" ? otraEmpresa : empresa,
                    cargo: cargo === "Otro" ? otroCargo : cargo,
                    parentesco,
                    descripcion,
                    n_pregunta: Conflicto_i.n_pregunta
                })
            });
            alert("Solicitud de edición enviada al administrador.");
            setEditMode(false);
        }
    };

    return (
        <div className="card card-body mb-2">
            {editMode ? (
                <form onSubmit={handleGuardar}>
                    <div className="mb-2">
                        <label><strong>¿Conflicto?:</strong></label>
                        <div>
                            <input
                                type="radio"
                                name={`conflict_${Conflicto_i.id}`}
                                checked={conflict === true}
                                onChange={() => setConflict(true)}
                            /> Sí
                            <input
                                type="radio"
                                name={`conflict_${Conflicto_i.id}`}
                                checked={conflict === false}
                                onChange={() => setConflict(false)}
                                style={{ marginLeft: "10px" }}
                            /> No
                        </div>
                    </div>
                    <select
                        className="form-control mb-2"
                        value={parentesco}
                        onChange={e => setParentesco(e.target.value)}
                        required
                    >
                        <option value="">Seleccione parentesco</option>
                        <option value="Padre/Madre">Padre/Madre</option>
                        <option value="Hijo/Hija">Hijo/Hija</option>
                        <option value="Hermano/Hermana">Hermano/Hermana</option>
                        <option value="Abuelo/Abuela">Abuelo/Abuela</option>
                        <option value="Nieto/Nieta">Nieto/Nieta</option>
                        <option value="Tío/Tía">Tío/Tía</option>
                        <option value="Sobrino/Sobrina">Sobrino/Sobrina</option>
                        <option value="Primo/Prima">Primo/Prima</option>
                        <option value="Suegro/Suegra">Suegro/Suegra</option>
                        <option value="Yerno/Nuera">Yerno/Nuera</option>
                        <option value="Cuñado/Cuñada">Cuñado/Cuñada</option>
                    </select>
                    <input
                        className='form-control mb-2'
                        type="text"
                        placeholder="Primer Nombre"
                        value={i_nombre_1}
                        onChange={e => setI_nombre_1(e.target.value)}
                        required
                    />
                    <input
                        className='form-control mb-2'
                        type="text"
                        placeholder="Segundo Nombre"
                        value={i_nombre_2}
                        onChange={e => setI_nombre_2(e.target.value)}
                    />
                    <input
                        className='form-control mb-2'
                        type="text"
                        placeholder="Primer Apellido"
                        value={i_apellido_1}
                        onChange={e => setI_apellido_1(e.target.value)}
                        required
                    />
                    <input
                        className='form-control mb-2'
                        type="text"
                        placeholder="Segundo Apellido"
                        value={i_apellido_2}
                        onChange={e => setI_apellido_2(e.target.value)}
                    />
                    <label><strong>Cédula:</strong></label>
                    <input
                        className='form-control mb-2'
                        type="number"
                        placeholder="Cédula"
                        value={i_cedula}
                        onChange={e => setI_cedula(e.target.value)}
                        required
                    />
                    <div className="mb-2">
                        <label><strong>Empresa:</strong></label>
                        <select
                            className="form-control"
                            value={empresa}
                            onChange={e => setEmpresa(e.target.value)}
                            required
                        >
                            <option value="">Seleccione una empresa</option>
                            <option value="Empresa A">Empresa A</option>
                            <option value="Empresa B">Empresa B</option>
                            <option value="Empresa C">Empresa C</option>
                            <option value="Otro">Otro</option>
                        </select>
                        {empresa === "Otro" && (
                            <input
                                className="form-control mt-2"
                                type="text"
                                placeholder="Escriba el nombre de la empresa"
                                value={otraEmpresa}
                                onChange={e => setOtraEmpresa(e.target.value)}
                                required
                            />
                        )}
                    </div>
                    <div className="mb-2">
                        <label><strong>Cargo:</strong></label>
                        <select
                            className="form-control"
                            value={cargo}
                            onChange={e => setCargo(e.target.value)}
                            required
                        >
                            <option value="">Seleccione un cargo</option>
                            <option value="Cargo A">Cargo A</option>
                            <option value="Cargo B">Cargo B</option>
                            <option value="Cargo C">Cargo C</option>
                            <option value="Otro">Otro</option>
                        </select>
                        {cargo === "Otro" && (
                            <input
                                className="form-control mt-2"
                                type="text"
                                placeholder="Escriba el nombre del cargo"
                                value={otroCargo}
                                onChange={e => setOtroCargo(e.target.value)}
                                required
                            />
                        )}
                    </div>
                    <textarea className="form-control"
                        rows="3"
                        placeholder="Descripción"
                        value={descripcion}
                        onChange={e => setDescripcion(e.target.value)}
                        required
                    />
                    <div className="d-flex justify-content-between">
                        <button className='btn btn-success btn-sm' type="submit">Guardar</button>
                        <button className='btn btn-secondary btn-sm ms-2' type="button" onClick={handleToggleEdit}>Cancelar</button>
                    </div>
                </form>
            ) : (
                <>
                    <p className="card-text"><strong>¿Conflicto?:</strong> {Conflicto_i.conflict ? "Sí" : "No"}</p>
                    <p className="card-text"><strong>Parentesco:</strong> {Conflicto_i.parentesco}</p>
                    <p className="card-text"><strong>Nombre del relacionado:</strong> {Conflicto_i.i_nombre_1} {Conflicto_i.i_nombre_2} {Conflicto_i.i_apellido_1} {Conflicto_i.i_apellido_2}</p>
                    <p className="card-text"><strong>Cédula:</strong> {Conflicto_i.i_cedula}</p>
                    <p className="card-text"><strong>Empresa:</strong> {Conflicto_i.empresa}</p>
                    <p className="card-text"><strong>Cargo:</strong> {Conflicto_i.cargo}</p>
                    <p className="card-text"><strong>Descripción:</strong> {Conflicto_i.descripcion}</p>
                    <div className="d-flex gap-2">
                        <button className="btn btn-danger" onClick={handleDelete}>Eliminar</button>
                        <button className="btn btn-warning" onClick={handleToggleEdit}>Editar</button>
                    </div>
                </>
            )}
        </div>
    );
}

export default InterCard;