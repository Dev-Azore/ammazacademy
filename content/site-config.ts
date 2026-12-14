export const SITE_CONFIG = {
  name: "Ammaz Academy",
  tagline: "Helping Your Child Speak Well, Think Creatively, and Shine.",
  contact: {
    phones: ["+234 907 051 0243", "+234 810 559 7671"],
    whatsapp: "2349070510243",
    address: "Ahmadu Mai Marsandi Street, Gate 4, CBN Quarters",
    keyword: "AMMAZ",
  },
  physical: {
    days: "Thursday & Friday",
    time: "4:00 PM – 5:30 PM",
    fees: { registration: "₦6,000 (one-off, school fees included)", monthly: "₦4,000/month" },
    levels: ["Beginner", "Intermediate", "Mastery"],
  },
  virtual: {
    duration: "6 months",
    price: "₦100,000 per student",
    oneOnOnePrice: "₦150,000 (Base + ₦50k)",
    weekly: [
      { type: "Live Class", focus: "New topics and concepts taught live by the tutor." },
      { type: "Review Session", focus: "Practice, Q&A, and reinforcing what was learned." },
      { type: "Presentation Day", focus: "Students present their stories and speeches." },
    ],
  },
  faq: [
    {
      q: "What age range do you accept?",
      a: "Our Physical Classes are tailored exclusively for teenagers (ages 10–17). For our Virtual Classes, we offer specialized tracks for teenagers (10–17) as well as a dedicated track for mature learners and adults who wish to improve their public speaking and professional communication."
    },
    {
      q: "How big are the classes?",
      a: "We keep classes small to ensure personalized attention. Physical classes are grouped into Beginner, Intermediate, and Mastery levels based on age and English fluency. Virtual classes offer Group Studies or One-on-One Tutor-to-Tutee sessions (available for an additional ₦50,000)."
    },
    {
      q: "What happens if my child misses a class?",
      a: "School Management must be notified before a class is missed. If prior notice is not given, standard school rules and penalties will apply. We encourage punctuality and commitment as it is vital to the child's learning progress."
    },
    {
      q: "What are the payment methods?",
      a: "We accept secure Bank Transfers for all payments. Alternatively, we accept Cash payments, but only if the payer specifically wishes to pay via cash."
    },
    {
      q: "What do I need for the Virtual Classes?",
      a: "A smartphone, tablet, or laptop with a stable internet connection is required. Classes will be hosted via WhatsApp, Zoom, or Google Meet, depending on the specific session."
    }
  ]
};

export const WHY_AMMAZ = [
  {
    title: "Learning by Doing",
    desc: "Instead of only copying notes and memorizing rules, your child will practice speaking, writing, and creating real things in class.",
    icon: "Sparkles"
  },
  {
    title: "Confidence in School & Life",
    desc: "When a child learns how to speak and write well, it helps them in all their school subjects, presentations, and daily life.",
    icon: "Shield"
  },
  {
    title: "Real Work You Can Be Proud Of",
    desc: "Your child will write short stories, give short speeches, and take part in class showcases where you can see their progress.",
    icon: "Star"
  },
  {
    title: "Built for the Future",
    desc: "We start with English and Creativity today, and later we will add Technology and Science, so your child grows with strong communication skills first.",
    icon: "Rocket"
  }
];

export const CURRICULUM = {
  english: {
    title: "Strong English Skills",
    icon: "BookOpen",
    items: [
      { title: "Grammar & New Words", desc: "How to speak and write correct English easily without boring lessons." },
      { title: "Public Speaking", desc: "How to stand up, speak boldly, and overcome shyness." },
      { title: "Storytelling & Reading", desc: "How to understand stories and tell their own ideas clearly." },
    ]
  },
  creativity: {
    title: "Creative Skills",
    icon: "PenTool",
    items: [
      { title: "Creative Writing", desc: "Writing fun stories, short plays, and poems from their own imagination." },
      { title: "Smart Thinking & Debate", desc: "Learning how to think fast, share good points, and answer questions calmly." },
      { title: "Modern Expression", desc: "Learning how to plan ideas, write simple scripts, and present projects nicely." },
    ]
  }
};