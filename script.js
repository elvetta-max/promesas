const btnMostrarInfo = document.querySelector('#btnMostrar')
const pInfo = document.querySelector('#info')


// Esta funcion llama al API para devolver los datos 
const mostrarInfo = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let conexion = true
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


btnMostrarInfo.addEventListener('click', () => {

    mostrarInfo().then(resolve => {
        let texto = `Nombre: ${resolve.nombre} \t Correo: ${resolve.correo}`
        pInfo.textContent = texto
    })
        .catch(reject => {
            pInfo.textContent = reject
        })
})