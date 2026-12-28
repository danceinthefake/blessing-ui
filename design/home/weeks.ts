export const weeks = [16, 23] as const;
export type Week = (typeof weeks)[number];

export function weekLabel(week: Week, id = false) {
  return `${week}–${week + 6} ${id ? "Mei" : "May"}`;
}

export function shiftsFor(week: Week, id: boolean) {
  if (week === 23) {
    return [
      {
        day: id ? "Sel" : "Tue",
        before: 7,
        after: 8,
        reason: id
          ? "Saya mulai satu jam lebih awal untuk menerima kiriman barang."
          : "I started an hour early to take a delivery.",
      },
      {
        day: id ? "Kam" : "Thu",
        before: 8,
        after: 7,
        reason: id
          ? "Toko tutup pukul 16.00. Saya pulang satu jam lebih awal dari jadwal."
          : "The shop closed at 16:00. I left an hour before my shift was due to end.",
      },
      { day: id ? "Sab" : "Sat", before: 7, after: 7, reason: "" },
    ];
  }
  return [
    { day: id ? "Sen" : "Mon", before: 7, after: 7, reason: "" },
    {
      day: id ? "Rab" : "Wed",
      before: 7,
      after: 6,
      reason: id
        ? "Istirahat makan siang selama satu jam tercatat sebagai waktu kerja."
        : "The lunch break was counted as an hour of work.",
    },
    {
      day: id ? "Jum" : "Fri",
      before: 8,
      after: 9,
      reason: id
        ? "Saya menunggu sampai pukul 18.00 untuk menyerahkan kunci kepada tim malam."
        : "I stayed until 18:00 to hand the keys to the evening team.",
    },
  ];
}
