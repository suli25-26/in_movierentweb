
const host = 'http://localhost:8000/api/movies'

function getMovies() {
    const url = host;
    const token = localStorage.getItem('token')
    return fetch(url, {
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    .then(respone => respone.json())
    .then(result => {
        return result
    })
}
function createMovie(movie) {}

export { getMovies, createMovie }
