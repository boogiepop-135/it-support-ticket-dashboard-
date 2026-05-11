import type { Ticket } from '@/types/ticket';
import rawData from '../../public/data/tickets.json';

export function getAllTickets(): Ticket[] {
  return rawData as Ticket[];
}
