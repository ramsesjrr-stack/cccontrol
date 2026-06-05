"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function EditarPedidoPage() {

  const params = useParams();
  const id = params.id;

  const [cliente, setCliente] = useState("");
  const [telefono, setTelefono] = useState("");
  const [municipio, setMunicipio] = useState("");
  const [estado, setEstado] = useState("");

  async function cargarPedido() {

    const { data, error } = await supabase
      .from("pedidos")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error(error);
      return;
    }

    setCliente(data.cliente || "");
    setTelefono(data.telefono || "");
    setMunicipio(data.municipio || "");
    setEstado(data.estado || "");
  }

  async function guardarCambios() {

    const { error } = await supabase
      .from("pedidos")
      .update({
        cliente,
        telefono,
        municipio,
        estado,
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      alert(JSON.stringify(error));
      return;
    }

    alert("Pedido actualizado correctamente");
  }

  useEffect(() => {

    if (id) {
      cargarPedido();
    }

  }, [id]);

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        Editar Pedido #{id}
      </h1>

      <div className="bg-white p-8 rounded-xl shadow">

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Cliente"
            value={cliente}
            onChange={(e) =>
              setCliente(e.target.value)
            }
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Teléfono"
            value={telefono}
            onChange={(e) =>
              setTelefono(e.target.value)
            }
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Municipio"
            value={municipio}
            onChange={(e) =>
              setMunicipio(e.target.value)
            }
            className="border p-3 rounded-lg"
          />

          <select
            value={estado}
            onChange={(e) =>
              setEstado(e.target.value)
            }
            className="border p-3 rounded-lg"
          >
            <option>Pendiente</option>
            <option>En fabricación</option>
            <option>Terminado</option>
            <option>Entregado</option>
          </select>

        </div>

        <button
          onClick={guardarCambios}
          className="bg-green-600 text-white px-8 py-3 rounded-lg mt-8"
        >
          Guardar Cambios
        </button>

      </div>

    </main>
  );
}