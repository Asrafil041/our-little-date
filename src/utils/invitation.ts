import { activityOptions, dressCodeOptions, invitationConfig } from '../config/invitation';
import type { DatePlan } from '../types';

export function getTodayLocal(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function normalizeWhatsAppNumber(raw: string): string {
  let number = raw.replace(/\D/g, '');
  if (number.startsWith('0')) number = `62${number.slice(1)}`;
  else if (number.startsWith('8')) number = `62${number}`;
  return number;
}

export function prettyDate(value: string): string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'Belum dipilih';
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return 'Belum dipilih';
  return new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

export function prettyTime(value: string): string {
  return value ? `${value} ${invitationConfig.timezoneLabel}` : 'Belum dipilih';
}

export function buildMessage(plan: DatePlan): string {
  const activityNames = plan.activities
    .map((id) => activityOptions.find((item) => item.id === id)?.title)
    .filter((name): name is string => Boolean(name));
  if (plan.customActivity.trim()) activityNames.push(plan.customActivity.trim());
  const dressName = plan.dressCode === 'custom'
    ? (plan.customDressCode.trim() || 'Custom outfit')
    : dressCodeOptions.find((item) => item.id === plan.dressCode)?.title || 'Belum dipilih';

  const lines = [
    `Hii ${invitationConfig.senderName}! ♡`,
    '',
    'OUR LITTLE DATE ',
    `For: ${invitationConfig.recipientName}`,
    '',
    `📅 Date: ${prettyDate(plan.date)}`,
    `⏰ Time: ${prettyTime(plan.time)}`,
    '',
    '✨ Activities:',
    ...(activityNames.length ? activityNames.map((name) => `• ${name}`) : ['• Belum dipilih']),
    '',
    `👗 Dress code: ${dressName}`,
    ...(plan.note.trim() ? ['', '💌 A little note:', plan.note.trim()] : []),
    '',
    invitationConfig.closingMessage,
    '',
  ];
  return lines.filter((line, index) => !(line === '' && lines[index - 1] === '')).join('\n');
}
