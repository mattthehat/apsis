import { defineMiddleware } from 'astro:middleware';
import { resolveRoute } from './lib/router';
import { validateSession, checkRouteAccess } from './lib/security';
import config from './lib/config';

export const onRequest = defineMiddleware(async (context, next) => {
    const token = context.cookies.get(config.sessionName)?.value;

    const [route, session] = await Promise.all([
        resolveRoute(context.url.pathname),
        token ? validateSession(token) : Promise.resolve(null),
    ]);

    if (route) {
        if (route.secure) {
            if (!session) return context.redirect(config.authRedirect);
            const allowed = await checkRouteAccess(route.id, session.groupId);
            if (!allowed) return context.redirect(config.authRedirect);
        }
        context.locals.route = route;
    }

    if (session) {
        context.locals.session = session;
    }

    return next();
});
