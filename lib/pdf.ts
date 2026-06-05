import jsPDF from "jspdf";

export function generarPDF(
  pedido: any
) {

  const doc = new jsPDF();

  doc.setFontSize(22);

  doc.text(
    "C&C MUEBLES",
    20,
    20
  );

  doc.setFontSize(16);

  doc.text(
    `Pedido #${pedido.id}`,
    20,
    35
  );

  doc.setFontSize(12);

  doc.text(
    `Cliente: ${pedido.cliente}`,
    20,
    50
  );

  doc.text(
    `Telefono: ${pedido.telefono}`,
    20,
    60
  );

  doc.text(
    `Municipio: ${pedido.municipio}`,
    20,
    70
  );

  doc.text(
    `Direccion: ${pedido.direccion || ""}`,
    20,
    80
  );

  doc.text(
    `Modelo: ${pedido.modelo || ""}`,
    20,
    90
  );

  doc.text(
    `Color: ${pedido.color || ""}`,
    20,
    100
  );

  doc.text(
    `Medidas: ${pedido.medidas || ""}`,
    20,
    110
  );

  doc.text(
    `Cajones: ${pedido.cajones || ""}`,
    20,
    120
  );

  doc.text(
    `Precio Total: $${pedido.precio_total || 0}`,
    20,
    130
  );

  doc.text(
    `Anticipo: $${pedido.anticipo || 0}`,
    20,
    140
  );

  doc.text(
    `Saldo: $${pedido.saldo || 0}`,
    20,
    150
  );

  doc.text(
    `Estado: ${pedido.estado}`,
    20,
    160
  );

  doc.save(
    `pedido-${pedido.id}.pdf`
  );
}