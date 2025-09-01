import { Link } from "react-router-dom"
import Logo from '../assets/carro4.jpg'

const Nav = () => {
    return (
        <header className="bg-gray-800 text-white p-4">
            <nav className="container mx-auto flex justify-between items-center">
                <img src={Logo} alt="Logo" className="h-20 w-auto" />
                <ul className="flex space-x-4">
                    <li>
                        <Link to="/" className="hover:text-blue-500 font-bold transition-colors duration-300 uppercase">Home</Link>
                    </li>

                    <li>
                        <Link to="/listaProdutos" className="hover:text-blue-500 font-bold transition-colors duration-300 uppercase">Lista Produtos</Link>
                    </li>

                    <li>
                        <Link to="/cliente" className="hover:text-blue-500 font-bold transition-colors duration-300 uppercase">Clientes</Link>
                    </li>

                    <li>
                        <Link to="/produto" className="hover:text-blue-500 font-bold transition-colors duration-300 uppercase">Produtos</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Nav