export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <a href="/" className="text-2xl font-bold text-blue-600">
              🎨 AssetNanub
            </a>
          </div>
          <div className="flex items-center space-x-8">
            <a href="/products" className="text-gray-700 hover:text-blue-600">Productos</a>
            <a href="/cart" className="text-gray-700 hover:text-blue-600">Carrito</a>
            <a href="/profile" className="text-gray-700 hover:text-blue-600">Perfil</a>
            <a href="/login" className="bg-blue-600 text-white px-4 py-2 rounded">Login</a>
          </div>
        </div>
      </div>
    </nav>
  );
}
