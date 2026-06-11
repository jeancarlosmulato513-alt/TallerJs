// Seleccionar el formulario y el input
let formulario = document.querySelector("#formulario");
let nombreInput = document.querySelector("#nombre");

// Un solo evento para el envío del formulario
formulario.addEventListener("submit", function(event) {
    // Evitar que la página se recargue al enviar el formulario
    event.preventDefault(); 

    console.log("Formulario enviado");
    
    // Capturar y mostrar el valor del input en el momento del envío
    console.log(nombreInput.value); 
});