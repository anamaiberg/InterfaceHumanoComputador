const posts = [
    { id: 1, autor: "Ana", texto: "Primeiro post!" },
    { id: 2, autor: "Leo", texto: "React é top!" },
];

const Post = ({ id, autor, texto }) => {
    return (
        <article>
            <strong>{id}</strong> - <span>{autor}</span>
            <p>{texto}</p>
        </article>
    )
}

const Feed = () => {
    return (
        <div>
            {posts.map(post => <Post key={post.id} {...post} />)}
            //transforma objeto em componente e imprime
            ///... abre o objeto, transforma chave e valor em variaveis e passa via prop
        </div>
    )
}

export default Feed
//para importar o componente no App.jsx e trabalharmos comseparação de arquivos em vez de copiar e colar o componente lá