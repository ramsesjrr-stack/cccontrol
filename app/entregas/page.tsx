"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function EntregasPage() {

  const [pedidos, setPedidos] = useState<any[]>([]);

  async function cargarPedidos() {

    const { data, error } = await supabase
      .from("pedidos")
      .select("*")
      .order("fecha_entrega", {
        ascending: true,
      });

    if (error) {
      console.error(error);
      return;
    }

    setPedidos(data || []);
  }

  useEffect(() => {
    cargarPedidos();
  }, []);

  const hoy = new Date()
    .toISOString()
    .split("T")[0];

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        Agenda de Entregas
      </h1>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-200">

            <tr>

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
                Fecha Entrega
              </th>

              <th className="p-4 text-left">
                Estado
              </th>

            </tr>

          </thead>

          <tbody>

            {pedidos.map((pedido) => {

              let color = "";

              if (
                pedido.fecha_entrega <
                hoy
              ) {
                color =
                  "bg-red-100";
              }

              if (
                pedido.fecha_entrega ===
                hoy
              ) {
                color =
                  "bg-green-100";
              }

              if (
                pedido.fecha_entrega >
                hoy
              ) {
                color =
                  "bg-yellow-100";
              }

              return (

                <tr
                  key={pedido.id}
                  className={`border-t ${color}`}
                >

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
                    {pedido.fecha_entrega}
                  </td>

                  <td className="p-4">
                    {pedido.estado}
                  </td>

                </tr>

              );

            })}

          </tbody>

        </table>

      </div>

    </main>
  );
}