# 🚀 Crypto Arbitrage Radar - MEXC Edition

Este es un bot de **Arbitraje Triangular** desarrollado en **Node.js** que escanea en tiempo real oportunidades de ganancia en el exchange **MEXC**. Aprovecha la política de **0% comisiones** de MEXC para detectar ineficiencias de mercado y notificarlas instantáneamente vía **Telegram**.

## 🛠️ Tecnologías utilizadas
* **Node.js**: Entorno de ejecución para la lógica del servidor.
* **CCXT**: Librería estándar para la conexión con APIs de Exchanges.
* **Telegram Bot API**: Para notificaciones push en tiempo real al celular.
* **PM2**: Gestión de procesos para asegurar el funcionamiento 24/7.
* **Dotenv**: Gestión nativa de variables de entorno para seguridad de credenciales.

## 📈 Características Principales
- **Radar Multipar**: Escaneo automático de todas las combinaciones posibles de triángulos (USDT -> Moneda A -> Moneda B -> USDT).
- **Delta Neutral**: La estrategia busca ganancias sin exposición a la tendencia del mercado.
- **Validación de Liquidez**: Análisis del *Order Book* para evitar el deslizamiento (*slippage*) de precios.
- **Resiliencia**: Manejo de errores (`try/catch`) diseñado para conexiones inestables o microcortes de red.
- **Logs Persistentes**: Registro histórico de todas las oportunidades detectadas en archivos locales.

## ⚙️ Configuración y Uso

### 1. Requisitos
- Node.js (v20.6 o superior recomendado para soporte nativo de `.env`).
- API Keys de MEXC (Solo lectura/Trade, nunca Retiros).
- Bot de Telegram creado vía

- ✨ Author
Created by Pablo Germán Jiménez
Design inspired by 💥 hip-hop vibes from Bboy Linkin
###### [Access to profile GitHub](https://github.com/Pablo-German-Jimenez)💻
###### [Access to profile Linkedin](https://www.linkedin.com/in/pablo-german-jimenez-0b706a200/)📊
💥 Breaker-boy forever🎵

![🔥#Bboys on fire 🎵 ](https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExeG11M2dtOHdnYWUxN3N6NTFoZ2t5Z24xcmV5djJjcjI4ODlyZ3duZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ANFZtmUiXncuUmKMwY/giphy.gif)
---
