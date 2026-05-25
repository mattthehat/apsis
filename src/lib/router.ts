import orm from './db';

function normaliseSlug(pathname: string): string {
  let slug = pathname.toLowerCase();
  if (slug !== '/' && slug.endsWith('/')) {
    slug = slug.slice(0, -1);
  }
  return slug || '/';
}


export type Block = {
    id: number;
    routeId: number;
    html: string | null;
    component: string;
}

export type Route = {
    id: number;
    parentId: number | null;
    showInMenu: boolean;
    slug: string;
    title: string;
    description: string | null;
    status: 'published' | 'draft';
    layout: string;
    secure: boolean;
    blocks?: Block[];
}

export async function resolveRoute(pathname: string): Promise<Route | null> {
    const route = await orm.getFirst<Route>({
        table: 'routes',
        idField: 'id',
        fields: {
            id: 'id',
            slug: 'slug',
            title: 'title',
            status: 'status',
            secure: 'is_secure',
            layout: 'layout',
        },
        where: ['slug = ?'],
    }, [normaliseSlug(pathname)]);



    if(route) {
        const blocks = await orm.getData<Block>({
            table: 'blocks',
            idField: 'id',
            fields: {
                id: 'id',
                routeId: 'route_id',
                html: 'html',
                component: 'component',
            },
            where: ['route_id = ?'],
            orderBy: 'sort_order',
            orderDirection: 'ASC',
        }, [route.id]);
        route.blocks = blocks.rows;
    }

    return route;
}
