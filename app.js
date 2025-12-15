
import { registrarDestino, mostrarItinerario } from "./viajes.js";

// Iniciar la aplicación
const iniciarApp = () => {
    // Registrar destinos
    registrarDestino("Paris", "2024-06-15", "Avión");
    registrarDestino("Londres", "2024-07-01", "Tren");

    // Mostrar itinerario
    mostrarItinerario();
};

// Ejecutar la aplicación
console.log("Iniciando aplicación de planificación de viajes...");
iniciarApp();