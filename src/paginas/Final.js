import { useState, useEffect } from "react";
import { supabase } from "../Supabase/Cliente";
import { useNavigate } from "react-router-dom";
import { preguntas } from "./Interes";
import { pdf } from '@react-pdf/renderer';
import { PDFDownloadLink } from '@react-pdf/renderer';
import CompartirPDF from "../components/Interesados/CompartirPDF";
import {ConflictoPDF} from "../components/Interesados/ConflictoPDF";
import {Descarga, Compartir} from '../components/Navegacion/icono';


function Final() {
  const [conflictos, setConflictos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pdfFile, setPdfFile] = useState(null); // Estado para almacenar el blob del PDF
  const navigate = useNavigate();

  useEffect(() => {
    // ... tu lógica existente para obtener datos de Supabase ...
    const fetchData = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        supabase.auth.onAuthStateChange((event, session) => {
            if (!session) return;
            else navigate('/final');
        });
        const { data, error } = await supabase
            .from("Conflictos_I")
            .select("*")
            .eq("userId", user.id);
        if (!error && data) setConflictos(data);
        setLoading(false);
    };
    fetchData();
  }, []);

  // Nuevo useEffect para generar el PDF una vez que los datos estén listos
  useEffect(() => {
    const generatePdfBlob = async () => {
      if (conflictos.length > 0) {
        const conflictosRecientes = Object.values(
          conflictos.reduce((acc, conflicto) => {
            const pregunta = conflicto.n_pregunta;
            const fechaActual = acc[pregunta]?.Fecha;
            if (!fechaActual || new Date(conflicto.Fecha) > new Date(fechaActual)) {
                acc[pregunta] = conflicto;
            }
            return acc;
          }, {})
        );

        // Crear el blob del PDF
        const blob = await pdf(
          <ConflictoPDF registros={conflictosRecientes} preguntas={preguntas} />
        ).toBlob();

        // Convertir el blob en un objeto File
        const file = new File([blob], "conflicto_interes.pdf", { type: "application/pdf" });

        setPdfFile(file);
      }
    };

    generatePdfBlob();
  }, [conflictos]);

  if (loading) return <p>Cargando información...</p>;
  if (!conflictos.length) return <p>No se encontró información de conflicto de interés.</p>;

  // Resto de la lógica del componente Final...
  
  const conflictosRecientes = Object.values(
      conflictos.reduce((acc, conflicto) => {
          const pregunta = conflicto.n_pregunta;
          const fechaActual = acc[pregunta]?.Fecha;
          if (!fechaActual || new Date(conflicto.Fecha) > new Date(fechaActual)) {
              acc[pregunta] = conflicto;
          }
          return acc;
      }, {})
  );
  
  return (
    <div className="container mt-4" style={{ display: "flex", flexDirection: "column", height: "300%" }}>
      <h2 className="display-1" style={{ marginBottom: "auto" }}>Respuestas de Conflicto de Interés</h2>
      <div style={{ flexGrow: 1 }}></div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <PDFDownloadLink
          document={<ConflictoPDF registros={conflictosRecientes} preguntas={preguntas} />}
          fileName="conflicto_interes.pdf"
          className="btn btn-success"
        >
          {({ loading }) => loading ? "Generando PDF..." : <Descarga />}
        </PDFDownloadLink>
        <CompartirPDF 
          title="Reporte de Conflicto de Interés"
          text="Aquí está tu reporte de conflicto de interés."
          file={pdfFile} // Pasar el archivo generado al componente de compartir
        />
      </div>
    </div>
  );
}

export default Final;