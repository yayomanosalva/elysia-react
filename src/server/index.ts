import { renderToReadableStream } from 'react-dom/server';
import { Elysia } from 'elysia';
import App from '../app/App';

const app = new Elysia();

// Servidor de archivos estáticos (optimizado)
app.get('/static/*', async ({ request }) => {
    const path = new URL(request.url).pathname;
    const file = Bun.file(`./dist${path}`);
    return (await file.exists()) ? file : new Response('Not found', { status: 404 });
});

// SSR con React 19
app.get('/', async () => {
    const stream = await renderToReadableStream(`
        <html>
        <head>
        <title>React 19 + Elysia SSR </title>
        < link href = "/static/styles.css" rel = "stylesheet" />
        </head>
        < body >
        <div id="root" >
        <App /> {/ * Aquí se usa correctamente como componente */}
        </div>
        < script src = "/static/client.js" type = "module" > </script>
        </body>
        </html>
        `
    );

    return new Response(stream, {
        headers: { 'Content-Type': 'text/html' }
    });
});

app.listen(3000);
console.log('🚀 SSR streaming en http://localhost:3000');