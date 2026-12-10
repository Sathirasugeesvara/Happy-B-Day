const memoryImagesPath = `${import.meta.env.BASE_URL}images/memory-images/`;

export const memories = [
  {
    src: `${memoryImagesPath}sticker-boba-cat.svg`,
    title: "A day worth keeping",
    caption: "That smile, that light — a little moment I would replay forever.",
  },
  {
    src: `${memoryImagesPath}sticker-strawberry-cat.svg`,
    title: "The sweetest laugh",
    caption: "Some memories are made in ordinary moments and become extraordinary.",
  },
  {
    src: `${memoryImagesPath}sticker-matcha-cat.svg`,
    title: "An adventure together",
    caption: "Every new place feels brighter with a favorite person beside you.",
  },
  {
    src: `${memoryImagesPath}sticker-lavender-cat.svg`,
    title: "A quiet kind of magic",
    caption: "The soft, peaceful moments are often the ones we treasure most.",
  },
];

const galleryImagesPath = `${import.meta.env.BASE_URL}images/gallery-images/`;

export const galleryTimeline = [
  {
    date: "20260625",
    description: "The day our favorite little moments began.",
    images: [`${galleryImagesPath}IMG-20260625.jpg`],
  },
  {
    date: "20260626",
    description: "Smiles that made the whole day feel brighter.",
    images: [
      `${galleryImagesPath}IMG_20260626.jpg`,
      `${galleryImagesPath}IMG_20260626.png`,
      `${galleryImagesPath}IMG-20260626-WA0027.jpg`,
      `${galleryImagesPath}IMG-20260626-WA0029.jpg`,
    ],
  },
  {
    date: "20260709",
    description: "A little adventure and another memory to keep.",
    images: [`${galleryImagesPath}IMG-20260709.jpg`, `${galleryImagesPath}IMG-20260709-WA0041.jpg`],
  },
  {
    date: "20260813",
    description: "Ordinary seconds that became treasured moments.",
    images: [`${galleryImagesPath}IMG_20260813_163339.jpg`, `${galleryImagesPath}IMG_20260813_163601.jpg`],
  },
  {
    date: "20260915",
    description: "One more picture that says more than words.",
    images: [`${galleryImagesPath}IMG_20260915_131416.jpg`, `${galleryImagesPath}IMG_20260915_131418.jpg`],
  },
  {
    date: "20260930",
    description: "The kind of day we wished would never end.",
    images: [`${galleryImagesPath}IMG_20260930_142439.jpg`, `${galleryImagesPath}IMG_20260930_154850.jpg`],
  },
  {
    date: "20261013",
    description: "A quiet moment, beautifully ours.",
    images: [`${galleryImagesPath}IMG_20261013_215627.jpg`],
  },
  {
    date: "20261021",
    description: "A memory held softly in every laugh.",
    images: [`${galleryImagesPath}IMG_20261021_164936.jpg`],
  },
  {
    date: "20261108",
    description: "Still laughing, still making memories together.",
    images: [
      `${galleryImagesPath}IMG_20261108.jpg`,
      `${galleryImagesPath}IMG_20261108_200447.jpg`,
      `${galleryImagesPath}IMG_20261108_200747.jpg`,
    ],
  },
];
