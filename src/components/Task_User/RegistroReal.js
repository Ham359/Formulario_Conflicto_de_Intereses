import { useState, useEffect, useRef } from "react";
import { supabase } from "../../Supabase/Cliente";

function RegistroReal() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [mostrar, setMostrar] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    if (mostrar && formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [mostrar]);


  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) {
      setMensaje("Error: " + error.message);
    } else {
      setMensaje("Usuario creado. Revisa tu correo para confirmar.");
      setEmail("");
      setPassword("");
    }
  };

  return (

    <div style={{ width: "100%" }}>
      <button
        className="btn btn-primary"
        type="button"
        //data-bs-toggle="dropdown" 
        //data-bs-auto-close="outside" 
        //aria-expanded="false" 
        style={{ width: "100%" }}
        onClick={() => setMostrar(!mostrar)}
      > {mostrar ? "Ocultar" : "Agregar Usuario"}
      </button>
      {mostrar && (
        <form ref={formRef} onSubmit={handleSubmit} className="card card-body mb-4" style={{ width: "100%" }}>
          <input
            className="form-control mb-2"
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            className="form-control mb-2"
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button className="btn btn-success w-100" type="submit">
            Registrar usuario
          </button>
          {mensaje && <div className="alert alert-info mt-2">{mensaje}</div>}
        </form>
      )}
    </div>
  )
}

export default RegistroReal;