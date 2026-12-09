# Para Vihami 💛

Una landing page romántica, personalizada y hecha con mucho cariño como regalo digital para Vihami.

## ✨ Qué incluye

- Pantalla de bienvenida con sobre y transición cinematográfica.
- Sección principal (hero) con mensaje dedicado.
- Contador en tiempo real desde el inicio de la relación (zona horaria de Perú).
- Tarjetas interactivas con "cositas que amo de ti".
- Galería de recuerdos estilo Polaroid (con visor en pantalla completa).
- Reproductor musical con estética de tocadiscos.
- Sección especial 11:11 con deseo.
- Carta interactiva con animación de escritura.
- Jardín de girasoles interactivo.
- Mensajes sorpresa aleatorios.
- Cupones de amor (con opción de compartir/copiar).
- Sorpresa final y pequeños easter eggs.

## 🧰 Tecnologías

- React + Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- GitHub Pages (deploy con GitHub Actions)

## 📁 Estructura del proyecto

```text
.
├── public/
│   ├── images/
│   │   └── memories/          # Fotos/ilustraciones de recuerdos
│   └── music/                 # Archivos MP3 (opcional, con permiso de uso)
├── src/
│   ├── components/            # Componentes reutilizables (estrellas, girasol, etc.)
│   ├── sections/              # Secciones de la página
│   ├── data/
│   │   └── loveContent.js     # ⭐ Archivo central para personalizar contenido
│   ├── utils/
│   │   └── asset.js           # Helper para rutas con base de GitHub Pages
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .github/workflows/deploy.yml
└── vite.config.js
```

## 💌 Personalización (lo más importante)

Casi todo se puede editar desde un solo archivo:

**`src/data/loveContent.js`**

Ahí puedes cambiar:

- Nombres (`couple.to`, `couple.from`)
- Fecha de inicio (`couple.startDate`) y zona horaria
- Textos del hero, bienvenida, contador, carta, 11:11, final
- Tarjetas de "cosas que amo de ti"
- Recuerdos (fotos y frases)
- Canciones
- Mensajes sorpresa
- Cupones
- Textos de easter eggs

### Fecha del contador

La fecha está en formato ISO con zona horaria de Perú (UTC-5):

```js
startDate: "2026-11-29T00:00:00-05:00",
timezone: "America/Lima",
```

Si necesitas cambiarla, conserva el formato para evitar diferencias por zona horaria.

## 📸 Cómo cambiar las fotos/recuerdos

1. Coloca tus imágenes en `public/images/memories/`.
2. Actualiza la lista en `src/data/loveContent.js` dentro de `memories.items`.

Ejemplo:

```js
{
  src: "/images/memories/foto-1.webp",
  caption: "Un momento bonito contigo.",
  alt: "Nosotros en un día especial"
}
```

Recomendaciones:
- Usa formatos livianos como **WebP** o **AVIF**.
- Nombres simples sin espacios (ej: `foto-playa.webp`).
- Tamaño recomendado: ancho 1200px aprox. (o menos) para que cargue rápido en celular.

> La página ya incluye ilustraciones SVG de ejemplo para que se vea bonita incluso antes de poner fotos reales.

## 🎵 Cómo agregar música

Por derechos de autor, el proyecto **no incluye canciones descargadas**. Puedes usar archivos de audio que tengas permiso para usar.

1. Coloca tus archivos en `public/music/`.
2. Revisa/ajusta las rutas en `src/data/loveContent.js` dentro de `music.tracks`.

Ejemplo:

```js
{
  title: "Yellow",
  artist: "Coldplay",
  src: "/music/yellow.mp3",
  externalUrl: "https://www.youtube.com/watch?v=yKNxeF4KMsY",
  platform: "YouTube"
}
```

Notas:
- Si el archivo local no existe, el reproductor mostrará un aviso y podrás abrir el enlace externo.
- La música solo inicia después de una interacción del usuario (mejor compatibilidad con móviles).

## ▶️ Ejecutar en local

### Requisitos
- Node.js 18+ (recomendado 20)
- npm

### Pasos

```bash
npm install
npm run dev
```

Luego abre la URL que te muestra Vite (normalmente `http://localhost:5173`).

## 🏗️ Build de producción

```bash
npm run build
npm run preview
```

## 🚀 Publicar en GitHub Pages

Este proyecto ya está preparado para desplegarse en GitHub Pages con GitHub Actions.

### 1. Configuración de Vite

En `vite.config.js` la base está configurada para el repositorio:

```js
base: '/para-vihami/'
```

Si cambias el nombre del repositorio, actualiza también este valor.

### 2. Crear/subir el repositorio

Nombre sugerido del repositorio: **`para-vihami`**

```bash
git init
git add .
git commit -m "Crear regalo digital para Vihami"
git branch -M main
git remote add origin https://github.com/Jack964272749/para-vihami.git
git push -u origin main
```

### 3. Activar GitHub Pages

En GitHub:
- Ve a **Settings → Pages**
- En **Build and deployment / Source**, selecciona **GitHub Actions**

El workflow `.github/workflows/deploy.yml` se encargará de compilar y publicar.

### URL esperada

`https://jack964272749.github.io/para-vihami/`

## 📱 Notas de diseño móvil

- Diseño Mobile First.
- Probado para verse bien en pantallas pequeñas (incluyendo 375px, 390px y 430px de ancho).
- Respeta `prefers-reduced-motion` para reducir animaciones si el usuario lo prefiere.
- La música no se reproduce automáticamente sin interacción (requisito de navegadores móviles).

## 🔒 Privacidad

Este proyecto no usa backend ni servicios de pago. Evita agregar datos sensibles (teléfonos privados, chats, direcciones, etc.) dentro del código o del contenido.

---

Hecho con cariño por **Jack** para **Vihami**.
