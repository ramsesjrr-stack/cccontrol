"use client";

import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { supabase } from "@/lib/supabase";

export default function ReportesPage() {

  const [pedidos, setPedidos] = useState<any[]>([]);

  async function cargarPedidos() {

    const { data, error } = await supabase
      .from("pedidos")
      .select("*");

    if (error) {
      console.error(error);
      return;
    }

    setPedidos(data || []);
  }

  useEffect(() => {
    cargarPedidos();
  }, []);

  const mesActual = new Date()
    .toISOString()
    .slice(0, 7);

  const pedidosMes = pedidos.filter(
    (p) =>
      p.created_at?.startsWith(
        mesActual
      )
  );

  const totalVentas = pedidosMes.reduce(
    (acc, pedido) =>
      acc +
      Number(
        pedido.precio_total || 0
      ),
    0
  );

  const totalAnticipos = pedidosMes.reduce(
    (acc, pedido) =>
      acc +
      Number(
        pedido.anticipo || 0
      ),
    0
  );

  const totalSaldo = pedidosMes.reduce(
    (acc, pedido) =>
      acc +
      Number(
        pedido.saldo || 0
      ),
    0
  );

  function calcularComision(
    ventas: number
  ) {

    if (ventas < 20000) {
      return ventas * 0.05;
    }

    return (
      20000 * 0.15 +
      (ventas - 20000) * 0.25
    );
  }

  const vendedores = pedidosMes.reduce(
    (acc: any, pedido: any) => {

      const vendedor =
        pedido.vendedor_id ||
        "Sin vendedor";

      acc[vendedor] =
        (acc[vendedor] || 0) +
        Number(
          pedido.precio_total || 0
        );

      return acc;

    },
    {}
  );

  const ranking = Object.entries(
    vendedores
  ).sort(
    (a: any, b: any) =>
      Number(b[1]) - Number(a[1])
  );

  const mejorVendedor =
    ranking.length > 0
      ? ranking[0]
      : null;

  const totalComisiones =
    ranking.reduce(
      (acc: number, item: any) =>
        acc +
        calcularComision(
          Number(item[1])
        ),
      0
    );

  return (

    <div className="flex">

      <Sidebar />

      <main className="min-h-screen bg-gray-100 p-8 flex-1">

        <h1 className="text-4xl font-bold mb-8">
          Reporte Mensual
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-lg font-bold">
              📦 Pedidos del Mes
            </h2>

            <p className="text-4xl mt-3">
              {pedidosMes.length}
            </p>

          </div>

          <div className="bg-green-600 text-white p-6 rounded-xl shadow">

            <h2 className="text-lg font-bold">
              💰 Ventas del Mes
            </h2>

            <p className="text-4xl mt-3">
              $
              {totalVentas.toLocaleString()}
            </p>

          </div>

          <div className="bg-blue-600 text-white p-6 rounded-xl shadow">

            <h2 className="text-lg font-bold">
              💵 Anticipos
            </h2>

            <p className="text-4xl mt-3">
              $
              {totalAnticipos.toLocaleString()}
            </p>

          </div>

        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-red-600 text-white p-6 rounded-xl shadow">

            <h2 className="text-lg font-bold">
              📉 Saldo Pendiente
            </h2>

            <p className="text-4xl mt-3">
              $
              {totalSaldo.toLocaleString()}
            </p>

          </div>

          <div className="bg-yellow-500 text-white p-6 rounded-xl shadow">

            <h2 className="text-lg font-bold">
              🏆 Mejor Vendedor
            </h2>

            <p className="text-xl mt-3">
              {mejorVendedor
                ? String(
                    mejorVendedor[0]
                  )
                : "Sin datos"}
            </p>

            <p className="text-2xl mt-2">
              $
              {mejorVendedor
                ? Number(
                    mejorVendedor[1]
                  ).toLocaleString()
                : "0"}
            </p>

          </div>

          <div className="bg-purple-600 text-white p-6 rounded-xl shadow">

            <h2 className="text-lg font-bold">
              💸 Comisiones
            </h2>

            <p className="text-4xl mt-3">
              $
              {totalComisiones.toLocaleString()}
            </p>

          </div>

        </div>

      </main>

    </div>
  );
}