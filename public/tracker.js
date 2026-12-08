// (function () {
//     const urlParams = new URLSearchParams(window.location.search);
//     let tokenReclutador = urlParams.get('ref');

//     if (!tokenReclutador) {
//         tokenReclutador = window.localStorage.getItem('active_ref');
//     }

//     if (tokenReclutador) {
//         window.localStorage.setItem('active_ref', tokenReclutador);

//         const payload = JSON.stringify({
//             refParam: tokenReclutador
//         });

//         const endpointApi = "https://localhost:7021/api/tracker/log";

//         const disparoExitoso = navigator.sendBeacon(endpointApi, payload);
        
//         if (disparoExitoso) {
//             console.log("[TRACKER TELEMETRY] Impacto de red registrado de forma conforme.");
//         }
//     }
// })();
