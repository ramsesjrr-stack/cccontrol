export default function TrabajadoresPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          Trabajadores
        </h1>

        <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
          + Nuevo Trabajador
        </button>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-200">
            <tr>
              <th className="p-4 text-left">Nombre</th>
              <th className="p-4 text-left">Puesto</th>
              <th className="p-4 text-left">Teléfono</th>
              <th className="p-4 text-left">Estado</th>
            </tr>
          </thead>

          <tbody>

            <tr className="border-t">
              <td className="p-4">José Martínez</td>
              <td className="p-4">Carpintero</td>
              <td className="p-4">442 123 4567</td>
              <td className="p-4">
                <span className="bg-green-200 px-3 py-1 rounded">
                  Activo
                </span>
              </td>
            </tr>

            <tr className="border-t">
              <td className="p-4">Juan López</td>
              <td className="p-4">Pintura</td>
              <td className="p-4">442 987 6543</td>
              <td className="p-4">
                <span className="bg-green-200 px-3 py-1 rounded">
                  Activo
                </span>
              </td>
            </tr>

          </tbody>

        </table>

      </div>

    </main>
  );
}