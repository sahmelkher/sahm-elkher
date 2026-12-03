import { CharityTicket, DrawParticipant } from '../types';

const LAST_TICKET_KEY = 'sahm_elkher_last_ticket';
const ISSUED_TICKETS_KEY = 'sahm_elkher_issued_tickets';
const MAX_TICKET_NUMBER = 1_000_000;

export function getIssuedTickets(): CharityTicket[] {
  try {
    const raw = localStorage.getItem(ISSUED_TICKETS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function issueSequentialCharityTicket(
  participant: DrawParticipant,
  instapayHandle: string,
  transferReference?: string
): CharityTicket {
  let lastNumber = 0;
  try {
    const stored = Number(localStorage.getItem(LAST_TICKET_KEY) || '0');
    if (Number.isFinite(stored) && stored >= 0) {
      lastNumber = Math.floor(stored);
    }
  } catch {
    lastNumber = 0;
  }

  const nextNumber = Math.min(lastNumber + 1, MAX_TICKET_NUMBER);

  const newTicket: CharityTicket = {
    ticketNumber: nextNumber,
    fullName: participant.fullName.trim(),
    email: participant.email.trim(),
    phone: participant.phone.trim(),
    amountEgp: 100,
    instapayHandle,
    transferReference: transferReference?.trim() || undefined,
    issuedAtIso: new Date().toISOString(),
  };

  try {
    localStorage.setItem(LAST_TICKET_KEY, String(nextNumber));
    const existing = getIssuedTickets();
    const updated = [newTicket, ...existing].slice(0, 20);
    localStorage.setItem(ISSUED_TICKETS_KEY, JSON.stringify(updated));
  } catch {
    // Continue gracefully if storage is restricted
  }

  return newTicket;
}

export function generateDonationReference(): string {
  const randomPart = Math.floor(100000 + Math.random() * 900000);
  return `SK-2026-${randomPart}`;
}

export function formatTicketNumber(num: number): string {
  return `#${String(num).padStart(6, '0')}`;
}

export function downloadTicketAsPng(ticket: CharityTicket, lang: 'ar' | 'en') {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 540;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Deep midnight navy backdrop
  const grad = ctx.createLinearGradient(0, 0, 960, 540);
  grad.addColorStop(0, '#071B33');
  grad.addColorStop(1, '#0F325C');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 960, 540);

  // Outer gold border
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 912, 492);

  // Inner subtle border
  ctx.strokeStyle = 'rgba(147, 197, 253, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(38, 38, 884, 464);

  // Brand Header
  ctx.fillStyle = '#FBBF24';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('سهم الخير | Sahm Elkher', 64, 92);

  ctx.fillStyle = '#BFDBFE';
  ctx.font = '600 18px sans-serif';
  ctx.fillText(
    lang === 'ar'
      ? 'تذكرة سحب الخير التضامني الرسمية'
      : 'Official Sahm Elkher Charity Draw Ticket',
    64,
    126
  );

  // Prize Banner Box
  ctx.fillStyle = 'rgba(245, 158, 11, 0.16)';
  ctx.fillRect(64, 150, 832, 54);
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 1;
  ctx.strokeRect(64, 150, 832, 54);

  ctx.fillStyle = '#FDE68A';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText(
    lang === 'ar'
      ? 'الفائز سيحصل على 300 ألف جنيه  |  القيمة المدفوعة: 100 ج.م'
      : 'The winner will receive 300,000 EGP  |  Amount Paid: 100 EGP',
    86,
    185
  );

  // Ticket Number
  ctx.fillStyle = '#93C5FD';
  ctx.font = '600 16px sans-serif';
  ctx.fillText(
    lang === 'ar' ? 'رقم التذكرة التسلسلي:' : 'Sequential Ticket Number:',
    64,
    252
  );

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 54px monospace';
  ctx.fillText(formatTicketNumber(ticket.ticketNumber), 64, 312);

  // Participant Details
  ctx.fillStyle = '#93C5FD';
  ctx.font = '600 16px sans-serif';
  ctx.fillText(lang === 'ar' ? 'الاسم:' : 'Participant:', 64, 366);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText(ticket.fullName, 64, 396);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '500 18px monospace';
  ctx.fillText(`${ticket.phone}  ·  ${ticket.email}`, 64, 434);

  ctx.fillStyle = '#93C5FD';
  ctx.font = '500 15px monospace';
  ctx.fillText(
    `InstaPay: ${ticket.instapayHandle}  ·  ${new Date(ticket.issuedAtIso).toLocaleDateString('en-GB')}`,
    64,
    472
  );

  const link = document.createElement('a');
  link.download = `sahm-elkher-ticket-${ticket.ticketNumber}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
