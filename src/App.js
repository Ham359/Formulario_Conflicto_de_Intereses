import { useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import Login from './paginas/Login';
import Home from "./paginas/Home";
import NotFound from "./paginas/NotFound";
import { supabase } from "./Supabase/Cliente";
import { TaskContextProvider } from "./context/TaskContext";
import { InterContextProvider } from "./context/InterContext";
import Navbar from "./components/Navegacion/Navbar";
import Info_person from "./paginas/Info_person";
import "./Style/App.css";
import Interes from "./paginas/Interes";
import Final from "./paginas/Final";
import { TareaContextProvider } from './context/TareaContext'
import AdminPage from "./paginas/AdminPage"
import Solicitudes from "./paginas/Solicitudes";

function App() {

    const navigate = useNavigate();
    const location = useLocation();


    return (
        <div className="row pt-4">
            <TareaContextProvider>
            <TaskContextProvider>
                
                    <InterContextProvider>
                        {/* Solo muestra Navbar si NO estás en /login */}
                        <div className="col-md-12">{location.pathname !== "/login" && <Navbar />}</div>
                        <div className="container">
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/login" element={<Login />} />
                                <Route path="/info" element={<Info_person />} />
                                <Route path="/interes" element={<Interes />} />
                                <Route path="/final" element={<Final />} />
                                <Route path="/admin" element={<AdminPage />} />
                                <Route path="/solicitudes" element={<Solicitudes />} />
                                <Route path="*" element={<NotFound />} />
                            </Routes>
                        </div>
                    </InterContextProvider>
                    
                    </TaskContextProvider>
                    </TareaContextProvider>

                </div>
                );
}

                export default App;