'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const createSchema = z.object({
  eventId: z.string().uuid('Missing event'),
  contributorId: z.string().uuid('Pick a member'),
  amount: z.coerce.number().positive('Amount must be greater than 0'),
});

export async function createContributionAction(formData: FormData) {
  const parsed = createSchema.safeParse({
    eventId: formData.get('eventId'),
    contributorId: formData.get('contributorId'),
    amount: formData.get('amount'),
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? 'Invalid input');
  }

  const { eventId, contributorId, amount } = parsed.data;

  const contribution = await prisma.contribution.upsert({
    where: {
      eventId_contributorId: { eventId, contributorId },
    },
    update: { amount: { increment: amount } },
    create: { eventId, contributorId, amount },
  });

  revalidatePath(`/events/${contribution.eventId}`);
  revalidatePath('/dashboard');
  redirect(`/events/${contribution.eventId}`);
}

// ─── NEW: set an absolute amount ─────────────────────────────
const updateSchema = z.object({
  id: z.string().uuid('Missing contribution'),
  amount: z.coerce.number().positive('Amount must be greater than 0'),
});

export async function updateContributionAction(formData: FormData) {
  const parsed = updateSchema.safeParse({
    id: formData.get('id'),
    amount: formData.get('amount'),
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? 'Invalid input');
  }

  const contribution = await prisma.contribution.update({
    where: { id: parsed.data.id },
    data: { amount: parsed.data.amount },
    select: { eventId: true },
  });

  revalidatePath(`/events/${contribution.eventId}`);
  revalidatePath('/dashboard');
}

// ─── NEW: delete the row entirely ────────────────────────────
const deleteSchema = z.object({
  id: z.string().uuid('Missing contribution'),
});

export async function deleteContributionAction(formData: FormData) {
  const parsed = deleteSchema.safeParse({ id: formData.get('id') });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? 'Invalid input');
  }

  const contribution = await prisma.contribution.delete({
    where: { id: parsed.data.id },
    select: { eventId: true },
  });

  revalidatePath(`/events/${contribution.eventId}`);
  revalidatePath('/dashboard');
}