"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { obtenerPerfil } from "@/lib/auth";
import { generarPDF } from "@/lib/pdf";

export default function PedidosPage() {

  const [pedidos, setPedidos] = useState<any[]>([]);
  const [perfil, setPerfil] = useState<any>(null);

  async function obtenerPedidos() {

    const perfilUsuario =
      await obtenerPerfil();

    setPerfil(perfilUsuario);

    if (!perfilUsuario) return;

    let query = supabase
      .from("pedidos")
      .select("*")
      .order("id", {
        ascending: false,
      });

    if (
      perfilUsuario.rol === "vendedor"
    ) {

      query = query.eq(
        "vendedor_id",
        perfilUsuario.id
      );

    }

    const { data, error } =
      await query;

    if (error) {
      console.error(error);
      return;
    }

    setPedidos(data);
  }

  async function cambiarEstado(
    id: number,
    estado: string
  ) {

    const { error } = await supabase
      .from("pedidos")
      .update({
        estado,
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      return;
    }

    obtenerPedidos();
  }

  function enviarWhatsApp(
    pedido: any
  ) {

    const mensaje =
`Hola ${pedido.cliente},

Tu pedido en C&C Muebles ha sido registrado correctamente.

📦 Modelo: ${pedido.modelo || ""}
💰 Total: $${pedido.precio_total || 0}
💵 Anticipo: $${pedido.anticipo || 0}
📌 Saldo: $${pedido.saldo || 0}
📍 Estado: ${pedido.estado}

Gracias por su compra.`;

    const telefono =
      pedido.telefono || "";

    const url =
`https://wa.me/52${telefono}?text=${encodeURIComponent(mensaje)}`;

    window.open(
      url,
      "_blank"
    );
  }

  useEffect(() => {
    obtenerPedidos();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold">
            Pedidos
          </h1>

          <p className="text-gray-500 mt-2">
            Usuario: {perfil?.nombre}
          </p>

        </div>

        <a
          href="/pedidos/nuevo"
          className="bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          + Nuevo Pedido
        </a>

      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-200">

            <tr>

              <th className="p-4 text-left">
                ID
              </th>

              <th className="p-4 text-left">
                Cliente
              </th>

              <th className="p-4 text-left">
                Teléfono
              </th>

              <th className="p-4 text-left">
                Municipio
              </th>

              <th className="p-4 text-left">
                Estado
              </th>

              <th className="p-4 text-left">
                PDF
              </th>

              <th className="p-4 text-left">
                WhatsApp
              </th>

            </tr>

          </thead>

          <tbody>

            {pedidos.map((pedido) => (

              <tr
                key={pedido.id}
                className="border-t"
              >

                <td className="p-4">
                  {pedido.id}
                </td>

                <td className="p-4">
                  {pedido.cliente}
                </td>

                <td className="p-4">
                  {pedido.telefono}
                </td>

                <td className="p-4">
                  {pedido.municipio}
                </td>

                <td className="p-4">

                  <select
                    value={pedido.estado}
                    onChange={(e) =>
                      cambiarEstado(
                        pedido.id,
                        e.target.value
                      )
                    }
                    className="border px-3 py-2 rounded"
                  >

                    <option>
                      Pendiente
                    </option>

                    <option>
                      En fabricación
                    </option>

                    <option>
                      Terminado
                    </option>

                    <option>
                      Entregado
                    </option>

                  </select>

                </td>

                <td className="p-4">

                  <button
                    onClick={() =>
                      generarPDF(pedido)
                    }
                    className="bg-black text-white px-4 py-2 rounded"
                  >
                    PDF
                  </button>

                </td>

                <td className="p-4">

                  <button
                    onClick={() =>
                      enviarWhatsApp(
                        pedido
                      )
                    }
                    className="bg-green-600 text-white px-4 py-2 rounded"
                  >
                    WhatsApp
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </main>
  );
}