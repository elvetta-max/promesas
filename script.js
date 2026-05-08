const btnMostrarInfo = document.querySelector('#btnMostrar')
const pInfo = document.querySelector('#info')


// Esta funcion llama al API para devolver los datos 
const getData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let conexion = false
            if (conexion) {
                let alumno = {
                    nombre: 'Pepe',
                    correo: 'pepe@example.com'
                }
                resolve(alumno)
            } else {
                let error = 'Error conexion perdida'
                reject(error)
            }
        }, 2000);
    })
}

const showUserData = async () => {

    try {
        let usuario = await getData()
        let texto = `Nombre: ${usuario.nombre} \t Correo: ${usuario.correo}`
        pInfo.textContent = texto
    } catch (error) {
        pInfo.textContent = error
    }
}

btnMostrarInfo.addEventListener('click', () => {

    showUserData();
})
