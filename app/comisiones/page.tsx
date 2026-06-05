"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ComisionesPage() {

  const [datos, setDatos] = useState<any[]>([]);

  function calcularComision(
    ventas: number
  ) {

    if (ventas < 20000) {
      return ventas * 0.05;
    }

    const base =
      20000 * 0.15;

    const excedente =
      (ventas - 20000) * 0.25;

    return base + excedente;
  }

  async function cargarDatos() {

    const { data: vendedores } =
      await supabase
        .from("perfiles")
        .select("*")
        .eq("rol", "vendedor");

    const { data: pedidos } =
      await supabase
        .from("pedidos")
        .select("*");

    if (
      !vendedores ||
      !pedidos
    ) return;

    const resultado =
      vendedores.map((vendedor) => {

        const ventas =
          pedidos
            .filter(
              (p) =>
                p.vendedor_id ===
                vendedor.id
            )
            .reduce(
              (acc, pedido) =>
                acc +
                Number(
                  pedido.precio_total || 0
                ),
              0
            );

        return {
          nombre: vendedor.nombre,
          ventas,
          comision:
            calcularComision(
              ventas
            ),
        };
      });

    resultado.sort(
      (a, b) =>
        b.ventas - a.ventas
    );

    setDatos(resultado);
  }

  useEffect(() => {
    cargarDatos();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        Comisiones
      </h1>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-200">

            <tr>

              <th className="p-4 text-left">
                Ranking
              </th>

              <th className="p-4 text-left">
                Vendedor
              </th>

              <th className="p-4 text-left">
                Ventas
              </th>

              <th className="p-4 text-left">
                Comisión
              </th>

            </tr>

          </thead>

          <tbody>

            {datos.map(
              (fila, index) => (

                <tr
                  key={index}
                  className="border-t"
                >

                  <td className="p-4">
                    #{index + 1}
                  </td>

                  <td className="p-4">
                    {fila.nombre}
                  </td>

                  <td className="p-4">
                    $
                    {fila.ventas.toLocaleString()}
                  </td>

                  <td className="p-4 font-bold text-green-600">
                    $
                    {fila.comision.toLocaleString()}
                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </main>
  );
}