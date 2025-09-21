// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = []; // Arreglo para almacenar los nombres de los amigos

function agregarAmigo() { // Función para agregar un nuevo nombre a la lista de amigos
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if (nombre === '') { // Verifica si el campo de texto está vacío
        alert('Por favor, inserte un nombre');
        return;
    }

    amigos.push(nombre); // Agrega el nombre
    actualizarLista(); // Llama a la función para actualizar la lista
    input.value = ''; // Limpia el campo de texto para agregar otro amigo
}

function actualizarLista() { // Función para actualizar la lista de nombres en la interfaz
    const lista = document.getElementById('listaAmigos'); // Obtiene id 'listaAmigos' del HTML
    lista.innerHTML = ''; //Limpia la lista antes de agregar nuevos amigos
    for (let i = 0; i < amigos.length; i++) {
        // Crea un nuevo elemento <li> para cada nombre
        lista.innerHTML += `<li>${amigos[i]}</li>`;
    }
}

function sortearAmigo() { // Función para realizar el sorteo del amigo secreto
    const resultadoLista = document.getElementById('resultado'); // Obtiene id 'resultado' del HTML
    
    if (amigos.length === 0) { // Verifica si no hay nombres
        alert('Agrega al menos un nombre antes de sortear');
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * amigos.length); // Genera un índice aleatorio usando Math.random() y Math.floor()
    
    const amigoSecreto = amigos[indiceAleatorio]; // Obtiene el nombre del amigo secreto usando el índice aleatorio
    
    resultadoLista.innerHTML = `<li>¡El amigo secreto es: ${amigoSecreto}!</li>`; // Actualiza el contenido del elemento <ul id="resultado"> con el nombre sorteado
}