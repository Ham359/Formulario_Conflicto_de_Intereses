import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 24, fontSize: 12 },
  title: { fontSize: 18, marginBottom: 12, textAlign: 'center' },
  registro: { marginBottom: 16, padding: 8, border: '1pt solid #ccc', borderRadius: 4 },
  label: { fontWeight: 'bold' },
  pregunta: { marginBottom: 4, fontStyle: 'italic' },
});


export function ConflictoPDF({ registros, preguntas }) {
  return (
    <Document>
      <Page style={styles.page}>
        <Text style={styles.title}>Respuestas de Conflicto de Interés</Text>
        {registros.map((conflicto, idx) => (
          <View style={styles.registro} key={conflicto.id || idx}>
            <Text style={styles.label}>Registro #{idx + 1}</Text>
            <Text style={styles.pregunta}>
              Pregunta: {preguntas[(conflicto.n_pregunta || 1) - 1]}
            </Text>
            <Text><Text style={styles.label}>Fecha de registro:</Text> {conflicto.Fecha}</Text>
            <Text><Text style={styles.label}>¿Conflicto?:</Text> {conflicto.conflict ? "Sí" : "No"}</Text>
            <Text><Text style={styles.label}>Parentesco:</Text> {conflicto.parentesco}</Text>
            <Text><Text style={styles.label}>Relacionado:</Text> {conflicto.i_nombre_1} {conflicto.i_nombre_2} {conflicto.i_apellido_1} {conflicto.i_apellido_2}</Text>
            <Text><Text style={styles.label}>Cédula:</Text> {conflicto.i_cedula}</Text>
            <Text><Text style={styles.label}>Empresa:</Text> {conflicto.empresa}</Text>
            <Text><Text style={styles.label}>Cargo:</Text> {conflicto.cargo}</Text>
            <Text><Text style={styles.label}>Descripción:</Text> {conflicto.descripcion}</Text>
          </View>
        ))}
      </Page>
    </Document>
  );
}