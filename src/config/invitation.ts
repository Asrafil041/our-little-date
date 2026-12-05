/**
 * Ubah pengaturan ini untuk mempersonalisasi undangan.
 * Nomor WhatsApp gunakan format internasional, misalnya 6281234567890.
 * Biarkan kosong untuk membuka WhatsApp dengan pilihan kontak secara manual.
 */
export const invitationConfig = {
  senderName: 'Asrafil',
  recipientName: 'Aleya',
  whatsappNumber: '6281234567890',
  title: 'Our Little Date',
  openingMessage: 'I have a little question for you...',
  closingMessage: 'Can’t wait to make another lovely memory with you. ♡',
  timezoneLabel: 'Waktu setempat',
};

export const activityOptions = [
  { id: 'movie', emoji: '🎬', title: 'Watching Movies', detail: 'Film, popcorn, and us' },
  { id: 'dinner', emoji: '🍝', title: 'Dinner Date', detail: 'A little meal together' },
  { id: 'coffee', emoji: '☕', title: 'Coffee Date', detail: 'Coffee and long talks' },
  { id: 'walk', emoji: '🌷', title: 'A Little Walk', detail: 'Slow walks, happy hearts' },
  { id: 'dessert', emoji: '🍰', title: 'Dessert Date', detail: 'Something sweet for us' },
  { id: 'photo', emoji: '📸', title: 'Photo Date', detail: 'Collecting little memories' },
  { id: 'games', emoji: '🎮', title: 'Game Date', detail: 'Play, laugh, repeat' },
  { id: 'surprise', emoji: '🎀', title: 'Surprise Me', detail: 'I trust your choice!' },
];

export const dressCodeOptions = [
  { id: 'casual', emoji: '🧸', title: 'Casual', detail: 'Comfy and cute' },
  { id: 'smart', emoji: '🤍', title: 'Smart Casual', detail: 'Effortlessly neat' },
  { id: 'formal', emoji: '✨', title: 'A Little Fancy', detail: 'Dress to impress' },
  { id: 'matching', emoji: '🎀', title: 'Matching Outfit', detail: 'A matching moment' },
  { id: 'black', emoji: '🖤', title: 'All Black', detail: 'Classic and cool' },
  { id: 'pastel', emoji: '🌸', title: 'Pastel Colors', detail: 'Soft and dreamy' },
  { id: 'free', emoji: '💗', title: 'Anything You Like', detail: 'Just be yourself' },
];
