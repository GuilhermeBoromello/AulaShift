import { Link } from "react-router-dom"

const Nav = () => {
    return (
        <header>
            <nav>
                <img src="" alt="" />
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>

                    <li>
                        <Link to="/listaProdutos">Lista Produtos</Link>
                    </li>

                    <li>
                        <Link to="/cliente">Clientes</Link>
                    </li>

                    <li>
                        <Link to="/produto">Produtos</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Nav