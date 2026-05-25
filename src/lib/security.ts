import orm from "./db";

type SessionData = {
    userId: number;
}

export async function checkSession(token: string): Promise<{ valid: boolean; userId?: number }> {
    const session = await orm.getFirst<SessionData>({
        table: 'sessions',
        idField: 'id',
        fields: {
            userId: 'user_id',
        },
        where: ['token = ? AND expires_at > NOW()'],
    }, [token]);

    if(session) {
        return { valid: true, userId: session.userId };
    } else {
        return { valid: false };
    }
}