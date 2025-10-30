# 🌳 EcoRuta MX

Una plataforma de turismo sostenible y trazabilidad ambiental construida con **Stellar (Soroban)**, **Rust**, **TypeScript** y **React**.
---

## 🧭 Visión General

**EcoRuta MX** es una aplicación web completa diseñada para conectar a los viajeros con experiencias de turismo sostenible en México. La plataforma ataca un problema clave: el turismo tradicional a menudo genera sobreexplotación ambiental y deja poca derrama económica en las comunidades locales.

Nuestra solución es una **plataforma descentralizada** que utiliza la blockchain de **Stellar** y los smart contracts de **Soroban** para crear un ecosistema transparente. Los usuarios no solo descubren y reservan rutas ecológicas, sino que también son recompensados con **EcoTokens** por sus acciones sostenibles, creando un ciclo de impacto positivo.

### 🎯 Objetivos Principales

* **Conectar** a turistas con comunidades locales y experiencias sostenibles.
* **Incentivar** el comportamiento ecológico a través de recompensas tokenizadas (EcoTokens).
* **Garantizar** la transparencia y trazabilidad del impacto ambiental usando la blockchain de Stellar.
* **Fomentar** un sistema económico más justo para los operadores turísticos locales.

## ✨ Características Principales

* 🗺️ **Exploración de Rutas:** Un mapa interactivo (Leaflet/Mapbox) que muestra rutas y experiencias sostenibles verificadas.
* 🎟️ **Reservas Comunitarias:** Sistema para reservar tours y experiencias directamente con operadores locales.
* 💸 **Recompensas (EcoTokens):** Ganar tokens (ECO) por participar en actividades ecológicas (ej. reforestación, limpieza de playas, visitas a reservas).
* 📊 **Dashboard de Impacto:** Un perfil de usuario que muestra métricas claras del impacto positivo generado (CO₂ compensado, tokens ganados).
* 🛒 **Mercado Sostenible:** Una tienda donde los usuarios pueden canjear sus EcoTokens por descuentos, NFTs conmemorativos o futuras experiencias.
* 🔐 **Trazabilidad Blockchain:** Todas las recompensas y registros de impacto clave se almacenan de forma inmutable en la red Stellar (Testnet).

---

## ⚙️ Arquitectura y Stack Tecnológico

EcoRuta MX utiliza un stack moderno basado en TypeScript y Rust, con una clara separación entre el frontend, el backend y los contratos inteligentes en la blockchain.

### Frontend (React + TypeScript)
* **Framework:** React 18+ (Vite)
* **Lenguaje:** TypeScript
* **Estilos:** TailwindCSS

### Backend (Node.js + TypeScript)
* **Framework:** NestJS (o Express.js)
* **Lenguaje:** TypeScript
* **Funciones:**
    * API REST para gestionar usuarios, rutas y reservas.
    * Autenticación y gestión de sesiones (JWT).
    * Integración con la base de datos.

### Smart Contracts (Soroban + Rust)
* **Plataforma:** Soroban en la red Stellar (Testnet).
* **Lenguaje:** Rust
* **Contratos:**
    * Contrato principal del token. Gestiona la creación (recompensa), transferencia y canje de EcoTokens. Registra el balance de cada usuario.
    * Un registro on-chain para verificar y almacenar experiencias turísticas sostenibles y asociar sus métricas de impacto (CO₂ compensado, etc.).

### Base de Datos
* **Sistema:** PostgreSQL.
* **Uso:** Almacena datos de usuarios, perfiles, detalles de rutas turísticas, reservas e historial de métricas (que se consolidan desde la blockchain).

---
