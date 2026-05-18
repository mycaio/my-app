interface BotaoProps {
    rotulo?: string;
    variante?: 'primario' | 'secundario' | 'perigo';
}

function Botao({ rotulo = "Clique aqui", variante = "primario" }: BotaoProps) {
    return (
        <button className={`btn btn-${variante}`}>
            {rotulo}
        </button>
    );
}

export default Botao;
