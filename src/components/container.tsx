interface ConteinerProps {
    children: React.ReactNode;
}

function Conteiner({ children }: ConteinerProps) {
    return (
        <div className="conteiner">
            {children}
        </div>
    );
}

export default Conteiner;
