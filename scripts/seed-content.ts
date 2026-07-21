export const SEED_MANIFEST_PATH = ".demo-assets.json";

export const SEED_COURSES = [
  {
    slug: "computer-science",
    category: "Computer Science",
    title: "Modern Web Development with Next.js",
    description:
      "<p>Learn to build modern web applications with Next.js, React, and TypeScript. From the fundamentals of the App Router to creating a complete production-ready experience.</p>",
    price: 49.99,
    coverFile: "course cover image-programming.jpg",
    videoFile: "video-1-tec.mp4",
    attachmentFile: "guia-arquitecto-software.png",
    chapters: [
      {
        title: "Fundamentals of Modern Development",
        description:
          "<p>Learn about the architecture of a modern application, the role of React, and the main advantages of Next.js.</p>",
      },
      {
        title: "Components and Navigation",
        description:
          "<p>Build reusable components and organize navigation with the Next.js App Router.</p>",
      },
      {
        title: "Building the Final Project",
        description:
          "<p>Integrate the course concepts into a complete application ready for deployment.</p>",
      },
    ],
  },
  {
    slug: "music",
    category: "Music",
    title: "Music Production Fundamentals",
    description:
      "<p>Discover the basics of sound, composition, and digital production to transform a musical idea into a finished track.</p>",
    price: 34.99,
    coverFile: "course cover image-music.jpeg",
    videoFile: "video-3-random.mp4",
    chapters: [
      {
        title: "Introduction to Sound",
        description:
          "<p>Understand frequency, amplitude, timbre, and the essential elements of an audio signal.</p>",
      },
      {
        title: "Rhythm, Melody, and Harmony",
        description:
          "<p>Combine the musical elements that give structure, emotion, and identity to a composition.</p>",
      },
      {
        title: "Producing a Track",
        description:
          "<p>Organize, mix, and present a musical piece using a practical production workflow.</p>",
      },
    ],
  },
  {
    slug: "fitness",
    category: "Fitness",
    title: "Functional Training from Scratch",
    description:
      "<p>Develop strength, mobility, and endurance with progressive functional routines you can adapt to your level.</p>",
    price: 29.99,
    coverFile: "course cover image-fitness.jpg",
    videoFile: "video-3-random.mp4",
    chapters: [
      {
        title: "Preparation and Mobility",
        description:
          "<p>Learn to prepare joints and muscles for safer, more controlled training.</p>",
      },
      {
        title: "Functional Strength Routine",
        description:
          "<p>Practice fundamental movement patterns to strengthen the entire body.</p>",
      },
      {
        title: "Weekly Training Plan",
        description:
          "<p>Organize balanced sessions of strength, mobility, and recovery throughout the week.</p>",
      },
    ],
  },
  {
    slug: "photography",
    category: "Photography",
    title: "Digital Photography: Composition and Light",
    description:
      "<p>Master the fundamentals of camera, composition, and lighting to create clear, expressive, and professional photographs.</p>",
    price: 39.99,
    coverFile: "course cover image-business.jpg",
    videoFile: "video-4-business.mp4",
    chapters: [
      {
        title: "Camera Settings",
        description:
          "<p>Control aperture, shutter speed, and ISO to properly expose each photograph.</p>",
      },
      {
        title: "Visual Composition",
        description:
          "<p>Use framing, balance, and points of interest to guide the viewer's eye.</p>",
      },
      {
        title: "Lighting and Editing",
        description:
          "<p>Work with natural light and editing adjustments to enhance the final result.</p>",
      },
    ],
  },
  {
    slug: "accounting",
    category: "Accounting",
    title: "Practical Accounting for Entrepreneurs",
    description:
      "<p>Organize business finances by understanding income, expenses, balances, and decisions based on accounting information.</p>",
    price: 44.99,
    coverFile: "course cover image-accounting.jpg",
    videoFile: "video-4-business.mp4",
    chapters: [
      {
        title: "Essential Accounting Concepts",
        description:
          "<p>Identify assets, liabilities, equity, and the principles that support orderly record-keeping.</p>",
      },
      {
        title: "Income, Expenses, and Balances",
        description:
          "<p>Record transactions and analyze how they affect the financial situation of the business.</p>",
      },
      {
        title: "Business Financial Control",
        description:
          "<p>Interpret simple reports to plan, control costs, and make better decisions.</p>",
      },
    ],
  },
  {
    slug: "engineering",
    category: "Engineering",
    title: "Software Engineering Fundamentals",
    description:
      "<p>Learn to analyze, design, and maintain software systems with practices that improve quality and evolution.</p>",
    price: 54.99,
    coverFile: "course cover image-engineerring.jpg",
    videoFile: "video-2-tec.mp4",
    chapters: [
      {
        title: "Analysis and Requirements",
        description:
          "<p>Transform real needs into clear, verifiable, and useful requirements for the team.</p>",
      },
      {
        title: "Architecture and Design",
        description:
          "<p>Organize components and responsibilities to build understandable and scalable systems.</p>",
      },
      {
        title: "Quality and Maintenance",
        description:
          "<p>Apply testing, review, and continuous improvement to reduce risks during software evolution.</p>",
      },
    ],
  },
  {
    slug: "filming",
    category: "Filming",
    title: "Audiovisual Production: From Idea to Shooting",
    description:
      "<p>Turn an idea into an audiovisual piece through planning, visual language, recording, and post-production.</p>",
    price: 39.99,
    coverFile: "course cover image-filming.webp",
    videoFile: "video-1-tec.mp4",
    chapters: [
      {
        title: "Idea Development",
        description:
          "<p>Define the purpose, audience, and narrative structure of an audiovisual production.</p>",
      },
      {
        title: "Pre-production and Planning",
        description:
          "<p>Organize script, resources, locations, and schedules before starting the shoot.</p>",
      },
      {
        title: "Recording and Post-production",
        description:
          "<p>Capture consistent footage and build the final result through editing and finishing.</p>",
      },
    ],
  },
] as const;

export type SeedCourse = (typeof SEED_COURSES)[number];

export interface SeedUploadedFile {
  key: string;
  url: string;
}

export interface SeedMuxAsset {
  assetId: string;
  playbackId: string;
  sourceFile: string;
}

export interface SeedAssetManifest {
  version: 1;
  files: Record<string, SeedUploadedFile>;
  mux: Record<string, SeedMuxAsset>;
}
