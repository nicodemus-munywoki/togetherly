'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const memberSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .max(100, 'First name is too long')
      .optional()
      .transform((v) => (v === '' ? undefined : v)),
    lastName: z
      .string()
      .trim()
      .max(100, 'Last name is too long')
      .optional()
      .transform((v) => (v === '' ? undefined : v)),
  })
  .refine((v) => v.firstName || v.lastName, {
    message: 'Provide at least a first or last name',
    path: ['firstName'],
  });

export async function createMemberAction(formData: FormData) {
  const parsed = memberSchema.safeParse({
    firstName: formData.get('firstName') ?? undefined,
    lastName: formData.get('lastName') ?? undefined,
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? 'Invalid input');
  }

  const member = await prisma.member.create({
    data: {
      firstName: parsed.data.firstName ?? null,
      lastName: parsed.data.lastName ?? null,
    },
  });

  revalidatePath('/members');
  revalidatePath('/contribution/new');
  redirect(`/members`);
}