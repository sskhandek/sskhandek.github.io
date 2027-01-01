export interface Quote {
  /** Stable id used for keys */
  id: string;
  /** The quote text (shown typographically, or used as image alt text) */
  text: string;
  /** Film / source attribution */
  source: string;
  /**
   * Optional screenshot under /public, e.g. /images/quotes/life-of-pi.jpg.
   * When present, the image is shown instead of the typographic quote.
   */
  image?: string;
}


/**
 * Newest first. Optional images live in public/images/quotes/.
 */
export const quotes: Quote[] = [
  {
    id: 'west-wing-man-in-a-hole',
    text: '“So this guy walks down a street, then he falls in a hole. The walls are so steep that he can’t get out. A doctor passes by and the guy shouts up, ‘Hey you, can you help me out?’ The doctor writes a prescription, throws it down the hole and moves on. Then a priest comes along, and the guy shouts up, ‘Father, I’m in this hole. Can you help me out?’ Then the priest writes out a prayer, throws it down in the hole and moves on. And then a friend walks by. ‘Hey Joe, it’s me, can you help me out?’ And the friend jumps down in the hole. The guy says, ‘Are you stupid? Now we’re both down here…’ The friend says, ‘Yeah, I’ve been down here before and I know the way out.’ As long as I’ve got a job, you’ve got a job, you understand?”',
    source: 'The West Wing',
  },
  {
    id: 'lion-king-great-kings',
    text: 'Look at the stars. The great kings of the past look down on us from those stars.',
    source: 'The Lion King',
    image: '/images/quotes/lion-king-stars.png',
  },
  {
    id: 'before-sunrise-saved-time',
    text: 'People always talk about how great technology is, how it saves all this time. But what good is saved time if nobody uses it? It just turns into more busy work.',
    source: 'Before Sunrise',
    image: '/images/quotes/before-sunrise.jpg',
  },
  {
    id: 'life-of-pi-letting-go',
    text: 'I suppose in the end, the whole of life becomes an act of letting go, but what always hurts the most is not taking a moment to say goodbye.',
    source: 'Life of Pi',
    image: '/images/quotes/life-of-pi.jpg',
  },
];
