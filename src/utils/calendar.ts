import { EVENT_CONFIG } from "@/config/eventConfig";

export function getGoogleCalendarUrl(): string {
  const title = encodeURIComponent(
    `${EVENT_CONFIG.subtitle} ${EVENT_CONFIG.title} ${EVENT_CONFIG.hijriYear}`
  );
  const details = encodeURIComponent(
    `Tema: "${EVENT_CONFIG.theme}"\n\nPenceramah: KH. Asep Dimyati (Gajrug)\nQori Internasional: Zamzam Ardabili (Serang) & H. Hafidz Hawasyi (Tangerang)\nTim Hadroh: Nida'ul Qolbi`
  );
  const location = encodeURIComponent(EVENT_CONFIG.location.fullAddress);
  // 20 Dec 2026 18:30 WIB (UTC+7) -> 11:30 UTC to 15:30 UTC
  const dates = "20261220T113000Z/20261220T153000Z";

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
}

export function downloadIcsFile(): void {
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Panitia Isra Miraj 1448 H//Undangan Digital//ID",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:isra-miraj-1448h-lembur-gede@undangan",
    "DTSTAMP:20261201T000000Z",
    "DTSTART:20261220T113000Z",
    "DTEND:20261220T153000Z",
    `SUMMARY:${EVENT_CONFIG.subtitle} ${EVENT_CONFIG.title} ${EVENT_CONFIG.hijriYear}`,
    `DESCRIPTION:Tema: ${EVENT_CONFIG.theme}. Penceramah: KH. Asep Dimyati (Gajrug), Qori: Zamzam Ardabili & H. Hafidz Hawasyi, Hadroh: Nida'ul Qolbi.`,
    `LOCATION:${EVENT_CONFIG.location.fullAddress}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "undangan-isra-miraj-1448h.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
