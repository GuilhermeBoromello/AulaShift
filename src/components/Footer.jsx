import { FaFacebook, FaInstagram } from "react-icons/fa6";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white p-6 flex flex-col items-center justify-center space-y-4">
            <h3 className="text-sm md:text-base">&copy; 2025 - Todos os direitos reservados</h3>
            <div className="flex space-x-4 text-3xl">
                <FaFacebook className="hover:text-blue-300 transition-colors duration-300" />
                <FaInstagram className="hover:text-blue-300 transition-colors duration-300" />
            </div>
        </footer>
    )
}

export default Footer