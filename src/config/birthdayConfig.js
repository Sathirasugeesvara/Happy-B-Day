export const birthdayConfig = {
  birthDate: "2004-02-24",
  birthdayDate: "2027-02-24T00:00:00+05:30",
  birthdayName: "Sithumi Kavya",
  timezone: "Asia/Colombo",
  birthdayMessage:
    "May every small wish tucked inside today find its way to becoming something wonderful.",
  loginSettings: {
    acceptedName: "sithumi",
    secretCode: import.meta.env.VITE_BIRTHDAY_SECRET_CODE || "",
  },
  unlockSettings: {
    showGiftReveal: true,
    allowReplay: true,
  },
};
  