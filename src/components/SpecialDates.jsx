import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays,
  Heart,
  Sparkles,
  BookHeart,
  X,
} from "lucide-react";


const specialDates = [
  // JANUARY
  {
    month: "JANUARY",
    day: "23",
    weekday: "FRIDAY",
    title: " The First Little Gift",
    description: "Before we met again at Navdant, after a few failed attempts to meet you, the little frame reached you before I could. And that's how your fan made her first little appearance! ❤️",
    icon: "🎁",
  },

  // FEBRUARY
  {
    month: "FEBRUARY",
    day: "09",
    weekday: "MONDAY",
    title: "First Visit to Navdant",
    description: "Apparently, my tooth needed some attention after all those years… or maybe I was just looking for the perfect excuse to finally visit Navdant and meet my favourite dentist! After all, I don't think I know any other dentist! 😂❤️",
    icon: "🏥",
  },
  {
    month: "FEBRUARY",
    day: "19",
    weekday: "THURSDAY",
    title: "Another Check-up Day",
    description: "Just another regular check-up visit to Navdant… slowly becoming a familiar little place in my calendar. ❤️",
    icon: "💙",
  },

  // MARCH
  {
    month: "MARCH",
    day: "06",
    weekday: "FRIDAY",
    title: "A Special Day",
    description: "It was Jinal's Haldi, and you sent Urvashiben to pick me up. That little gesture made me feel so special! We had sevpuri together and clicked our very first photo ever. A simple day, but such a lovely memory. ❤️",
    icon: "✨",
  },
  {
    month: "MARCH",
    day: "08",
    weekday: "SUNDAY",
    title: "The Ghaghra Visit",
    description: "Once when you said, Ghaghro pehrelo hote toh Navsari pan aavi jate, Well, I finally visited Navdant in my ghaghra! A little twirl in front of you, and Jinal's wedding was just the perfect excuse to visit Navdant again. 😉❤️",
    icon: "💙",
  },
  {
    month: "MARCH",
    day: "12",
    weekday: "THURSDAY",
    title: "Dentist Calling",
    description: "Finally got my retainer! One little step towards my perfect smile and another date worth remembering. ❤️",
    icon: "🌸",
  },
  {
    month: "MARCH",
    day: "28",
    weekday: "SATURDAY",
    title: "The 15-Day Routine 🦷",
    description: "And so began my little routine of visiting every 15 days for a retainer check-up. Another appointment added to the calendar! ❤️",
    icon: "❤️",
  },

  // APRIL
  {
    month: "APRIL",
    day: "18",
    weekday: "SATURDAY",
    title: "Random Little Moments 🌷",
    description: "Bhakti took me along for her routine check-up. We had Riteshbhai's khaman, spent some time chatting about all sorts of random things, and I even clicked some candid pictures of you — always finding little ways to adore you, even through my camera! ❤️ ",
    icon: "🌷",
  },
  {
    month: "APRIL",
    day: "25",
    weekday: "SATURDAY",
    title: "A Little Excuse to Meet 🏡",
    description: "We were already chatting when I somehow found out you were nearby with Jigarbhai. And then you came up with a little reason to tell Jigarbhai that I had seen you both and was calling! Somehow, that little excuse made our evening meeting happen. ❤️",
    icon: "🏡",
  },

  // MAY
  {
    month: "MAY",
    day: "11",
    weekday: "MONDAY",
    title: "A Blessing to Take Home 🙏",
    description: "After my visit to Sarangpur Mandir, I came to meet you with a little excuse of project work. You had just returned from Diva Bet, and before I left, you gave me Datt Bavani and lovingly placed your hand on my head to bless me. A moment I'll always remember and cherish. ❤️",
    icon: "🙏",
  },
  {
    month: "MAY",
    day: "15",
    weekday: "FRIDAY",
    title: "The Beginning of Navdant App 💻",
    description: "The day we officially started working on our Navdant app! I also got to meet Mummy that day. And from then on, I found more reasons to sit beside you, quietly stare at you while you worked, and become a little more involved in the world of Navdant. ❤️",
    icon: "💻",
  },
  {
    month: "MAY",
    day: "20",
    weekday: "WEDNESDAY",
    title: "Sweet Mango Surprise 🥭",
    description: "You came all the way to my home just to bring me some sweet mangoes. The mangoes were sweet, but they felt even sweeter because they came from you! ❤️",
    icon: "🥭",
  },
  {
    month: "MAY",
    day: "30",
    weekday: "SATURDAY",
    title: "One Day, So Many Memories ❤️",
    description: "I visited to show you our app and brought some rice along. We had lunch together from the same thali. You gave me a ₹500 note from the 5494 series, which you had saved for so many years for me. And then came our first hug — a moment I wish I could remember every little detail of! As if the day wasn't special enough, we met again at Jigarbhai's clinic in the evening. So many beautiful moments packed into one day! ❤️",
    icon: "❤️",
  },

  // JUNE
  {
    month: "JUNE",
    day: "03",
    weekday: "WEDNESDAY",
    title: "A Little Appreciation ❤️",
    description: "I visited to show you something related to our app, and your simple “Very good” meant more to me than you probably realised. A small moment, but a special one for me.",
    icon: "✨",
  },
  {
    month: "JUNE",
    day: "11",
    weekday: "THURSDAY",
    title: "A Visit on a Not-So-Good Day",
    description: "It was Agyaras, and I made appam for you. You had fallen that day and were having a bad day, so I just wanted to do something nice. But you didn't even eat the appam! 😂 Anyway, the rest is history… ❤️",
    icon: "🍽️",
  },
  {
    month: "JUNE",
    day: "21",
    weekday: "SUNDAY",
    title: "The Fastest Arrival! 🚗",
    description: "An evening visit to Valsad with Bhakti, hoping to see you. You were out of town, but after I called, you rushed back in your Harrier within just a few minutes! 😂 That's when the Harrier earned its nickname, Tata Airlines! And even though I'm not a fan of Cassata ice cream, I ate it because you offered me some. ❤️",
    icon: "🌆",
  },
  {
    month: "JUNE",
    day: "29",
    weekday: "MONDAY",
    title: "A Quick Hello 💙",
    description: "Was out with Mummy, so thought of making a quick stop to see you. Sometimes even a few minutes are enough to make a day special. ❤️",
    icon: "💙",
  },

  // JULY
  {
    month: "JULY",
    day: "09",
    weekday: "THURSDAY",
    title: "Our Little Ritual 🌸",
    description: "By now, visiting Navdant whenever I'm in Valsad had become a little ritual. You know I never miss a chance to find a reason to see you! And this was our first meeting after the app launch. ❤️",
    icon: "🌸",
  },

  // AUGUST
  {
    month: "AUGUST",
    day: "5",
    weekday: "WEDNESDAY",
    title: "The Healthy Smile Anniversary",
    description: "We didn't get to meet on the Healthy Smile Anniversary, but I sent a few little gifts with all my love. What happened that day touched a part of my heart I can't quite put into words. That day made me realise even more how much I mean to you and how special a place I hold in your life. And your words on another day, saying you'd keep it deep down in your heart, made this memory even more precious. Some moments quietly find a permanent place in both our hearts. ❤️",
    icon: "🎁",
  },

  {
    month: "AUGUST",
    day: "19",
    weekday: "WEDNESDAY",
    title: "Another Visit to Our Navdant 💙",
    description: "Another trip to Valsad, another visit to Navdant — the ritual continues! This time, I brought along a napkin embroidered with our clinic's name. Somewhere along the way, Navdant stopped feeling like just a clinic you own and started feeling like a little place I belong to too. So, I guess now I can comfortably call it our clinic instead of just the clinic. ",
    icon: "🎁",
  },

  // SEPTEMBER
  {
    month: "SEPTEMBER",
    day: "09",
    weekday: "WEDNESDAY",
    title: "A New Reason to Visit 🤗",
    description: "Found yet another reason to visit you — this time, in the name of Shivu Ma'am's app! You even removed my nail paint yourself, so carefully. That was the first time we held each other's hands, and I still remember how sweet that little moment felt. And of course, those two hugs? I wish I could pause time and hold on to that feeling a little longer. ❤️",
    // description: "Found yet another reason to visit you — this time, in the name of Shivu Ma'am's app! And of course, those two hugs? I wish I could pause time and hold on to that feeling a little longer. ❤️",
    icon: "🤗",
  },
  {
    month: "SEPTEMBER",
    day: "23",
    weekday: "WEDNESDAY",
    title: "A Seat Beside You 🍴",
    description: "Another day, another reason to be around you! Getting to sit beside you, watch you work, and eat those spicy chhole chana. They were probably the sweetest chhole chana I've ever had, simply because you fed me. ❤️",
    icon: "🍴",
  },

  // OCTOBER
  {
    month: "OCTOBER",
    day: "01",
    weekday: "THURSDAY",
    title: "A Little Time, Just Us 🥗",
    description: "I brought you cake, and what made this day even more special was the fruit salad you specially made for me with your own hands. ❤️ Getting to spend a little more time alone with you, with no rush and no distractions, made it all the more precious. Some moments I just wish could have lasted a little longer.",
    icon: "💙",
  },
  {
    month: "OCTOBER",
    day: "14",
    weekday: "WEDNESDAY",
    title: "Cake vs. You ❤️",
    description: "Another not-so-good visit! You didn't eat my cake, and oh, I was So angry! I wanted to yell at you, but of course, I couldn't. 😂 I mean, how could I stay angry for long when I love you more than cake? ❤️",
    icon: "✨",
  },
  {
    month: "OCTOBER",
    day: "18",
    weekday: "SUNDAY",
    title: "Finally, Our Navratri Night",
    description: "Of course, after all my emotional blackmailing and drama, you finally decided to join me for Navratri night! 😂❤️ And those pictures captured some lovely moments from the evening. How can I forget how quickly you cleaned my hands? Hehehe… I actually felt a little blushed! 🙈 And that hanky of yours that I used… I think it hasn't been washed yet! 😂",
    icon: "💃",
  },
  {
    month: "OCTOBER",
    day: "21",
    weekday: "WEDNESDAY",
    title: "A Few Seconds Were Enough",
    description: "You were angry, but how could I let go of even a few seconds to see you? So, of course, I found a Vada Pav excuse to make a quick visit! 😂",
    icon: "🌷",
  },
  {
    month: "OCTOBER",
    day: "26",
    weekday: "MONDAY",
    title: "An Unexpected Little Invitation ☕",
    description: "I was at Masi's home when I casually asked if you were going to Daman, thinking I might join you. You weren't, but instead, you asked me to come over! And I did. Got to spend your break time together, just the two of us, with no one else around. A little unexpected plan that turned into some lovely time together. ❤️",
    icon: "☕",
  },

  // NOVEMBER
  {
    month: "NOVEMBER",
    day: "01",
    weekday: "SUNDAY",
    title: " Ice Cream Treat 🍦",
    description: "You brought me ice cream — tender coconut and, of course, plain chocolate specially for me! 😂 You know I don't like flavours, so you got me the simple one. The way you remember even these tiny details about me makes me feel so cared for. And since I was away from Dungri, Tame key tem addho jiv aema ghali reli!🤣❤️",
    icon: "🍦",
  },
  {
    month: "NOVEMBER",
    day: "07",
    weekday: "SATURDAY",
      title: "A Little Diwali Meet 🪔",
  description: "Thank you for the lovely lunch together! ❤️ A little Diwali surprise, one gift accepted (our Harrier!), and a little disappointment over the rest. I'm sorry for my behaviour that day. I was honestly quite sad, but tried not to let it show. I guess that's why I left with a slightly heavy heart. ❤️",
    icon: "🪔",
  },
  {
    month: "NOVEMBER",
    day: "21",
    weekday: "SATURDAY",
    title: "A Homemade Pasta Treat 🍝",
    description: "When Bhakti said she was visiting, I found my chance to come along too! And I couldn't show up empty-handed, so I made pasta for you, really hoping you'd like it.",
    icon: "🍝",
  },
  {
  month: "NOVEMBER",
  day: "26",
  weekday: "THURSDAY",
  title: "Lunch & That Silence ❤️",
  description: "After getting some work done, we had lunch together — khima pav, because mane bov bhukh lageli! 😂 And then we spent some time together... ohh, that silence! Sometimes, even without saying much, being together feels so good. ❤️",
  icon: "🍽️",
},
  {
  month: "NOVEMBER",
  day: "28",
  weekday: "SATURDAY",
  title: "Bahanu Toh Karvu J Pade! 😂",
  description: "It was the last Saturday of the month — your usual Dungri visit day. Even though I was away from Dungri, I reached on time, hoping to see you before you passed by my home. I was feeling so sleepy, but how could I sleep and miss a chance to see you? Sadly, I only managed to see your car! 😂 Pachi toh bahanu karvu j pade ne tamne jovanu… etle Jigarbhai ni clinic par aavvu j pade! ❤️",
  icon: "💙",
},
];



export default function SpecialDates() {
  const [selectedDate, setSelectedDate] = useState(null);

  return (
    <section className="special-dates-screen">
      <div className="dates-glow dates-glow-one" />
      <div className="dates-glow dates-glow-two" />

      <div className="dates-content">

        {/* PAGE HEADING */}
        <motion.div
          className="journal-heading"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="journal-eyebrow">
            <Sparkles size={14} />
            OUR LITTLE COLLECTION
          </span>

          <h1>
            These are the moments
            <br />
            <span>I want to remember...</span>
          </h1>

          <p>
            A little collection of dates, familiar places,
            and stories worth keeping.
          </p>

          <div className="journal-decoration">
            <span />
            <Heart size={17} />
            <span />
          </div>
        </motion.div>

        {/* JOURNAL INTRO */}
        <motion.div
          className="journal-intro"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="journal-intro-icon">
            <BookHeart size={24} />
          </div>

          <div>
            <span>2026 · OUR MEMORIES</span>
            <p>
              Every date has a little story behind it.
            </p>
          </div>

          <div className="journal-intro-count">
            {specialDates.length}
            <small>DATES</small>
          </div>
        </motion.div>

        {/* MONTH-WISE DATE COLLECTION */}
        <div className="journal-months">
          {Array.from(
            new Set(specialDates.map((item) => item.month))
          ).map((month, monthIndex) => (
            <motion.div
              className="journal-month"
              key={month}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: monthIndex * 0.06 }}
            >
              <div className="journal-month-heading">
                <span>{month}</span>
                <div />
                <Sparkles size={13} />
              </div>

              <div className="journal-date-grid">
                {specialDates
                  .filter((item) => item.month === month)
                  .map((item, index) => (
                    <motion.button
                      type="button"
                      key={`${item.month}-${item.day}`}
                      className={`journal-date-tile journal-tile-${index % 4}`}
                      whileHover={{
                        y: -5,
                        rotate: 0,
                        scale: 1.025,
                      }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedDate(item)}
                      aria-label={`Open memory for ${item.day} ${item.month}`}
                    >
                      <span className="journal-tile-weekday">
                        {item.weekday}
                      </span>

                      <span className="journal-tile-icon">
                        {item.icon}
                      </span>

                      <span className="journal-tile-day">
                        {item.day}
                      </span>

                      <span className="journal-tile-month">
                        {item.month}
                      </span>

                      <span className="journal-tile-bottom">
                        {item.title}
                      </span>
                    </motion.button>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CLOSING NOTE */}
        <motion.section
          className="dates-closing"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Sparkles className="closing-sparkle" size={22} />

          <p className="closing-eyebrow">
            A LITTLE NOTE BEFORE YOU GO
          </p>

          <h2>
            Not just dates, but pieces of my heart...
          </h2>

          <p className="closing-message">
            Every little moment has its own place in my heart.
            Some made me smile, some made me emotional, and
            some became memories I'll always cherish.
          </p>

          <div className="closing-divider">
            <span />
            <Heart size={17} />
            <span />
          </div>

          <h3>And I'm glad I got to share them with you.</h3>

          <p className="closing-wish">
            I hope life gives us many more little moments to look back on.
          </p>

          <h2 className="closing-birthday">
            Happy Birthday, Hiral Sir!
          </h2>

          <p className="closing-signature">With lots of love,</p>
          <p className="closing-name">Your Andh Bhakt ♡</p>

          <Heart className="closing-heart" size={23} />
        </motion.section>
      </div>

      {/* MEMORY REVEAL */}
      <AnimatePresence>
        {selectedDate && (
          <motion.div
            className="journal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDate(null)}
          >
            <motion.article
              className="journal-memory-page"
              initial={{
                opacity: 0,
                rotateY: -85,
                scale: 0.88,
              }}
              animate={{
                opacity: 1,
                rotateY: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                rotateY: 85,
                scale: 0.88,
              }}
              transition={{
                duration: 0.65,
                ease: [0.45, 0, 0.2, 1],
              }}
              style={{
                transformPerspective: 1200,
                transformOrigin: "left center",
              }}
              onClick={(event) => event.stopPropagation()}
            >
              {/* <button
                type="button"
                className="journal-close"
                onClick={() => setSelectedDate(null)}
                aria-label="Close memory"
              >
                <X size={21} />
              </button> */}

              <div className="journal-page-top">
                <span>OUR LITTLE COLLECTION</span>
                <span>{selectedDate.icon}</span>
              </div>

              <div className="journal-page-date">
                <span>{selectedDate.weekday}</span>
                <strong>{selectedDate.day}</strong>
                <span>{selectedDate.month}</span>
              </div>

              <div className="journal-page-divider">
                <span />
                <Heart size={18} />
                <span />
              </div>

              <div className="journal-page-story">
                <h2>{selectedDate.title}</h2>
                <p>{selectedDate.description}</p>
              </div>

              <div className="journal-page-footer">
                <span>A LITTLE PIECE OF OUR STORY</span>
                <Heart size={16} />
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
