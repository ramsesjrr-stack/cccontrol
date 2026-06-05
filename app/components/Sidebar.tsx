 "use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { obtenerPerfil } from "@/lib/auth";

export default function Sidebar() {

  const [perfil, setPerfil] = useState<any>(null);

  async function cargarPerfil() {

    const data = await obtenerPerfil();

    setPerfil(data);
  }

  useEffect(() => {
    cargarPerfil();
  }, []);

  return (

    <aside className="w-64 bg-black text-white min-h-screen p-8">

      <h1 className="text-4xl font-bold mb-2">
        C&C CONTROL
      </h1>

      <p className="text-gray-400 mb-12">
        {perfil?.nombre}
      </p>

      <nav className="flex flex-col gap-6">

        <a href="/dashboard">
          🏠 Dashboard
        </a>

       <a href="/pedidos">
  📋 Pedidos
</a>

<a href="/entregas">
  📅 Entregas
</a>

<a href="/comisiones">
  💰 Comisiones
</a>

        {perfil?.rol === "admin" && (

          <>
            <a href="/trabajadores">
              👷 Trabajadores
            </a>

            <a href="/vendedores">
              🛒 Vendedores
            </a>

            <a href="/inventario">
              📦 Inventario
            </a>
          </>

        )}

      </nav>

      <div className="mt-12">

        <p className="text-sm text-gray-400 mb-4">
          Rol: {perfil?.rol}
        </p>

        <button
          onClick={async () => {

            await supabase.auth.signOut();

            window.location.href = "/login";

          }}
          className="text-red-500"
        >
          🚪 Cerrar Sesión
        </button>

      </div>

    </aside>

  );
}