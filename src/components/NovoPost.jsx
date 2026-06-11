import React, { useState } from 'react'

const Like = () => {
    const [quant, setQuant] = useState(0);
    const like = () => {
        setQuant(quant + 1);
    }
  return (
    <button type='button' onClick={like}>👍{quant}</button>
  )
}

const NovoPost = () => {

    const [texto, setTexto] = useState("");

    const publicar = (e) => {
        e.preventDefault(); //previne ação padrão do forms -> refresh
        if(!texto.trim()) return;
        alert(texto);
        setTexto("");
    }

    return (
        <>
            <form onSubmit={publicar}>
                <textarea value={texto} onChange={e => setTexto(e.target.value)} rows={3} cols={50} placeholder='Insira o texto do post'></textarea>
                <div>
                    <button type='submit'>Publicar</button>
                    <Like />
                    <button type="reset">Limpar</button>
                </div>
            </form>
            <p>Texto</p>
        </>
    )
}

export default NovoPost
