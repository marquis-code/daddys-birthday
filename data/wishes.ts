export type WishTheme = 'royal' | 'cream' | 'cobalt' | 'clay' | 'sky'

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
    theme: 'royal',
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
    id: 'david',
    from: 'David',
    relation: 'Your son',
    theme: 'sky',
    kicker: 'A love letter from your son',
    title: 'Quiet strength.',
    titleAccent: 'Loud love.',
    paragraphs: [
      'Happy Birthday, Dad! Thank you for the quiet strength, the guidance, and everything you’ve done to hold things together and push us forward.',
      'Wishing you a year ahead filled with good health, peace of mind, and plenty of reasons to smile. We appreciate you more than words on a screen can say.'
    ],
    signature: 'David',
    signOff: 'With so much love,',
    image: 'images/family-five.webp',
    imageAlt: 'Daddy and Mummy with three of their sons in white outfits',
    imageCaption: 'The family, together.',
    note: 'Raised by the best.'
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
    image: 'images/family-trio.webp',
    imageAlt: 'Daddy with two of his daughters in matching blue outfits',
    imageCaption: 'His girls, always.',
    note: 'Our calm in every storm.'
  },
  {
    id: 'amaka',
    from: 'Amaka',
    relation: 'Your daughter',
    theme: 'ice',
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
    image: 'images/graduation.webp',
    imageAlt: 'Amaka in her graduation gown with Daddy, holding a pink celebration cake',
    imageCaption: 'Proud Dad, prouder daughter.',
    note: 'To many more celebrations.',
    compact: true
  },
  {
    id: 'goodluck',
    from: 'Goodluck',
    relation: 'Your son',
    theme: 'cobalt',
    kicker: 'A birthday prayer from your son',
    title: 'Happy Birthday,',
    titleAccent: 'Dad.',
    paragraphs: [
      'Happy Birthday, Dad! ❤️',
      'I pray that God continues to bless you with long life, good health, peace, happiness and endless joy. Thank you for all your sacrifices, love, care and everything you do for our family. May God continue to strengthen you, guide your steps and bless the work of your hands. May this new year of your life bring you greater achievements, answered prayers and countless reasons to smile.',
      'I am truly grateful to have you as my father. May you continue to enjoy the fruits of your labour and may God’s protection never depart from you. I love you, Dad. Happy Birthday once again! ❤️'
    ],
    signature: 'Goodluck aka Goodyboy',
    signOff: 'With all my love,',
    image: 'images/family-six.webp',
    imageAlt: 'Daddy and Mummy with their children in white and royal blue outfits',
    imageCaption: 'Our family, together.',
    note: 'Grateful for you, Dad.',
    compact: true
  },
  {
    id: 'mummy-elena',
    from: 'Mummy Elena',
    relation: 'Your niece',
    theme: 'cream',
    kicker: 'A birthday blessing from your niece',
    title: 'Our very own',
    titleAccent: 'Daddy Benin.',
    paragraphs: [
      'My dearest beloved Uncle.. Our very own Daddy Benin as my girls fondly call you... You are a man of repute and principle. Your exemplary leadership and guidance has impacted and shaped my life. God bless you for loving us so wholeheartedly..',
      'On this special day, i pray that God’s favour forever surrounds you like a shield. His goodness and mercies follow you wherever you go. You continually prosper in His Perfect will for your health and in all your endeavors..',
      'We love you Daddy Benin... Happy birthday!!! Hip! hip!! hip!!! Hurrah!!! 💃💃💃🥳🥂🥰'
    ],
    signature: 'Mummy Elena.',
    signOff: 'With all our love,',
    image: 'images/mummy-elena.webp',
    imageAlt: 'Daddy and Mummy Elena at a Christmas celebration in matching burgundy outfits',
    imageCaption: 'Our very own Daddy Benin.',
    note: 'Favour and mercy, always.',
    compact: true
  }
]
