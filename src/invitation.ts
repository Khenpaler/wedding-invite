/**
 * Everything on the invitation, hard-coded. Edit this file and redeploy.
 *
 * Pictures: put files in public/photos/ and write their path, e.g. "/photos/hero.jpg".
 * An empty string ("") shows a blank frame of the same shape, so you can see where it goes.
 * Every name, date and number below is a placeholder unless the couple has supplied it.
 */

export const invitation = {
  eventName: 'Migs and Fredch Wedding',

  // The cover the guest sees first. `image` is the still picture (envelope, flowers).
  // `video` is optional: it plays once after the tap (an envelope opening, a seal reveal),
  // then the invitation shows (cut off after 15 seconds). Leave both empty for the drawn envelope.
  splash: {
    image: '/intro-cover.jpg',
    video: '/intro.mp4',
    buttonLabel: 'Open Invitation',
    // Played as the drawn envelope opens. Empty: a soft paper slide made in the browser.
    // 'none': no sound (the music still starts).
    // For a real recording, put a short clip (about 2.5 s) in public/sfx/ and write its
    // path, e.g. '/sfx/envelope.mp3'. Free CC0 clips: freesound.org, search "envelope open".
    sound: '',
  },

  // Starts on the "Open Invitation" tap and loops. Use a track you have the right to publish.
  music: '/music/song.mp3',

  hero: {
    photo: '/photos/hero.webp',
    titleTop: "You're Cordially",
    titleBottom: 'Invited',
    date: '12.30.2026',
  },

  names: { text: 'Migs & Fredch', subtitle: 'are getting married' },

  welcome: {
    title: 'Join Our Celebration',
    body: 'We invite you to share in the joy of beginning our new life together as we exchange vows. We are so excited to celebrate our special day surrounded by our beloved family and friends.',
  },

  // month is 1–12.
  calendar: { year: 2026, month: 12, day: 30 },

  polaroids: ['/photos/polaroid-1.webp', '/photos/polaroid-2.webp'],

  loveStory: {
    title: 'Our Love Story',
    chapters: [
      {
        title: 'How We Met',
        body: 'Our first meeting was at 7 Seas. At that time, we were just friends, simply getting to know each other without knowing what the future had in store for us.\n\nAfter we went home from 7 Seas, Migs sent me a friend request. I accepted it, and from there, our conversations began. Little did I know that a simple friend request would become the beginning of something so beautiful.',
        photo: '/photos/story-1.webp',
      },
      {
        title: 'The Years Between',
        body: 'On August 16, 2022, Migs finally asked if he could court me. And after months of getting to know each other, we officially became a couple on August 16, 2023.',
        photo: '/photos/story-2.webp',
      },
    ],
  },

  schedule: {
    title: 'The Schedule of Our Day',
    items: [
      { time: '1:40 PM', label: 'Arrival at Kingdom Hall', desc: 'Guests and entourage arrive and take their seats.' },
      { time: '2:00 PM', label: 'Wedding Ceremony', desc: 'The wedding ceremony, a brief talk based on the Bible, and the exchange of vows.' },
      { time: '3:40 PM', label: 'Photos', desc: 'Family and friends gather for pictures with the couple.' },
      { time: '5:00 PM', label: 'Reception', desc: 'Dinner, program and dancing.' },
    ],
  },

  dressCode: {
    title: 'Attire & Color Motif',
    body: 'We would love to see you in your formal attire. We encourage you to dress in our wedding colors.',
    photo: '/photos/attire.webp',
    blocks: [
      {
        audience: 'Entourage',
        women: 'Formal long dress, Filipiniana or Alampay in our earthy palette.',
        men: 'Barong Tagalog with dark trousers.',
        colors: ['#e8d8c8', '#c8ad8d', '#9e7b5d', '#a6633c', '#4a2e1b'],
      },
      {
        audience: 'Guests',
        women: 'Cocktail or long dress in our palette.',
        men: 'Long-sleeve polo or dress shirt with slacks.',
        colors: ['#e8d8c8', '#c8ad8d', '#9e7b5d', '#a6633c'],
      },
    ],
  },

  venue: {
    title: 'Locations & Map',
    venues: [
      {
        label: 'Ceremony',
        name: "Gusa, Kingdom Hall of Jehovah's Witnesses",
        address: 'Cagayan de Oro City, Misamis Oriental',
        time: '2:00 PM',
        photo: '/photos/venue-ceremony.webp',
        // Paste the "Share" link from Google Maps here.
        mapUrl:
          'https://www.google.com/maps/place/Kingdom+Hall+of+Jehovah%E2%80%99s+Witnesses/@8.4588723,124.6436885,14z/data=!4m10!1m2!2m1!1skingdom+of+hall+jehovah+witness!3m6!1s0x32ffed59cf0f34a1:0x16f3a5a3e28b3db5!8m2!3d8.4749346!4d124.6875551!15sCh9raW5nZG9tIG9mIGhhbGwgamVob3ZhaCB3aXRuZXNzkgEXamVob3ZhaHNfd2l0bmVzc19jaHVyY2jgAQA!16s%2Fg%2F1pzxw73mp',
      },
      {
        label: 'Reception',
        name: 'Pearlmont Hotel',
        address: 'Limketkai Drive, Cagayan de Oro City, Misamis Oriental',
        time: '5:00 PM',
        photo: '/photos/venue-reception.webp',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pearlmont+Hotel+Limketkai+Drive+Cagayan+de+Oro',
      },
    ],
  },

  saveTheDate: {
    title: 'Save The Date',
    subtitle: "We can't wait to celebrate with you.",
    photos: Array.from({ length: 9 }, (_, i) => `/photos/save-${i + 1}.webp`),
  },

  rsvp: {
    heading: 'RSVP',
    description:
      'Your reply helps us prepare everything, from seating to catering, so every detail is ready for you. Kindly confirm your attendance before the deadline.',
    deadline: 'December 15, 2026',
    // The Google Form's EMBED link: in Google Forms press Send, then the <> tab, and copy
    // the src="…" part. It looks like
    //   https://docs.google.com/forms/d/e/<long id>/viewform?embedded=true
    // Not the …/edit link: that is the editor and guests cannot open it.
    // In the form's settings keep "Limit to 1 response" and "Collect email addresses: Verified"
    // OFF; both make guests sign in to Google, which fails inside the page.
    formEmbedUrl: '',
    // Google Forms does not resize itself. Raise this if the form is cut off.
    formHeight: 1100,
  },

  entourage: {
    title: 'Entourage',
    groups: [
      { title: "Groom's Parents", members: ['Grego Ray A. Pantanosas', 'Pamela O. Pantanosas'] },
      { title: "Bride's Parents", members: ['Merlyn Pinote Tantan', 'Alfredo Colegado Tantan'] },
      {
        title: 'Witnesses',
        members: ['Mr. Roel Hinacay & Mrs. Cherry Mae Hinacay', 'Mr. Ed Labla & Mrs. Lutchie Labla', 'Mrs. Shella Tarepe', 'Mrs. Stephany Hill'],
      },
      { title: 'Officiating Minister', members: ['Bro. Florencio Daynos'] },
      { title: 'Wedding Speaker', members: ['Arnel Salape'] },
      { title: 'Chairman', members: ['Bro. Adrian Perez'] },
      { title: 'Director of the Ceremony', members: ['Dennis Patilano'] },
      { title: 'Director of the Feast', members: ['William Patilano'] },
      { title: 'Assistant', members: ['Raymond Cainoy'] },
      { title: 'Best Man', members: ['Ar-Ar Dagandara'] },
      { title: 'Maid of Honor', members: ['Grianne Jade Pantanosas'] },
      {
        title: 'Groomsmen',
        members: ['John Lloyd Salas', 'Jomer Moral', 'Eduard Dabatian', 'Jhon Dave Paje', 'Nelson Abad', 'Kenneth Heredia', 'Lexter Laga'],
      },
      {
        title: 'Bridesmaids',
        members: ['Carmi Love Salas', 'Joanna Moral', 'Marydel Colao', 'ShaneLee Abastillas', 'Loriebe Domino', 'Cyrelle Jane Heredia', 'Angel Baguio'],
      },
      {
        title: 'Flower Ladies',
        members: [
          'Janella Lavigne Tantan',
          'Shaira Lyzadel Tantan',
          'Jamara Lexxin Laga',
          'Anna Maxine Tantan',
          'Nika Ruelo',
          'Amera Bayaguinio',
          'Shaniah Fheb Cambari',
          'Kendra Hill',
        ],
      },
      { title: 'Bearers', members: ['Aiden Tarepe', 'Andre Bayaguinio'] },
    ],
  },

  details: {
    title: 'Good to Know',
    items: [
      { title: 'Punctuality', body: 'Please arrive at least 30 minutes before the ceremony starts.' },
      { title: 'Gifts', body: 'Your presence is the best gift. If you wish to give, a monetary gift is appreciated.' },
      { title: 'Unplugged Ceremony', body: 'Please keep phones away during the ceremony. Our photographer has it covered.' },
    ],
  },

  contacts: {
    title: 'Contacts',
    body: 'For any questions about our wedding, please reach out to us.',
    phones: [
      { name: 'Freddylin Tan-tan', number: '0906 034 7332' },
      { name: 'GregoMiguel Pantanosas', number: '0906 665 4990' },
    ],
  },

  faq: {
    title: 'Frequently Asked Questions',
    items: [
      { question: 'When is the deadline to RSVP?', answer: 'Please reply on or before December 15, 2026.' },
      { question: 'Can I bring a plus one?', answer: 'Our celebration is intimate; only the names on the invitation are expected.' },
      { question: 'Is there parking?', answer: 'Yes, both venues have parking for guests.' },
    ],
  },

  closing: {
    title: 'We look forward to sharing this beautiful day with you!',
    names: 'Migs & Fredch',
    date: '12.30.2026',
    photo: '/photos/closing.webp',
  },

  // Give the time zone (+08:00 is the Philippines), or each guest's phone uses its own.
  countdown: { target: '2026-12-30T14:00:00+08:00', label: 'Until Our Wedding' },
}

export type Invitation = typeof invitation
