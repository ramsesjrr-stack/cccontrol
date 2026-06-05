"use client";

import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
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

  const pendientes = pedidos.filter(
    (p) => p.estado === "Pendiente"
  ).length;

  const fabricacion = pedidos.filter(
    (p) => p.estado === "En fabricación"
  ).length;

  const terminados = pedidos.filter(
    (p) => p.estado === "Terminado"
  ).length;

  const entregados = pedidos.filter(
    (p) => p.estado === "Entregado"
  ).length;

  const ventasTotales = pedidos.reduce(
    (acc, pedido) =>
      acc + Number(pedido.precio_total || 0),
    0
  );

  const anticipos = pedidos.reduce(
    (acc, pedido) =>
      acc + Number(pedido.anticipo || 0),
    0
  );
const hoy = new Date()
  .toISOString()
  .split("T")[0];

const entregasHoy = pedidos.filter(
  (p) =>
    p.fecha_entrega === hoy
).length;

const entregasAtrasadas = pedidos.filter(
  (p) =>
    p.fecha_entrega &&
    p.fecha_entrega < hoy &&
    p.estado !== "Entregado"
).length;

const proximasEntregas = pedidos.filter(
  (p) =>
    p.fecha_entrega &&
    p.fecha_entrega > hoy
).length;

const saldoPendiente = pedidos.reduce(
  (acc, pedido) =>
    acc + Number(pedido.saldo || 0),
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

  const vendedores = pedidos.reduce(
    (acc: any, pedido: any) => {
      const vendedor =
        pedido.vendedor_id || "Sin vendedor";

      acc[vendedor] =
        (acc[vendedor] || 0) +
        Number(pedido.precio_total || 0);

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
          Panel de Control
        </h1>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold">
              Pedidos Pendientes
            </h2>
            <p className="text-4xl mt-3">
              {pendientes}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold">
              En Fabricación
            </h2>
            <p className="text-4xl mt-3">
              {fabricacion}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold">
              Terminados
            </h2>
            <p className="text-4xl mt-3">
              {terminados}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold">
              Entregados
            </h2>
            <p className="text-4xl mt-3">
              {entregados}
            </p>
          </div>
        </div>
<div className="grid md:grid-cols-3 gap-6 mb-10">

  <div className="bg-red-600 text-white p-6 rounded-xl shadow">

    <h2 className="text-lg font-bold">
      🔴 Entregas Atrasadas
    </h2>

    <p className="text-4xl mt-3">
      {entregasAtrasadas}
    </p>

  </div>

  <div className="bg-green-600 text-white p-6 rounded-xl shadow">

    <h2 className="text-lg font-bold">
      🟢 Entregas Hoy
    </h2>

    <p className="text-4xl mt-3">
      {entregasHoy}
    </p>

  </div>

  <div className="bg-yellow-500 text-white p-6 rounded-xl shadow">

    <h2 className="text-lg font-bold">
      🟡 Próximas Entregas
    </h2>

    <p className="text-4xl mt-3">
      {proximasEntregas}
    </p>

  </div>

</div>
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-green-600 text-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold">
              Ventas Totales
            </h2>
            <p className="text-4xl mt-3">
              ${ventasTotales.toLocaleString()}
            </p>
          </div>

          <div className="bg-blue-600 text-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold">
              Anticipos
            </h2>
            <p className="text-4xl mt-3">
              ${anticipos.toLocaleString()}
            </p>
          </div>

          <div className="bg-red-600 text-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold">
              Saldo Pendiente
            </h2>
            <p className="text-4xl mt-3">
              ${saldoPendiente.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-yellow-500 text-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold">
              🏆 Mejor Vendedor
            </h2>

            <p className="text-xl mt-3">
              {mejorVendedor
                ? String(mejorVendedor[0])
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
              💰 Total Comisiones
            </h2>

            <p className="text-4xl mt-3">
              $
              {totalComisiones.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <a
            href="/pedidos"
            className="bg-black text-white p-6 rounded-xl text-center"
          >
            Gestionar Pedidos
          </a>

          <a
            href="/comisiones"
            className="bg-black text-white p-6 rounded-xl text-center"
          >
            Ver Comisiones
          </a>
        </div>
      </main>
    </div>
  );
}