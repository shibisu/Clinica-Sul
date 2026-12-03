import React from "react";

function Cabecalho({ titulo }) {
    return (
        <header className="cabecalho">
            <h1>{titulo}</h1>
            <p>Bem-vindo ao sistema Clínica Sul!</p>
        </header>
    );
}

export default Cabecalho;
