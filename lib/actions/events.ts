'use server';
import { redirect } from 'next/navigation';
import { getAuthSession } from '../auth/server';
import { prisma } from '../prisma';

type ParseResult =
  | {
      ok: true;
      data: {
        title: string;
        description: string | null;
        location: string | null;
        eventDate: Date | null;
      };
    }
  | { ok: false; error: string };

function parseCreateEvent(formData: FormData): ParseResult {
  const title = String(formData.get('title') ?? '').trim();
  if (title.length < 3 || title.length > 120) {
    return { ok: false, error: 'Title must be between 3 and 120 characters.' };
  }

  const description = String(formData.get('description') ?? '').trim();
  const location = String(formData.get('location') ?? '').trim();

  const rawDate = String(formData.get('eventDate') ?? '').trim();
  let eventDate: Date | null = null;
  if (rawDate.length) {
    // "YYYY-MM-DD" -> local midnight Date
    const [y, m, d] = rawDate.split('-').map(Number);
    const parsed = new Date(y, m - 1, d);
    if (
      !y || !m || !d ||
      Number.isNaN(parsed.getTime())
    ) {
      return { ok: false, error: 'Please provide a valid date.' };
    }
    eventDate = parsed;
  }

  return {
    ok: true,
    data: {
      title,
      description: description.length ? description.slice(0, 2000) : null,
      location: location.length ? location.slice(0, 200) : null,
      eventDate,
    },
  };
}

export async function createEventAction(formData: FormData) {
  const session = await getAuthSession();
  const userId = session?.data?.user.id;
  if (!userId) {
    throw new Error('You must be signed in to create an event.');
  }

  const parsed = parseCreateEvent(formData);
  if (!parsed.ok) {
    throw new Error(parsed.error);
  }
  const input = parsed.data;

  let createdId: string;
  try {
    const created = await prisma.event.create({
      data: {
        ownerId: userId,
        title: input.title,
        description: input.description,
        location: input.location,
        eventDate: input.eventDate,
      },
    });
    createdId = created.id;
  } catch (error) {
    console.error('Error creating event:', error);
    throw new Error('Failed to create event.');
  }

  // redirect() throws NEXT_REDIRECT internally — must stay outside try/catch
  redirect(`/events/${createdId}`);
}