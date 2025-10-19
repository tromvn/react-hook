import { useState, useEffect } from "react";
import './PostsList.css'

function PostLists() {
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(Response => {
                if (!Response.ok) {
                    throw new Error('Error al cargar los datos')
                }
                return Response.json()
            })
            .then(json => {
                setPost(json)
                setError(null)
            })
            .catch((error) => {
                console.log("Error en fetch", error)
                setError(error.message)
                setPost(null)
            })

            .finally(() => setLoading(false))
    }, [])

    if (loading) return <div className='container my-5 text-center'><p>Cargando publicación...</p></div>

    if (error) return <div className='container my-5 text-center'><p>Error: {error}</p></div>

    if (!post) return <div className='container my-5 text-center'><p>No se encontraron posts de la publicación</p></div>


    const firstTenPosts = post.slice(0, 10);

    return (

        <>
            <ul>
                {firstTenPosts.map((post) => (

                    <li key={post.id}>
                        <div className="card">
                            <div className="card-body">
                                <h4 className="card-title">{post.title}</h4>
                                <p className="card-text">{post.body}</p>
                                <p className="card-text">by reporter: {post.id}</p>
                            </div>
                        </div>
                    </li>

                ))}
            </ul>
        </>
    )
}

export default PostLists