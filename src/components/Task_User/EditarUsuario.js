import React, { useState } from "react";

function EditarUsuario({ usuario, onGuardar, onCancelar }) {
    const [apellido_uno, setApellidoUno] = useState(usuario.apellido_uno);
    const [apellido_dos, setApellidoDos] = useState(usuario.apellido_dos);
    const [nombre_uno, setNombreUno] = useState(usuario.nombre_uno);
    const [nombre_dos, setNombreDos] = useState(usuario.nombre_dos);
    const [telefono, setTelefono] = useState(usuario.telefono);
    const [correo_corp, setCorreoCorp] = useState(usuario.correo_corp);
    const [correo_per, setCorreoPer] = useState(usuario.correo_per);
    const [area, setArea] = useState(usuario.area);

    const handleSubmit = (e) => {
        e.preventDefault();
        onGuardar({
            apellido_uno,
            apellido_dos,
            nombre_uno,
            nombre_dos,
            telefono,
            correo_corp,
            correo_per,
            area
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                className='form-control mb-2'
                type="text"
                placeholder="Primer apellido"
                value={apellido_uno}
                onChange={e => setApellidoUno(e.target.value)}
                required
            />
            <input
                className='form-control mb-2'
                type="text"
                placeholder="Segundo apellido"
                value={apellido_dos}
                onChange={e => setApellidoDos(e.target.value)}
                required
            />
            <input
                className='form-control mb-2'
                type="text"
                placeholder="Primer nombre"
                value={nombre_uno}
                onChange={e => setNombreUno(e.target.value)}
                required
            />
            <input
                className='form-control mb-2'
                type="text"
                placeholder="Segundo nombre"
                value={nombre_dos}
                onChange={e => setNombreDos(e.target.value)}
                required
            />
            <input
                className='form-control mb-2'
                type="text"
                placeholder="Teléfono"
                value={telefono}
                onChange={e => setTelefono(e.target.value)}
                required
            />
            <input
                className='form-control mb-2'
                type="email"
                placeholder="Correo corporativo"
                value={correo_corp}
                onChange={e => setCorreoCorp(e.target.value)}
                required
            />
            <input
                className='form-control mb-2'
                type="email"
                placeholder="Correo personal"
                value={correo_per}
                onChange={e => setCorreoPer(e.target.value)}
                required
            />
            <input
                className='form-control mb-2'
                type="text"
                placeholder="Área"
                value={area}
                onChange={e => setArea(e.target.value)}
                required
            />
            <button className='btn btn-success btn-sm' type="submit">Guardar</button>
            <button className='btn btn-secondary btn-sm ms-2' type="button" onClick={onCancelar}>Cancelar</button>
        </form>
    
);
}

export default EditarUsuario;