import z from 'zod';

export const Schema = z
  .object({
    'Current password': z.string().min(8, 'Incorrect password'),
    'New password':  z.string().min(8, 'At least 8 characters long for password'),
    'Confirm new password':z.string(),
  })
  .refine(
    (data) => data['New password'] === data['Confirm new password'],
    {
      message: 'Passwords do not match',
      path: ['Confirm new password'],
    }
  );
