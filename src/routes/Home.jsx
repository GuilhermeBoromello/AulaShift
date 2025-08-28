import Imagem from '../assets/carro4.jpg'

const Home = () => {
    return (
        <section>
            <div>
                <p>Carros Animados</p>
                <h4>
                    Um dev guerreiro<br />de qualidade
                </h4>
                <button>Participar</button>
            </div>

            <div>
                <img src={Imagem} alt="" />
                <div></div>
            </div>
        </section>
    )
}

export default Home