// Edit this file to customize the memory waypoints on the cockpit radar.
// cx/cy are percentage positions (0–100) within the circular radar grid.
// Make sure cx/cy satisfy: sqrt((cx-50)^2 + (cy-50)^2) < 48 to stay inside the outer ring.

export interface Waypoint {
  id: string
  label: string
  title: string
  imageSrc: string
  imageAlt: string
  memory: string
  cx: number // % from left of radar container
  cy: number // % from top of radar container
}

export const WAYPOINTS: Waypoint[] = [
  {
    id: "wp1",
    label: "WP-01",
    title: "Havelock City Mall — The Real Prize",
    imageSrc:
      "https://hkrfmohgacaxiwmlebbf.supabase.co/storage/v1/object/public/sus/HCM.jpg",
    imageAlt: "Havelock City Mall",
    memory:
      "The claw machine didn't give us anything that day, but I walked away feeling like the luckiest person in the room. Sharing ice cream and just getting to exist in the same space as you was the only prize I ever needed",
    cx: 30, // Top-Left
    cy: 30,
  },
  {
    id: "wp2",
    label: "WP-02",
    title: "Arcade Independence Square — The Classic Combo",
    imageSrc:
      "https://hkrfmohgacaxiwmlebbf.supabase.co/storage/v1/object/public/sus/arcade.jpg",
    imageAlt: "Arcade Independence Square",
    memory:
      "It was never really about the burgers or the boba. It was about sitting across from you, taking in your smile, and secretly wishing time would just stop for a little while so I could stay in that simple, perfect moment with you.",
    cx: 70, // Top-Right
    cy: 30,
  },
  {
    id: "wp3",
    label: "WP-03",
    title: "Rathmalana — Aviation & Bubble Tea",
    imageSrc:
      "https://hkrfmohgacaxiwmlebbf.supabase.co/storage/v1/object/public/sus/KFC.jpg",
    imageAlt: "Rathmalana Aviation School",
    memory:
      "Meeting you near your Flight school was easily the highlight of my day. When I look back at us sharing bubble tea and just talking, I realize those quiet, everyday moments with you are the ones I treasure the most.",
    cx: 50, // Bottom-Center
    cy: 75,
  },
  {
    id: "wp4",
    label: "WP-04",
    title: "Bubba Beach — The Turning Point",
    imageSrc:
      "https://hkrfmohgacaxiwmlebbf.supabase.co/storage/v1/object/public/sus/bubba.jpg",
    imageAlt: "Bubba Beach",
    memory:
      "This is the memory that keeps me awake at night. It’s the exact time and place where my heart realized just how deeply and fiercely I care for you. It changed everything for me, and it is a feeling I will carry forever.",
    cx: 20, // Left-Center
    cy: 50,
  },
  {
    id: "wp5",
    label: "WP-05",
    title: "Burley's, Nugegoda — Corn Dogs & Heavy Words",
    imageSrc:
      "https://hkrfmohgacaxiwmlebbf.supabase.co/storage/v1/object/public/sus/burleys.jpg",
    imageAlt: "Burley's Nugegoda",
    memory:
      "Corn dogs, an unfortunately spilled drink on your bag, and I would trade a million spilled drinks just to have another day like this with you. Even when the words were incredibly heavy and broke my heart to hear, simply being beside you was all that mattered to me.",
    cx: 80, // Right-Center
    cy: 50,
  },
  {
    id: "wp6",
    label: "WP-06",
    title: "Dinemore, Mount Lavinia — The Bike Ride",
    imageSrc:
      "https://hkrfmohgacaxiwmlebbf.supabase.co/storage/v1/object/public/sus/dinemore%20go.jpg",
    imageAlt: "Dinemore Mount Lavinia",
    memory:
      "Despite everything, you still showed up, and that meant the absolute world to me. Having you close on that bike ride made me realize a hard truth: you are the spark that makes everything beautiful, and without you, the rest of the world just feels impossibly dull. I wish I could tell you that just one more time.",
    cx: 35, // Bottom-Left
    cy: 70,
  },
]
