export type Celebration = {
  id: "wedding" | "reception";
  shortName: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  supportingLine: string;
  start: string;
  end: string;
  calendarTitle: string;
  image: string;
  scene: "fire" | "candlelight";
  mapUrl: string;
  phereTime?: string;
};

const venueMap =
  "https://www.google.com/maps/search/?api=1&query=Jardin%2C%20Nipania%20Road%2C%20Indore";

export const invitationConfig = {
  couple: {
    first: "Amit",
    second: "Ankita",
    firstParents: "",
    secondParents: "",
  },
  weddingLabel: "24 January 2027 · Indore",
  invitationLine: "Together with our families, we invite you to celebrate our wedding.",
  monogram: "/assets/amit-ankita-logo",
  introMedallion: "/assets/amit-ankita-medallion.png",
  assets: {
    originalMonogramPoster: "/assets/image-1",
    wedding: "/assets/wedding-artwork-v1.jpg",
    reception: "/assets/reception-artwork-v1.jpg",
    visualReferences: [
      "/assets/image-5",
      "/assets/image-6",
      "/assets/image-7",
      "/assets/image-8",
      "/assets/image-9",
    ],
  },
  venue: {
    name: "Jardin",
    address: "Nipania Road, Indore",
    mapUrl: venueMap,
  },
  optional: {
    travel: "",
    stay: "",
    contact: "",
    musicUrl: "/assets/marry-you.mp3",
    openingVideoUrl: "",
    whatsappHostNumber: "",
  },
  celebrations: [
    {
      id: "wedding",
      shortName: "Baraat & Wedding Celebrations",
      title: "Saat Phere – A Promise of Forever",
      dateLabel: "Sunday, 24 January 2027",
      timeLabel: "Baraat at 2:00 PM, followed by lunch.",
      venue: "Jardin, Nipania Road, Indore",
      supportingLine: "A promise of forever, surrounded by those we love.",
      start: "20270124T140000",
      end: "20270124T180000",
      calendarTitle: "Baraat & Wedding Celebrations",
      image: "/assets/wedding-artwork-v1.jpg",
      scene: "fire",
      mapUrl: venueMap,
      phereTime: "",
    },
    {
      id: "reception",
      shortName: "THE GRAND SOIREE",
      title: "THE GRAND SOIREE",
      dateLabel: "Sunday, 24 January 2027",
      timeLabel: "8:00 PM onwards",
      venue: "Jardin, Nipania Road, Indore",
      supportingLine: "Join us for an evening of dinner, music and celebration.",
      start: "20270124T200000",
      end: "20270124T235900",
      calendarTitle: "THE GRAND SOIREE for Amit & Ankita",
      image: "/assets/reception-artwork-v1.jpg",
      scene: "candlelight",
      mapUrl: venueMap,
    },
  ] satisfies Celebration[],
  calendar: {
    timezone: "Asia/Kolkata",
  },
} as const;
