# 📋 Formulario React — Unidad 2: Frameworks

> **Trabajo Práctico Experimental · Sesión 6**  
> Migración de formulario a React con Bootstrap y validaciones dinámicas.

---

## 🚀 Demo rápida

```
npm install && npm start
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 📌 Descripción del proyecto

Formulario de registro de usuario desarrollado con **React 19** y **Bootstrap 5**, que implementa:

- ✅ Validación en tiempo real con `useState`
- 🎨 Estilos responsivos con Bootstrap 5
- 🔐 Barra de fortaleza de contraseña
- 👁️ Toggle mostrar/ocultar contraseña
- 📱 Diseño mobile-first y responsivo
- ♿ Atributos de accesibilidad (aria-*)

---

## 🛠️ Tecnologías utilizadas

| Tecnología        | Versión  | Rol                          |
|-------------------|----------|------------------------------|
| React             | 19.x     | UI y manejo de estado        |
| Bootstrap         | 5.x      | Framework CSS                |
| Bootstrap Icons   | 1.x      | Iconos SVG                   |
| Create React App  | 5.x      | Scaffolding del proyecto     |
| JavaScript ES6+   | —        | Logica de validaciones       |

---

## 📁 Estructura del proyecto

```
formulario-react/
├── public/
│   └── index.html           # HTML base (punto de entrada)
├── src/
│   ├── index.js             # Punto de entrada React + importacion Bootstrap
│   ├── index.css            # Estilos globales complementarios
│   ├── App.js               # Componente raiz con layout principal
│   ├── App.css              # Estilos del componente App
│   ├── components/
│   │   ├── FormularioRegistro.js  # Formulario principal con useState
│   │   ├── InputField.js          # Input reutilizable con feedback visual
│   │   └── PasswordInput.js       # Contrasena con toggle y barra de fortaleza
│   └── utils/
│       └── validators.js          # Funciones puras de validacion
├── package.json
└── README.md
```

---

## Instalacion y ejecucion

### Prerrequisitos

- [Node.js](https://nodejs.org/) v16 o superior
- npm v8 o superior

### Pasos

```bash
# 1. Clona el repositorio
git clone https://github.com/TU_USUARIO/formulario-react.git

# 2. Entra al directorio del proyecto
cd formulario-react

# 3. Instala las dependencias
npm install

# 4. Inicia el servidor de desarrollo
npm start
```

La aplicacion se abrira automaticamente en [http://localhost:3000](http://localhost:3000).

---

## Reglas de validacion

| Campo       | Regla                                           |
|-------------|--------------------------------------------------|
| **Nombre**  | Minimo 3 caracteres. Solo letras y espacios.    |
| **Correo**  | Formato valido: usuario@dominio.com             |
| **Contrasena** | Minimo 8 caracteres. 1 mayuscula. 1 numero.  |

Las validaciones se ejecutan:
1. **Al salir del campo** (`onBlur`) — primera vez
2. **Mientras el usuario escribe** (`onChange`) — si ya toco el campo

---

## Sesiones de desarrollo

### Sesion 1 — Introduccion a React
- Proyecto creado con `npx create-react-app formulario-react`
- Componentes: `App.js`, `FormularioRegistro.js`, `InputField.js`, `PasswordInput.js`

### Sesion 2 — Estilos con Bootstrap
- Bootstrap instalado: `npm install bootstrap bootstrap-icons`
- Importado en `index.js`: `import 'bootstrap/dist/css/bootstrap.min.css'`
- Clases aplicadas: `container`, `row`, `col`, `card`, `form-control`, `btn`, `input-group`
- Diseno responsivo con grid de Bootstrap (`col-12 col-md-8 col-lg-5`)

### Sesion 3 — Validaciones dinamicas
- `useState` para controlar `value`, `error` y `touched` de cada campo
- Validaciones en `utils/validators.js` como funciones puras
- Mensajes de error dinamicos bajo cada campo (`is-valid` / `is-invalid`)
- Barra de fortaleza de contrasena con 5 niveles

---

## Caracteristicas visuales

- Encabezado con gradiente azul-violeta
- Card con sombra y animacion de entrada
- Iconos en cada campo (Bootstrap Icons)
- Feedback inmediato: borde verde o rojo segun validez
- Spinner durante el envio simulado
- Pantalla de exito al completar el registro

---

## Autor

**[Elias Daniel Ramos Guaman , Isaac Guillermo Chico Avendaño, kevin alejandro alfonso guaman ]**  
Estudiante - Materia: Frameworks de Desarrollo  
Fecha: Junio 2026

---

## Licencia

Este proyecto es de uso academico. Prohibida su distribucion o copia sin autorizacion.
