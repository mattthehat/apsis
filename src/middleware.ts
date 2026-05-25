import { defineMiddleware } from 'astro:middleware';
import { resolveRoute } from './lib/router';

export const onRequest = defineMiddleware(async (context, next) => {

    console.log(context);
    

    const route = await resolveRoute(context.url.pathname);
    if (route) {
        context.locals.route = route;
    }
    return next();
});
