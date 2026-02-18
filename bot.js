const ccxt = require('ccxt');
const fs = require('fs');

const exchange = new ccxt.mexc({
    apiKey: process.env.apiKey, // 2. Usa el nombre exacto que pusiste en el .env
    secret: process.env.secret,
});
// Función para guardar eventos importantes en un archivo
function guardarLog(mensaje) {
    const timestamp = new Date().toLocaleString();
    const linea = `[${timestamp}] ${mensaje}\n`;
    fs.appendFileSync('bot_log.txt', linea);
    console.log(linea.trim());
}

async function verificarLiquidez(simbolo, cantidadNecesitada) {
    // Ponemos un try/catch interno para errores específicos de la API
    try {
        const orderBook = await exchange.fetchOrderBook(simbolo, 5);
        const mejorVendedor = orderBook.asks[0][0];
        const volumenDisponible = orderBook.asks[0][1];

        if (volumenDisponible >= cantidadNecesitada) {
            return mejorVendedor;
        }
        return null;
    } catch (e) {
        // Si falla la consulta de liquidez, devolvemos null para que el ciclo salte
        return null;
    }
}

async function ejecutarCiclo() {
    // --- TRY CATCH PRINCIPAL (Protección contra cortes de internet) ---
    try {
        const inversion = 100;
        const p1 = 'BTC/USDT', p2 = 'ETH/BTC', p3 = 'ETH/USDT';

        // 1. Obtener precios con validación de liquidez
        const precio1 = await verificarLiquidez(p1, 0.001);
        const precio2 = await verificarLiquidez(p2, 0.01);
        
        // Si alguno falla por red o liquidez, salimos de este ciclo silenciosamente
        if (!precio1 || !precio2) return;

        const tickers = await exchange.fetchTickers([p3]);
        const precio3 = tickers[p3].bid;

        // 2. Lógica matemática
        const finalUSDT = (inversion / precio1 / precio2) * precio3;
        const profit = finalUSDT - inversion;

        // 3. Registro de resultados
        if (profit > 0.05) { // Solo guardamos si el profit supera los 5 centavos (ajustable)
            guardarLog(`🚀 OPORTUNIDAD: +${profit.toFixed(4)} USDT | Triángulo: ${p1}->${p2}->${p3}`);
        } else {
            console.log(`Buscando... Profit actual: ${profit.toFixed(4)}`);
        }

    } catch (error) {
        // Si hay un corte de internet, el error caerá aquí
        // En lugar de cerrarse, el bot espera 5 segundos y vuelve a intentar
        guardarLog(`❌ ERROR DE RED O API: ${error.message}. Reintentando en el próximo ciclo...`);
    }
}

// Arrancar el bot cada 5 segundos
console.log("Bot iniciado. Monitoreando MEXC con protección contra cortes...");
setInterval(ejecutarCiclo, 5000);