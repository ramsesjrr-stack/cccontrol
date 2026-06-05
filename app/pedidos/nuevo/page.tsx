"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function NuevoPedidoPage() {
  const [cliente, setCliente] = useState("");
  const [telefono, setTelefono] = useState("");
  const [municipio, setMunicipio] = useState("");
  const [direccion, setDireccion] = useState("");
  const [modelo, setModelo] = useState("");
  const [color, setColor] = useState("");
  const [medidas, setMedidas] = useState("");
  const [cajones, setCajones] = useState("");
  const [precio, setPrecio] = useState("");
  const [anticipo, setAnticipo] = useState("");
  const [saldo, setSaldo] = useState("");
  const [estado, setEstado] = useState("Pendiente");
  const [fechaEntrega, setFechaEntrega] = useState("");

  const [vendedores, setVendedores] = useState<any[]>([]);
  const [vendedorId, setVendedorId] = useState("");

  async function cargarVendedores() {
    const { data, error } = await supabase
      .from("perfiles")
      .select("*")
      .ilike("rol", "%vendedor%");

    if (error) {
      console.error(error);
      return;
    }

    setVendedores(data || []);
  }

  async function guardarPedido() {
    const { error } = await supabase
      .from("pedidos")
      .insert([
        {
          cliente,
          telefono,
          municipio,
          direccion,
          modelo,
          color,
          medidas,
          cajones: cajones || 0,
          precio_total: precio || 0,
          anticipo: anticipo || 0,
          saldo: saldo || 0,
          fecha_entrega: fechaEntrega,
          estado,
          vendedor_id: vendedorId,
        },
      ]);

    if (error) {
      console.error(error);
      alert(JSON.stringify(error));
      return;
    }

    alert("Pedido guardado correctamente");
    window.location.href = "/pedidos";
  }

  useEffect(() => {
    cargarVendedores();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-8">
        Nuevo Pedido
      </h1>

      <div className="bg-white p-8 rounded-xl shadow">
        <div className="grid md:grid-cols-2 gap-4 mb-8">

          <input
            type="text"
            placeholder="Nombre del cliente"
            value={cliente}
            onChange={(e) => setCliente(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Teléfono"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Municipio"
            value={municipio}
            onChange={(e) => setMunicipio(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Dirección"
            value={direccion}
            onChange={(e) => setDireccion(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Modelo"
            value={modelo}
            onChange={(e) => setModelo(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Medidas"
            value={medidas}
            onChange={(e) => setMedidas(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            placeholder="Número de cajones"
            value={cajones}
            onChange={(e) => setCajones(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            placeholder="Precio total"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            placeholder="Anticipo"
            value={anticipo}
            onChange={(e) => setAnticipo(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            placeholder="Saldo"
            value={saldo}
            onChange={(e) => setSaldo(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="date"
            value={fechaEntrega}
            onChange={(e) => setFechaEntrega(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <select
            value={vendedorId}
            onChange={(e) => setVendedorId(e.target.value)}
            className="border p-3 rounded-lg"
          >
            <option value="">
              Seleccionar vendedor
            </option>

            {vendedores.map((vendedor) => (
              <option
                key={vendedor.id}
                value={vendedor.id}
              >
                {vendedor.nombre}
              </option>
            ))}
          </select>

        </div>

        <button
          onClick={guardarPedido}
          className="bg-green-600 text-white px-8 py-3 rounded-lg"
        >
          Guardar Pedido
        </button>

      </div>
    </main>
  );
}