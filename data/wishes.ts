export type WishTheme = 'lime' | 'cream' | 'cobalt' | 'clay' | 'sky'

export interface Wish {
  id: string
  from: string
  relation: string
  theme: WishTheme
  kicker: string
  title: string
  titleAccent: string
  paragraphs: string[]
  signature: string
  signOff: string
  image: string
  imageAlt: string
  imageCaption: string
  note: string
  compact?: boolean
}

export const wishes: Wish[] = [
  {
    id: 'nkem',
    from: 'Nkem',
    relation: 'Your wife',
    theme: 'lime',
    kicker: 'To my forever person',
    title: 'My darling husband,',
    titleAccent: 'my boyfriend for life.',
    paragraphs: [
      'The father of my beloved children. As you enter a new chapter in your life today. I pray God Almighty blesses and strengthens you with good health and longevity in Jesus Mighty Name Amen',
      'I love you 😍',
      'We shall both live to enjoy the fruits of our labour together In Jesus name, Amen'
    ],
    signature: 'Your Nkem.',
    signOff: 'With all my love,',
    image: 'images/parents-looking.webp',
    imageAlt: 'Nkem and Daddy in matching blue and white outfits, smiling at each other',
    imageCaption: 'My favourite view.',
    note: 'Boyfriend for life.'
  },
  {
    id: 'godfrey',
    from: 'Godfrey',
    relation: 'Your son',
    theme: 'cream',
    kicker: 'For the man who always shows up',
    title: 'Thank you for',
    titleAccent: 'everything, Daddy.',
    paragraphs: [
      'Happy birthday, Daddy! Thank you for everything you do and for always being there whenever we need you. Your hard work, patience, and guidance mean more than words can say, and we are so grateful for every moment we get to share with you.',
      'Wishing you a day filled with relaxation and a year ahead full of good health, laughter, and happiness. We love you'
    ],
    signature: 'Godfrey',
    signOff: 'With gratitude,',
    image: 'images/dad-portrait.webp',
    imageAlt: 'Daddy in a crisp white outfit, smiling warmly at the camera',
    imageCaption: 'Strength, in its gentlest form.',
    note: 'Hard work. Patience. Guidance.'
  },
  {
    id: 'deedee',
    from: 'Deedee',
    relation: 'Your daughter',
    theme: 'cobalt',
    kicker: 'A love letter from your daughter',
    title: 'Quiet strength.',
    titleAccent: 'Loud love.',
    paragraphs: [
      'Happy Birthday, Dad! Thank you for the quiet strength, the guidance, and everything you’ve done to hold things together and push us forward.',
      'Wishing you a year ahead filled with good health, peace of mind, and plenty of reasons to smile. We appreciate you more than words on a screen can say.'
    ],
    signature: 'Deedee',
    signOff: 'With so much love,',
    image: 'images/family-trio.webp',
    imageAlt: 'Daddy with two of his daughters in matching blue outfits',
    imageCaption: 'His girls, always.',
    note: 'Our calm in every storm.'
  },
  {
    id: 'ada',
    from: 'Ada',
    relation: 'Your daughter',
    theme: 'clay',
    kicker: 'To the best dad I know',
    title: 'I couldn’t have asked',
    titleAccent: 'for a better father.',
    paragraphs: [
      'Happy birthday, Daddy!!! You are awesome and amazing. I am so happy that you are my dad because I couldn’t have asked for a better father. Your strength and hardwork speaks volumes.',
      'As you step into a new year, I pray for God’s grace and favour in your life. You shall live long in good health and prosper. You shall carry your grandchildren in Jesus name. Amen. We love you so much.'
    ],
    signature: 'Ada',
    signOff: 'With all my heart,',
    image: 'images/graduation.webp',
    imageAlt: 'Ada in her graduation gown with Daddy, holding a pink celebration cake',
    imageCaption: 'Proud Dad, prouder daughter.',
    note: 'To many more celebrations.'
  },
  {
    id: 'amaka',
    from: 'Amaka',
    relation: 'Your daughter',
    theme: 'sky',
    kicker: 'From your grateful daughter',
    title: 'For every sacrifice,',
    titleAccent: 'thank you.',
    paragraphs: [
      'Happy Birthday, my Daddy! ✨♥️',
      'I pray God blesses you with many more years of good health, peace and happiness. May he protect you, grant your heart’s desires and let you enjoy the fruits of your labour.',
      'Thank you for your unconditional love, sacrifices and all the ways you have stood by me. I am deeply grateful for you. I pray life gives you as much joy as you have brought into mine. Thank you being my Father. I love you dearly. ♥️'
    ],
    signature: 'Amaka',
    signOff: 'Your daughter,',
    image: 'images/family-four.webp',
    imageAlt: 'Daddy and Mummy with two of their daughters in matching royal blue outfits',
    imageCaption: 'Family, always.',
    note: 'Loved beyond measure.',
    compact: true
  }
]
