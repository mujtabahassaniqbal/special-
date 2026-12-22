// ---------------------------------------------------------------------------
// Every word on the website lives in this file.
// Edit the text between the quotes, save, and the page updates.
// ---------------------------------------------------------------------------

export const invitation = {
  greeting: 'My Dearest',
  name: 'Zahruuu...',
  subtitle: 'I made a little world for the girl who holds the most special place in my heart.',
  note: 'Just for you, Buggu.',
  button: 'Open Your Little World',
}

// `emphasis: true` shows a line larger, as the emotional centre of the letter.
export const apology = {
  heading: ['Before', 'Anything', 'Else...'],
  greeting: 'My Dearest Zahra,',
  paragraphs: [
    { text: "I know things haven't felt right between us, and I know we had a misunderstanding." },
    { text: "Maybe we didn't understand each other properly. Maybe some of my words or actions made you feel something I never wanted you to feel." },
    { text: "But I don't want to dismiss your feelings just because I see things differently." },
    { text: "I'm sorry, my love.", emphasis: true },
    { text: "I don't want to win arguments against you. I want us to understand each other." },
    { text: 'I want to be someone you can comfortably share your feelings with, even when those feelings are difficult.' },
    { text: "You don't have to pretend to be okay just to make me happy." },
    { text: "Take your time. Tell me what's in your heart, and let me listen." },
    { text: 'I love you, Zahra. Not just when everything is beautiful between us, but also when things get difficult.' },
  ],
  closing: 'Your',
  signature: 'Mujtaba',
}

export const heart = {
  heading: ['Please Understand', 'My Heart'],
  statements: [
    { text: 'Tum meri zindagi ka bohat khoobsurat hissa ho.', lang: 'ur-Latn' },
    { text: 'Your feelings matter to me, always.' },
    { text: "I don't want misunderstandings to create distance between us." },
    { text: "I don't expect us to be perfect. I want us to understand each other." },
    { text: 'No matter how difficult a day becomes, I still want to build my future with you.' },
  ],
}

export const reasons = {
  heading: ['Thirty Little Reasons,', 'One Big Love'],
  intro: 'Tap a note to unfold it. When all thirty are open, something else will be too.',
  notes: [
    'Your beautiful smile.',
    'The way you say my name.',
    'Your cute little tantrums.',
    'Your kindness.',
    'Your adorable expressions.',
    'Your voice.',
    'Your caring nature.',
    'Your silly moments.',
    'Your beautiful heart.',
    'The way you make ordinary moments special.',
    'Your honesty.',
    'Your laugh.',
    'Your little habits.',
    'Your beautiful personality.',
    'The way you make me smile.',
    'Your warmth.',
    'Your patience.',
    'Your beautiful eyes.',
    'Your affection.',
    'Your uniqueness.',
    'Your confidence.',
    'Your softness.',
    'Your determination.',
    'Your sense of humour.',
    'Your thoughtful little gestures.',
    'Your presence.',
    'Your dreams.',
    'Your individuality.',
    'The happiness you bring into my life.',
    'Simply because you are Zahra.',
  ],
  secret: ["Because you're YOU.", "And honestly, that's enough."],
}

// PERSONALISE ME: replace each `date` with your real one, for example '14 February 2024',
// and rewrite each `memory` with what actually happened that day.
// Until you do, the page shows gentle wording that is true for any couple.
export const universe = {
  heading: ['Our Story Is', 'Still Being Written'],
  intro: 'Every star here is a moment that led me to you. Tap one to read it.',
  milestones: [
    {
      title: 'The day our story began',
      date: 'A date we both know',
      memory: 'It looked like any other day. I had no idea it was the first page of my favourite story.',
    },
    {
      title: 'The first time you made me smile',
      date: 'Sooner than you think',
      memory: "You probably didn't notice. I did, and I have been smiling because of you ever since.",
    },
    {
      title: 'The moment I realized you were special',
      date: 'A moment I keep to myself',
      memory: 'Something in me went quiet and sure. Ask me about it one day, and I will tell you everything.',
    },
    {
      title: 'The day you became my fiancée',
      date: 'The best date on my calendar',
      memory: 'The day "you and me" quietly became "us". I am still so grateful for your yes.',
    },
    {
      title: 'Today',
      date: 'Still writing our story',
      memory: 'Some pages are harder to write than others. I want to write every one of them with you.',
    },
  ],
}

// Names are drawn from the letters in src/lib/constellation.js.
export const stars = {
  heading: ['Our Names', 'in the Stars'],
  intro: 'Look up for a moment. The sky has been trying to tell you something.',
  names: ['Mujtaba', 'Zahra'],
  again: 'Watch it again',
}

export const here = {
  heading: ['If You Were Here', 'Right Now...'],
  text: [
    "Buggu, if I could be with you right now, I wouldn't start with an argument or an explanation.",
    "I'd just want to hold your hand, look at you, and remind you that you're loved.",
  ],
  actions: [
    {
      id: 'hug',
      label: 'Send me a hug',
      message: "Come here, Buggu. This is the longest, tightest hug I know how to send, and I'm not letting go first.",
    },
    {
      id: 'kiss',
      label: 'Give me a forehead kiss',
      message: "One soft kiss, right on your forehead. The kind that says you're safe, you're loved, and I'm right here.",
    },
    {
      id: 'talk',
      label: 'I want to talk to you',
      message: "I'm listening. Call me or text me whenever you're ready. Start anywhere, even in the middle. I won't interrupt.",
    },
  ],
}

export const promises = {
  heading: ['Promises', 'I Want to Keep'],
  items: [
    'to listen before reacting.',
    'not to dismiss your feelings.',
    'to communicate instead of letting misunderstandings grow.',
    'to respect you even when we disagree.',
    'to keep putting effort into our relationship.',
    'never to take your love for granted.',
  ],
  closing: "I don't promise to be a perfect man. I promise to keep working on being a better partner for you.",
}

// `effect` picks the opening animation. All twelve are defined in src/lib/openEffects.js.
export const openWhen = {
  heading: ['A Thousand', 'Little Surprises'],
  intro: 'Twelve envelopes, for twelve kinds of days. Open the one you need. The rest will wait for you.',
  envelopes: [
    {
      title: 'you miss me',
      effect: 'drift',
      message: "Close your eyes for a second. Wherever I am, there's a very good chance I'm missing you too. So don't wait for a reason. Message me. You are the reason.",
    },
    {
      title: "you're angry with me",
      effect: 'soften',
      message: "You're allowed to be. Be angry, be quiet, take the time you need. Just don't carry it alone. When you're ready, tell me what hurt, and I'll listen before I say a single word.",
    },
    {
      title: 'you need a smile',
      effect: 'bounce',
      message: "Your assignment: go to the nearest mirror and look at the reason I grin at my phone like a fool. There. That smile. Keep it on for me.",
    },
    {
      title: 'you feel lonely',
      effect: 'together',
      message: "There's someone who would rather hear about your boring day than anyone else's exciting one. Call me and tell me everything. Or say nothing, and we'll be quiet together.",
    },
    {
      title: 'you want a hug',
      effect: 'squeeze',
      message: "Wrap your arms around yourself and squeeze. That one is on loan from me. I owe you the real one, and I plan to pay it back with a lot of interest.",
    },
    {
      title: 'you want to feel special',
      effect: 'unfurl',
      message: "Out of everyone in the whole world, you're the one I sat down and built a little world for. Not because of anything you did today. Just because of who you are to me.",
    },
    {
      title: 'you cannot sleep',
      effect: 'moonfall',
      message: "Put the phone down after this one, okay? Breathe in slowly. Breathe out. Whatever is keeping you awake can wait until morning, and in the morning you'll have me. Shab bakhair, meri jaan.",
    },
    {
      title: 'you need reassurance',
      effect: 'unfold',
      message: "One hard conversation doesn't undo all this love. Even on the days we get it wrong, I'm still choosing you. I'm here, and I'm not going anywhere.",
    },
    {
      title: 'you want to laugh',
      effect: 'tumble',
      message: 'Important news: a thorough and completely unbiased study has found that Zahra is the cutest person alive. The study had one researcher. He is engaged to her. He stands by the results.',
    },
    {
      title: 'you doubt yourself',
      effect: 'spotlight',
      message: "I wish you could borrow my eyes for five minutes. You'd see how strong you are and how much good you carry around without noticing. Until you can see it too, take my word for it.",
    },
    {
      title: 'you need motivation',
      effect: 'sunrise',
      message: "You don't have to finish everything today. Do the next small thing, then the one after that. I'm cheering for you the whole way, loudly and a little embarrassingly.",
    },
    {
      title: "just because you're my favourite girl",
      effect: 'petals',
      whole: true,
      message: "No occasion. No reason. I wanted you to have one envelope that says it plainly: you're my favourite girl, my favourite notification and my favourite part of any day. Always, Buggu.",
    },
  ],
}

export const garden = {
  heading: ['A Garden', 'That Blooms for You'],
  intro: 'Touch the grass and a flower will grow. Plant ten, and the garden will tell you a secret.',
  hint: 'Tap anywhere in the garden',
  message: 'Every flower is beautiful, but none is as special as you.',
}

export const forever = {
  heading: ['I Dream About', 'Our Little Forever'],
  lead: 'Imagine our little home...',
  dreams: [
    'Morning coffee together.',
    'Random hugs in the kitchen.',
    'Making each other laugh.',
    'Little arguments followed by understanding.',
    'Celebrating every little achievement.',
    'Praying for each other.',
    'Growing together.',
    'Growing old together.',
  ],
  closing: "I don't just dream about marrying you. I dream about making you happy in all the ordinary little moments that come after it.",
}

export const lastLetter = {
  heading: 'One Last Letter',
  hint: 'Tap the envelope. I saved the most important words for the end.',
  greeting: 'My Beautiful Zahra,',
  paragraphs: [
    { text: "If you've reached this page, I hope at least one little thing on this website made you smile." },
    { text: 'I created this little world because sometimes I struggle to express everything I feel in words.' },
    { text: "You're not just my fiancée. You're the girl I want to share my happiness with, my worries with, my silly moments with, and all the beautiful chapters of life with." },
    { text: "I know we'll have disagreements. We'll sometimes misunderstand each other. But I never want those moments to make us forget how much we mean to each other." },
    { text: "I don't need you to stop being upset immediately." },
    { text: "I just want you to know that I'm here, I care, and I want to understand you." },
    { text: 'Thank you for being my Zahra.', emphasis: true },
    { text: 'Thank you for being my Buggu.', emphasis: true },
    { text: 'And thank you for being the girl I get to call mine.', emphasis: true },
    { text: 'I love you, Zahra. Today, tomorrow, and in all the little moments in between.' },
  ],
  closing: 'Forever yours,',
  signature: 'Mujtaba Hassan',
  again: 'Read it from the beginning',
}

// The name shown in the music player. The song itself is in src/assets/music.
export const music = {
  title: 'Tum Se Hi',
}
