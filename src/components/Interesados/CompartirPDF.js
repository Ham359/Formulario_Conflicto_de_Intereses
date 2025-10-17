import React, { useState } from 'react';
import Modal from 'react-modal';
import {Compartir} from '../Navegacion/icono';

const CompartirPDF = ({ file, title, text }) => {
  const handleCompartir = async () => {
    // Comprueba si la API Web Share y la propiedad `files` son compatibles
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: title,
          text: text,
        });
        console.log('PDF compartido con éxito');
      } catch (error) {
        console.error('Error al compartir el PDF:', error);
      }
    } else {
      // Fallback para navegadores que no soportan la API o compartir archivos
      alert('Tu navegador no soporta el compartimiento de archivos nativo.');
      console.log('Fallback: No se puede compartir el archivo PDF de forma nativa');
    }
  };

  // Solo renderiza el botón si el archivo está listo para ser compartido
  if (!file) {
    return null;
  }

  return (
    <button onClick={handleCompartir} className='btn btn-primary'>
      <Compartir />
    </button>
  );
};

export default CompartirPDF;