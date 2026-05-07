const btnMostrarInfo = document.querySelector('#btnMostrar')
const pInfo = document.querySelector('#info')

// Esta funcion llama al API para devolver los datos 
const llamarAPI = async () => {

    let conexion = false

    if (!conexion) {
        throw ('Erro: connexion perdida')
    }

    let alumno = { nombre: 'Pepe', correo: 'pepe@example.com' }
    return alumno
}


btnMostrarInfo.addEventListener('click', () => {
    mostrarInfo()
})

const mostrarInfo = async () => {

    await llamarAPI().then(resp => pInfo.textContent = `Nombre: ${resp.nombre} ------- correo: ${resp.correo}`)
        .catch(err => pInfo.textContent = err)
} 
