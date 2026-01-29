# 📱 Servicio Técnico App

Aplicación móvil **multiplataforma** desarrollada con **Expo (React Native)** para la gestión de **servicios técnicos y presupuestos**, conectada a una **API REST** como backend.

Está pensada para técnicos o pequeñas empresas que brindan servicios como instalación y mantenimiento de **cámaras de seguridad, kits, DVRs y cableado**, permitiendo administrar todo desde el celular.

---

## 🧩 Descripción

**Servicio Técnico App** es una aplicación creada con **TypeScript** y **Expo** que permite:

- 📋 Listar presupuestos obtenidos desde una **API REST**
- ➕ Crear nuevos presupuestos
- 🔍 Ver el detalle de cada presupuesto
- 🗓 Gestionar fechas y estados de los trabajos
- 📦 Administrar productos asociados
- 🌙 Interfaz en **modo oscuro**
- 📲 Soporte para **Android** (compatible con iOS)

La app funciona como **cliente móvil**, separando frontend y backend, aplicando buenas prácticas de arquitectura.

---

## 🧰 Tecnologías utilizadas

- React Native
- Expo
- Expo Router
- TypeScript
- API REST
- Android
- React Hooks
- Componentes reutilizables

---

## 🔌 Comunicación con la API

La aplicación consume una **API REST externa** para:

- Obtener listados de presupuestos
- Consultar detalles por ID
- Crear nuevos registros
- Mantener la información centralizada

La comunicación se realiza mediante **requests HTTP (GET / POST)**, permitiendo una arquitectura desacoplada y escalable.

---

## 🚀 Comenzando

Estas instrucciones te permitirán ejecutar el proyecto en tu entorno local o en un emulador.

---

## 📋 Prerrequisitos

Antes de comenzar, necesitás tener instalado:

- **Node.js** (v16 o superior)
- **npm** o **yarn**
- **Expo CLI**

  ```bash
  npm install -g expo-cli
  ```

> Es necesario tener instalado el **.NET SDK**.

---

## 🔧 Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/codewitheduardo/servicio-tecnico-app.git
cd servicio-tecnico-app

```

2. Instalar dependencias:

```bash
npm install
```

3. Ejecutar la aplicación:

```bash
npx expo start
```

4. Abrir en:
- Emulador Android
- Dispositivo físico con Expo Go

---

## 🚧 Estado del proyecto

🟢 **Activo**

Proyecto funcional en desarrollo activo, con foco en buenas prácticas, arquitectura desacoplada y escalabilidad.

---

## ✍️ Autor

**Eduardo Monzón**  
GitHub: https://github.com/codewitheduardo
