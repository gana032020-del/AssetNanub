export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">AssetNanub</h3>
            <p className="text-gray-400">Marketplace para vender y comprar assets digitales</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Links</h4>
            <ul className="text-gray-400 space-y-2">
              <li><a href="/" className="hover:text-white">Inicio</a></li>
              <li><a href="/products" className="hover:text-white">Productos</a></li>
              <li><a href="/seller/dashboard" className="hover:text-white">Vender</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="text-gray-400 space-y-2">
              <li><a href="#" className="hover:text-white">Términos</a></li>
              <li><a href="#" className="hover:text-white">Privacidad</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 AssetNanub. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
