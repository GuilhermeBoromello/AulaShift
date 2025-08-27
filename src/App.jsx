import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './routes/Home'
import Error from './routes/Error'
import Cliente from './routes/Cliente'
import ListaProdutos from './routes/ListaProdutos'
import Produto from './routes/Produto'
import Nav from './components/Nav'
import Footer from './components/Footer'

function App() {
    return (
        // Habilita a navegação por rotas
        <BrowserRouter>
            <Nav />
            
            <main>
                {/* Routes - Gerencia a exibição dos componentes com base na URL */}
                <Routes>
                    {/* Rota para chamar a página Error */}
                    <Route path='*' element={<Error />} />
                    {/* Rota para chamar a página Home */}
                    <Route path='/' element={<Home />} />
                    {/* Rota para chamar a página Cliente */}
                    <Route path='/cliente' element={<Cliente />} />
                    {/* Rota para chamar a página Produto */}
                    <Route path='/produto' element={<Produto />} />
                    {/* Rota para chamar a página Editar Produto - Sempre precisa ter /:id */}
                    <Route path='/editarproduto/:id' element={<Produto />} />
                    {/* Rota para chamar a página ListaProduto */}
                    <Route path='/listaProdutos' element={<ListaProdutos />} />
                </Routes>
            </main>

            <Footer />
        </BrowserRouter>
    )
}

export default App