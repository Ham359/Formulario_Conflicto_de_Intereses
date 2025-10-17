import { useState, useEffect } from "react";
import { supabase } from "../Supabase/Cliente";
import { useNavigate } from "react-router-dom";

function Login() {

    // useState sirve para alterar el valor de algo
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    //Funcion que responde a un formulario
    const handleSubmit = async (e) => {
        //Evitar que el formulario se reinicie por default
        e.preventDefault();
        
        try {
            // Iniciar sesión con el correo electrónico y sin contraseña
            await supabase.auth.signInWithOtp({
                email
            },);
        } catch (error) {
            console.error(error);
        }
        //Funcion await por ser asincrona Para que el usuario ingrese la variable

    };

    // Comprueba si el usuario ya esta registrado, no pueda volver al login mientras siga iniciada la cuenta
    useEffect(() => {
        supabase.auth.onAuthStateChange((event, session) => {
            if (session) {
                navigate('/');
            } else {
                navigate('/login');
            }
        })
    }, []);

    return (
        <div style={{display: 'flex', flexDirection: "column", justifyContent: "center", alignItems: "center", marginTop: '10%'}}>
        <div style={{flexGrow: 1}}></div>


            <form onSubmit={handleSubmit} className="card card-body" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: '50%', padding: '2%', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', borderRadius: '5%' }}>
                <h1 >BIENVENIDO A</h1>
                <input
                    //Variables en el formulario
                    className="form-control mb-2"
                    type="email"
                    name="email"
                    placeholder="ejemplo@correo.com.co"
                    // Envia los datos a la variable setEmail con un vector
                    onChange={(e) => setEmail(e.target.value)}
                />

                <button className="btn btn-outline-info">Enviar</button>
            </form>
        </div>

  
        )
}
export default Login