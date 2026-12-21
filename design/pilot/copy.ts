export type Stage =
  | "review"
  | "saving"
  | "saveError"
  | "sending"
  | "failed"
  | "unknown"
  | "received"
  | "deferred";

export function copy(payroll: boolean, id: boolean) {
  if (id)
    return payroll
      ? {
          chapter: "Lembar waktu  •  16 Juni",
          title: "Jam kerja tambahan",
          source: "Rani · Staf operasional",
          prompt: "Saya bekerja sampai pukul 18.00. Bisa tambahkan satu jam?",
          before: "8 jam",
          after: "9 jam",
          review: "Kirim koreksi ke manajer sebelum Jumat pukul 16.00. Gaji belum berubah.",
          saved: "Koreksi 9 jam tersimpan.",
          initial: "Catatan awal 8 jam.",
          apply: "Simpan dan ajukan",
          sending: "Mengirim pengajuan…",
          failed: "Manajer belum menerima pengajuan.",
          retry: "Kirim ulang pengajuan",
          received: "Menunggu persetujuan manajer. Gaji belum berubah.",
        }
      : {
          chapter: "Bab 04  •  Draf 5",
          title: "Kereta terakhir",
          source: "Maya · Editor",
          prompt: "Bagaimana kalau kita tambahkan satu kata agar pembaca tahu dia terjebak?",
          before: "Kereta berangkat pukul enam.",
          after: "Kereta terakhir berangkat pukul enam.",
          review: "Hanya keputusan Anda yang dikirim ke Maya. Draf tetap pribadi.",
          saved: "Perubahan tersimpan di draf pribadi 5.",
          initial: "Maya memiliki revisi 4.",
          apply: "Terapkan dan balas",
          sending: "Mengirim balasan…",
          failed: "Maya belum menerima balasan.",
          retry: "Kirim ulang balasan",
          received: "Maya menerima keputusan Anda. Dia masih memiliki revisi 4.",
        };
  return payroll
    ? {
        chapter: "Timesheet  •  June 16",
        title: "The extra hour",
        source: "Rani · Operations",
        prompt: "I worked until 6 pm. Can you add the missing hour?",
        before: "8 hours",
        after: "9 hours",
        review:
          "Submit the correction to your manager by Friday at 4 pm. Pay stays the same until approval.",
        saved: "9 hours saved locally.",
        initial: "Original entry of 8 hours.",
        apply: "Save and submit",
        sending: "Submitting request…",
        failed: "Your manager did not receive the request.",
        retry: "Retry request",
        received: "Awaiting manager approval. Pay has not changed.",
      }
    : {
        chapter: "Chapter 04  •  Draft 5",
        title: "The last train",
        source: "Maya · Editor",
        prompt: "Could we add one word so the reader knows she’s stranded?",
        before: "The train left at six.",
        after: "The last train left at six.",
        review: "Only your decision goes to Maya. Your draft stays private.",
        saved: "Edit saved to private draft 5.",
        initial: "Maya has revision 4.",
        apply: "Apply and reply",
        sending: "Sending reply…",
        failed: "Maya did not receive your reply.",
        retry: "Retry reply",
        received: "Maya received your decision. She still has revision 4.",
      };
}
