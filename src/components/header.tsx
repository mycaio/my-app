function Cabecalho() {
    return (
        <header className="cabecalho">
            <div className="conteudo-cabecalho">
                <div className="logo">
                    <h1>🎰 CASSINO ROYAL</h1>
                </div>
                <nav className="menu-nav">
                    <ul>
                        <li><a href="#inicio">Início</a></li>
                        <li><a href="#jogos">Jogos</a></li>
                        <li><a href="#premios">Prêmios</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Cabecalho;