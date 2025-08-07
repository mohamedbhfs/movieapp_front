import z from 'zod';
export const Schema = z.object({
    ['First name']:z.string().min(1,'First name required'),
    ['Last name']:z.string().min(1,'Last name required'),
    Email:z.string().min(1,'Email required').and(z.email('Invalide email')),
    Password:z.string().min(8,'At least 8 characters long for password'),
});
