import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'users.json');

export interface User {
    id: string;
    email: string;
    password?: string; // Hashed
    name?: string;
    provider: 'email' | 'google' | 'github';
}

function getUsers(): User[] {
    if (!fs.existsSync(DB_PATH)) {
        return [];
    }
    try {
        const data = fs.readFileSync(DB_PATH, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

function saveUsers(users: User[]) {
    fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2));
}

export const db = {
    findUserByEmail: (email: string) => {
        const users = getUsers();
        return users.find(u => u.email === email);
    },
    createUser: (user: User) => {
        const users = getUsers();
        users.push(user);
        saveUsers(users);
        return user;
    }
};
