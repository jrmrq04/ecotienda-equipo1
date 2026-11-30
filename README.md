<h1>Como ejecutar la página de ElectroVerde</h1>

<p>Antes de ejecutar se necesita cumplir con estos requisitos:</p>

<h2>Requisitos</h2>

<p>- Node.js con npm en sus últimas versiónes</p>
<p>- Asegurarse que tenga Next.js instalado en la carpeta</p>

<h2>Pasos para ejecutar</h2>

<h3>Paso 1.</h3>

<p>Descargar el <a href="https://github.com/jrmrq04/ecotienda-equipo1/releases/tag/ea3" rel="external">código fuente</a></p>

<h3>Paso 2.</h3>

<p>Instalar node_modules en la carpeta principal del proyecto y la carpeta del API del proyecto:</p>
<p>Entrando a Node.js command prompt, se usan los siguientes comandos:</p>

<p><strong>Instalación para la carpeta principal:</strong></p>

<p>cd "Ruta del proyecto sin las comillas"</p>
<p>npm install</p>

<p><strong>Instalación para el API</strong></p>

<p>cd "Ruta del proyecto sin las comillas"/app/api</p>
<p>npm install</p>

<h3>Paso 3.</h3>

<p>Crear la base de datos en ahí mismo usando el comando:</p>

<p>cd "Ruta del proyecto sin las comillas"/app/api</p>
<p>npm run crear-bd</p>

<h3>Paso 4.</h3>

<p>Levantar el API usando el comando:</p>

<p>cd "Ruta del proyecto sin las comillas"/app/api</p>
<p>npm run dev</p>

<p>Esto levantará el API con http://localhost:3001</p>
<p>Si se cierra la ventana, el API se detiene</p>

<h3>Paso 5.</h3>

<p>Abrir otra ventana de Node.js command prompt</p>

<p>Se abre otra ventana para correr el frontend</p>
<p>Luego escribir este comando</p>

<p>cd "Ruta del proyecto sin las comillas"/app</p>
<p>npm run dev</p>

<p>Por último entrar a <a href="http://localhost:3000/front">http://localhost:3000/front</a></p>
