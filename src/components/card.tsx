interface CartaoProps {
    titulo?: string;
    descricao?: string;
}

function Cartao({ titulo = "Jogo", descricao = "Descrição do jogo" }: CartaoProps) {
    return (
        <div className="cartao">
            <div className="cartao-cabecalho">
                <h3>{titulo}</h3>
            </div>
            <div className="cartao-corpo">
                <p>{descricao}</p>
            </div>
            <div className="cartao-rodape">
                <button className="botao-cartao">Jogar Agora</button>
            </div>
        </div>
    );
}

export default Cartao;
