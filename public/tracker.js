/**
 * SDK DE TELEMETRÍA AUTOMÁTICO - SAAS TRACKER
 * Ubicación Física: portfolio-web/public/tracker.js
 */
(function () {
    // 1. Interceptamos los parámetros dinámicos de la barra de direcciones (?ref=)
    const urlParams = new URLSearchParams(window.location.search);
    let tokenReclutador = urlParams.get('ref');

    // 2. Patrón de Resiliencia: Si navega a otra pestaña sin el parámetro, recuperamos la sesión
    if (!tokenReclutador) {
        tokenReclutador = window.localStorage.getItem('active_ref');
    }

    // 3. Si el token existe por cualquiera de las dos vías, despachamos el impacto de red
    if (tokenReclutador) {
        // Congelamos la clave en el almacenamiento del navegador para mantener el traqueo entre vistas
        window.localStorage.setItem('active_ref', tokenReclutador);

        // Preparamos la carga útil con el nombre exacto que espera recibir el DTO de C#
        const payload = JSON.stringify({
            refParam: tokenReclutador
        });

        // Endpoint local seguro de tu nueva Web API Kestrel aislada
        const endpointApi = "https://localhost:7021/api/tracker/log";

        // BALIZA DE RED NATIVA (sendBeacon): Asegura el viaje del dato aunque el reclutador cierre la pestaña
        const disparoExitoso = navigator.sendBeacon(endpointApi, payload);
        
        if (disparoExitoso) {
            console.log("[TRACKER TELEMETRY] Impacto de red registrado de forma conforme.");
        }
    }
})();
