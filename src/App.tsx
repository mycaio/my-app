import './App.css'
import Cabecalho from './components/header'
import BarraLateral from './components/sidebar'
import Heroi from './components/hero'
import Cartao from './components/card'
import Botao from './components/button'
import Rodape from './components/footer'
import Conteiner from './components/container'

function App() {
  return (
    <div className="layout-app">
      <Cabecalho />
      <div className="conteudo-principal">
        <BarraLateral />
        <main className="conteudo-pagina">
          <Heroi />
          
          <Conteiner>
            <section className="secao-jogos">
              <h2>🎮 Nossos Jogos 🎮</h2>
              <div className="grade-cartoes">
                <Cartao 
                  titulo="🎲 Caça-Níqueis" 
                  descricao="Caça-níqueis clássicos com giros emocionantes"
                />
                <Cartao 
                  titulo="♠️ Blackjack" 
                  descricao="O jogo de cartas mais famoso dos cassinos"
                />
                <Cartao 
                  titulo="🎯 Roleta" 
                  descricao="A sorte gira a seu favor na roleta!"
                />
                <Cartao 
                  titulo="♣️ Poker" 
                  descricao="Teste suas habilidades em poker"
                />
              </div>
            </section>

            <section className="secao-acoes">
              <h2>Escolha seu Jogo Favorito!</h2>
              <div className="container-botoes">
                <Botao rotulo="Jogar Agora" variante="primario" />
                <Botao rotulo="Ver Prêmios" variante="secundario" />
                <Botao rotulo="Sair" variante="perigo" />
              </div>
            </section>
          </Conteiner>

        </main>
      </div>
      <Rodape />
    </div>
  )
}

export default App
