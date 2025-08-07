import z from 'zod';

export const Schema = z.object({
    Email:z.string().min(1,'Email required').and(z.email('Invalide email')),
    Password:z.string('Password required').min(1,'Password required').min(8,'Incorrect password'),
});
