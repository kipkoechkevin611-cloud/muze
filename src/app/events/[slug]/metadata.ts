import { getEventBySlug } from '@/data/events';

export function generateMetadata({ params }: { params: { slug: string } }) {
  const event = getEventBySlug(params.slug);
  if (!event) {
    return {
      title: 'Event Not Found',
    };
  }

  return {
    title: `${event.name} | Tickets | ${event.location}`,
    description: `Get tickets for ${event.name} on ${event.date} at ${event.venue}, ${event.location}. Explore ticket options and book your spot now.`,
    openGraph: {
      title: `${event.name} | Tickets | ${event.location}`,
      description: `Get tickets for ${event.name} on ${event.date} at ${event.venue}, ${event.location}.`,
      images: [event.posterImage],
    },
  };
}
