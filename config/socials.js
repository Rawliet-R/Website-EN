// config/socials.js
// Social links for Rawliet.EN.
// Change a "url" value below to update the link across the whole website.

export const SOCIALS = {
  instagram: {
    label: "Instagram",
    handle: "@rawliet.en",
    url: "https://www.instagram.com/rawliet.en",
    icon: "instagram"
  },
  tiktok: {
    label: "TikTok",
    handle: "@rawliet.en",
    url: "https://www.tiktok.com/@rawliet.en",
    icon: "tiktok"
  },
  youtube: {
    label: "YouTube",
    handle: "@rawliet-en",
    url: "https://youtube.com/@rawliet-en",
    icon: "youtube"
  },
  facebook: {
    label: "Facebook",
    handle: "Rawliet.EN",
    url: "https://www.facebook.com/share/1Cb5pfWWpr/",
    icon: "facebook"
  },
  whatsappAdmin: {
    label: "WhatsApp Support",
    handle: "6285601381064",
    url: "https://wa.me/6285601381064",
    icon: "whatsapp"
  }
};

// Builds a wa.me link with a pre-filled message (the user still taps "Send" and can edit it).
export function whatsappLink(message) {
  return `${SOCIALS.whatsappAdmin.url}?text=${encodeURIComponent(message)}`;
}
