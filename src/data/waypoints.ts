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
    title: "Where It All Began",
    imageSrc:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=640&h=320&fit=crop&auto=format",
    imageAlt: "Airport runway bathed in golden-hour light",
    memory:
      "Every great journey has a departure gate. This is where our story first taxied onto the runway — full of possibility, a little nervous, and completely ready for whatever lay beyond the horizon. I would choose this gate a thousand times over.",
    cx: 30,
    cy: 28,
  },
  {
    id: "wp2",
    label: "WP-02",
    title: "Above the Clouds",
    imageSrc:
      "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=640&h=320&fit=crop&auto=format",
    imageAlt: "View above a cotton-white cloud sea from a plane window",
    memory:
      "At cruising altitude, turbulence disappears and the world below feels impossibly small. That's what being around you feels like — effortless, suspended in something golden and quiet. You make ordinary days feel like that. Happy Birthday, Captain.",
    cx: 70,
    cy: 34,
  },
  {
    id: "wp3",
    label: "WP-03",
    title: "Our Next Destination",
    imageSrc:
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=640&h=320&fit=crop&auto=format",
    imageAlt: "A breathtaking scenic landscape at dusk",
    memory:
      "The best flight plans are the ones written together. Every horizon ahead is more exciting because you are my co-pilot. Here's to many more runways, more adventures, more laughing through turbulence — always with you. 🛫",
    cx: 54,
    cy: 70,
  },
]
