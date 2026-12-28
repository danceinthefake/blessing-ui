export type Stage =
  | "review"
  | "saving"
  | "saveError"
  | "sending"
  | "failed"
  | "unknown"
  | "checking"
  | "unresolved"
  | "received"
  | "deferred";

export function copy(payroll: boolean, id: boolean) {
  if (id)
    return payroll
      ? {
          chapter: "Lembar waktu",
          title: "Jam kerja tambahan",
          source: "Rani, staf operasional",
          prompt: "Saya bekerja sampai pukul 18.00. Bisa tambahkan satu jam?",
          before: "8 jam",
          after: "9 jam",
          review: "Ajukan ke manajer sebelum Jumat pukul 16.00. Gaji belum berubah.",
          saved: "Koreksi 9 jam tersimpan.",
          initial: "Koreksi belum diajukan.",
          awaiting: "Persetujuan masih diperlukan.",
          apply: "Simpan dan ajukan",
          sending: "Mengirim pengajuan…",
          failed: "Manajer belum menerima pengajuan.",
          retry: "Kirim ulang pengajuan",
          received: "Menunggu persetujuan manajer. Gaji belum berubah.",
        }
      : {
          chapter: "Bab 4, draf 5",
          title: "Kereta terakhir",
          source: "Maya, editor",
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
        chapter: "Timesheet",
        title: "The extra hour",
        source: "Rani, Operations",
        prompt: "I worked until 6 pm. Can you add the missing hour?",
        before: "8 hours",
        after: "9 hours",
        review: "Submit to your manager by Friday at 4 pm. Pay stays unchanged.",
        saved: "9 hours saved locally.",
        initial: "Correction not yet submitted.",
        awaiting: "Approval is still required.",
        apply: "Save and submit",
        sending: "Submitting request…",
        failed: "Your manager didn’t receive the request.",
        retry: "Retry request",
        received: "Awaiting manager approval. Pay has not changed.",
      }
    : {
        chapter: "Chapter 4, draft 5",
        title: "The last train",
        source: "Maya, editor",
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
