import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { actions, pages, middleware } from 'astro/hono';


const app = new Hono();

app.use(logger());
app.use(actions());
app.use(middleware());
app.use(pages());


export default app;
