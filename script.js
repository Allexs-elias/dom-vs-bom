// Arreglo con 5 ciudades
const ciudades = [
    "Tijuana",
    "Ciudad de México",
    "Guadalajara",
    "Monterrey",
    "Puebla"
];

// Mostrar las ciudades en la consola usando forEach
ciudades.forEach(function(ciudad) {
    console.log(ciudad);
});

// Obtener el botón y la lista del HTML
const boton = document.getElementById("btnMostrar");
const lista = document.getElementById("listaCiudades");

// Cuando se presiona el botón
boton.addEventListener("click", function() {

    // Limpiar la lista para que no se repita
    lista.innerHTML = "";

    // Recorrer el arreglo de ciudades
    ciudades.forEach(function(ciudad) {

        // Crear un elemento <li>
        const item = document.createElement("li");

        // Agregar el nombre de la ciudad
        item.textContent = ciudad;

        // Agregar el <li> a la lista <ul>
        lista.appendChild(item);
    });
});
