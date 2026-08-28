export default function Home() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold mb-4">Bienvenido a AssetNanub</h1>
        <p className="text-xl mb-8">El marketplace para comprar y vender fotos, archivos y assets digitales</p>
        <div className="space-x-4">
          <a href="/products" className="bg-white text-blue-600 px-8 py-3 rounded font-bold hover:bg-gray-100">Ver Productos</a>
          <a href="/seller/dashboard" className="bg-blue-700 text-white px-8 py-3 rounded font-bold hover:bg-blue-900">Comienza a Vender</a>
        </div>
      </div>
    </div>
  );
}
