<script lang="ts">
  import { BlessRoomBooking, type BlessRoomSlot } from "blessing-ui";

  const rooms = [
    { id: "kenanga", name: "Kenanga", seats: 4 },
    { id: "melati", name: "Melati", seats: 8 },
    { id: "anggrek", name: "Anggrek", seats: 16 },
  ];
  let bookings = $state<BlessRoomSlot[]>([
    { room: "kenanga", start: "09:00", end: "10:00", title: "Design review" },
    { room: "melati", start: "10:30", end: "12:00", title: "Sales weekly" },
    { room: "anggrek", start: "13:00", end: "15:00", title: "All hands" },
    { room: "kenanga", start: "14:00", end: "14:30", title: "1:1" },
  ]);
  let picked = $state<BlessRoomSlot | null>(null);
  function book(slot: BlessRoomSlot) {
    bookings.push({ ...slot, title: "Your meeting" });
    picked = null;
  }
</script>

<BlessRoomBooking bind:value={picked} {rooms} {bookings} from={8} to={17} onbook={book} />
