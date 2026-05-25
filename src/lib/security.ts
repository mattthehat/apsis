import orm from './db';
import cypto from 'crypto';

export type Session = {
    userId: number;
    groupId: number;
}

export async function validateSession(token: string): Promise<Session | null> {
    return orm.getFirst<Session>({
        table: 'sessions',
        idField: 'id',
        fields: {
            userId: 'user_id',
            groupId: 'users.group_id',
        },
        joins: [{
            type: 'INNER',
            table: 'users',
            on: 'users.id = sessions.user_id',
        }],
        where: ['token = ?', 'expires_at > NOW()', 'users.is_active = 1'],
    }, [token]);
}

export async function checkRouteAccess(routeId: number, groupId: number): Promise<boolean> {
    const restricted = await orm.getFirst({
        table: 'route_access',
        idField: 'route_id',
        fields: { routeId: 'route_id' },
        where: ['route_id = ?'],
    }, [routeId]);

    if (!restricted) return true;

    const allowed = await orm.getFirst({
        table: 'route_access',
        idField: 'route_id',
        fields: { routeId: 'route_id' },
        where: ['route_id = ?', 'group_id = ?'],
    }, [routeId, groupId]);

    return allowed !== null;
}


export async function createSession(userId: number): Promise<string> {
    const token = generateToken();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(); // 7 days

    await orm.insertData(
        'sessions',
        {
            user_id: userId,
            token,
            expires_at: expiresAt,
        },
    );

    return token;
}

export async function destroySession(token: string): Promise<void> {
    await orm.deleteData('sessions', {
        token,
    });
}

function generateToken(): string {
    return cypto.randomBytes(32).toString('hex');
}