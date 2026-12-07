
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Mail,
  ArrowRight,
  Sparkles,
  Feather,
} from "lucide-react";

const letterParagraphs = [
  {
    type: "greeting",
    content: <>Dear Sir,</>,
  },
  {
    content: (
      <>
        Sometimes I wonder how a person can enter your life in one way
        and slowly become so many different things to you.
      </>
    ),
  },
  {
    content: (
      <>
        We started as a patient and a doctor. Then came a client and a
        developer. Somewhere along the way, we became friends. And today,
        honestly, I don't know what name to give this bond.
      </>
    ),
  },
  {
    type: "highlight",
    content: (
      <>
        Maybe it doesn't need a name. Because some connections are not
        meant to fit into definitions. They are simply meant to be felt.
      </>
    ),
  },
  {
    content: (
      <>
       We have become each other's <strong>Emotional Shelter</strong> and{" "}
<strong>Supporting Energy</strong> — something truly special that
we share and give to each other. ❤️
      </>
    ),
  },
  {
    content: (
      <>
        You know, I have always believed that somewhere in this life,
        I must have done some good karma, and that's why I got to know you.
        Maybe meeting you was one of those little gifts life had quietly
        saved for me.
      </>
    ),
  },
  {
    content: (
      <>
       I don't know what I did to deserve having someone like you in my life, but I'm truly grateful for the bond we've built. Sometimes I look back and think how a simple visit to Healthy Smile and Navdant turned into something I would never have imagined. And when you say, "You be like, why I haven't met you earlier," you're right. Every day, I feel that way, because in so many little ways, I'm living the life I dreamt of, and a lot of that is because of you.
<br/> 
<br/> 
Of course, I don't really have the right to say all these things to you or expect anything in return. I know you give me so much, perhaps more than I could ever repay. And even if I can never give back all that you've given me, I hope you know how deeply I appreciate every bit of it. ❤️
<br/> 
Maybe I've never said it directly, but I guess my ‘I love you’ is silent too! 😂 It's there in every conversation, every time I see you, every meeting, every goodbye, every goodnight, and all those little moments we share. ❤️
      </>
    ),
  },
  {
    type: "memory",
    content: (
      <>
        There are so many little things about you that have quietly
        become special to me.
        <br /><br />
        That <em>"Andh Bhakt"</em> you call me, the way my heart melts
        a little whenever you say <em>"Dika"</em>, <em>"Diku"</em>,<em>"Dikra"</em>,<em>"Baby"</em>,<em>"Shaani"</em>,
        or simply <em>"Vishwani..."</em>
      </>
    ),
  },
  {
    content: (
      <>
        And then there's that familiar question:
        <br />
        <em>"Me su kehv sambhd ne?"</em>
        <br />
        And that smile of yours when I ask <em>"Huuuuu?"</em> — I wish
        you knew how much I love that moment.
        <br />
        And of course, how can I forget favourite complaint about me — ‘Tane aangdi aape atle aakho Hiral j khechi le!’ 😂 Well, Sir, I guess that's just me… once I get a little of your time, I always want a little more.
      </>
    ),
  },
  {
    content: (
      <>
        Those late-night calls, waiting for a chance to talk to you,
        sometimes waiting for hours just to see you for a little while,
        getting excited about meeting you, seeing you, and getting that
        one hug...
      </>
    ),
  },
  {
    type: "highlight",
    content: (
      <>
        These may look like ordinary moments to someone else, but for me,
        they have become some of the most beautiful memories.
      </>
    ),
  },
  {
    content: (
      <>
        And Sir, there is something I really want to thank you for. Thank you for making me feel special in ways you might not even realise. Thank you for caring, for those little concerns, for asking, for listening, for making time, and for all those small gestures that sometimes mean much more than big words.

And of course, thank you for giving me entry into your pantry, the privilege of sitting beside you on the sofa, and allowing me to just keep staring at you when you're right in front of me! 😂 I know you sometimes feel a little conscious when I do that, but honestly, I love those moments. Hehehe! ❤️
      </>
    ),
  },
  {
    content: (
      <>
        Thank you for making me smile on ordinary days, for making me
        feel that I matter, and for giving me moments that I can quietly
        carry in my heart. You have made me feel cared for, valued, respected, and
        special. I appreciate all of it more than I can explain.
      </>
    ),
  },
  {
    type: "memory",
    content: (
      <>
        And then there is Navdant...
        <br /><br />
        “You are special to me, and Navdant is special to me too. Just as my bond with you has grown, I've developed a very special attachment to Navdant as well.” 💙
      </>
    ),
  },
  {
    content: (
      <>
        I have met you there so many times. Some visits had a reason,
        some were unexpected, and some were simply about seeing you
        for a little while.
      </>
    ),
  },
  {
    type: "highlight",
    content: (
      <>
        Somewhere along the way, Navdant stopped feeling like just a
        clinic to me. It started feeling like a little home.
        <br /><br />
        A place filled with familiar faces, familiar corners, little
        conversations, smiles, and memories I never want to forget.
        And honestly, a big part of why it feels so special is because
        you are there.
      </>
    ),
  },
  {
    content: (
      <>
        There is one feeling I don't know how to put into words.
        Somewhere along the way, my care for you became something deeper.
        I won't pretend that you are just an ordinary friend to me,
        because you are not. I have feelings for you, and I genuinely
        love the person you are.
      </>
    ),
  },
  {
    content: (
      <>
        But I also understand that everyone has their own circumstances,
        personal reasons, and things that are not always easy to explain.
        I never want you to feel that you have to love me back, choose me,
        or stay in my life just because I feel this way.
      </>
    ),
  },
  {
    type: "highlight",
    content: (
      <>
        I don't want to become an expectation in your life or a reason
        for you to feel pressured. I just want you to know that what I
        feel is genuine. I respect your choices, your space, and your
        reasons.
      </>
    ),
  },
  {
    content: (
      <>
        Whatever name this bond has, and whatever shape it takes in the
        future, I will always be grateful that our paths crossed.
        Sometimes, being able to feel something so beautiful for someone
        is special in itself.
      </>
    ),
  },
  {
    type: "belief",
    content: (
      <>
        And one thing I want you to remember, always:
        <br /><br />
        I believe in you. I believe in your capabilities, your decisions,
        your potential, and everything you are capable of achieving.
        Even on days when things don't go as planned, I hope you never
        doubt yourself.
      </>
    ),
  },
  {
    content: (
      <>
        I know you have so much more within you than you sometimes
        realise. I genuinely look forward to seeing you achieve
        everything you have worked for. Whenever you reach a milestone,
        I hope you remember that someone is genuinely happy and proud
        to see you growing.
      </>
    ),
  },
  {
    type: "highlight",
    content: (
      <>
        “Never underestimate yourself. I believe in you, today and always.” ❤️
      </>
    ),
  },
  {
    content: (
      <>
        If I could wish for one thing beyond your birthday, it would be
        this: I hope life gives you the same warmth, comfort, care, and
        happiness that your presence has unknowingly given me.
      </>
    ),
  },
  {
    content: (
      <>
       “I wish to always be that person for you — someone who cares, checks on you, worries about you, listens to your random talks, understands your silences, and is there whenever you need someone.” ❤️
      </>
    ),
  },
  {
    type: "birthday",
    content: (
      <>
        Happy Birthday, Hiral Sir! ❤️
        <br /><br />
        May life always be kind to you. May you keep smiling that
        special smile, achieving everything you dream of, and finding
        reasons to be happy every single day.
      </>
    ),
  },
  {
    type: "ending",
    content: (
      <>
        Some people become memories. Some become habits. And some
        quietly become a special part of your heart.
        <br /><br />
        You are that one person for me. ❤️
      </>
    ),
  },
];

function LetterScreen({ onContinue }) {
  const [isOpen, setIsOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const finished = showAll || visibleCount >= letterParagraphs.length;

  useEffect(() => {
    if (!isOpen || showAll || visibleCount >= letterParagraphs.length) {
      return;
    }

    const timer = setTimeout(() => {
      setVisibleCount((previous) => previous + 1);
    }, 950);

    return () => clearTimeout(timer);
  }, [isOpen, visibleCount, showAll]);

  const visibleParagraphs = showAll
    ? letterParagraphs
    : letterParagraphs.slice(0, visibleCount);

  return (
    <section className="letter-screen">
      <div className="letter-glow letter-glow-one" />
      <div className="letter-glow letter-glow-two" />

      <motion.div
        className="letter-floating-heart heart-one"
        animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <Heart />
      </motion.div>

      <motion.div
        className="letter-floating-heart heart-two"
        animate={{ y: [0, 10, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <Sparkles />
      </motion.div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            className="envelope-content"
            key="envelope"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="letter-eyebrow">
              A LITTLE PIECE OF MY HEART
            </div>

            <h1 className="envelope-heading">
              A letter I never
              <br />
              <span>knew how to say...</span>
            </h1>

            <p className="envelope-subtitle">
              Some feelings are easier to write than to say aloud.
            </p>

            <motion.div
              className="envelope"
              whileHover={{ y: -8, rotate: -1 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(true)}
            >
              <div className="envelope-back" />
              <div className="envelope-paper">
                <Heart size={28} fill="#527eae" color="#527eae" />
                <span>For someone special</span>
              </div>
              <div className="envelope-flap" />
              <div className="envelope-front" />
              <div className="envelope-seal">
                <Heart size={22} fill="white" color="white" />
              </div>
            </motion.div>

            <p className="envelope-hint">
              A few words I've been keeping in my heart...
            </p>

            <button
              className="open-letter-btn"
              onClick={() => setIsOpen(true)}
            >
              <Mail size={18} />
              Open Your Letter
            </button>
          </motion.div>
        ) : (
          <motion.div
            className="letter-wrapper"
            key="letter"
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="letter-top-heading">
              <span>A LETTER FROM MY HEART</span>
              <Heart size={17} fill="#527eae" color="#527eae" />
            </div>

            <div className="letter-paper">
              <div className="letter-paper-decoration">
                <span>With love,</span>
                <Feather size={22} />
              </div>

              <div className="letter-paper-rule" />

              <div className="letter-body">
                {visibleParagraphs.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    className={`letter-paragraph ${
                      paragraph.type
                        ? `letter-${paragraph.type}`
                        : ""
                    }`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                  >
                    {paragraph.content}
                  </motion.p>
                ))}

                {!finished && (
                  <motion.span
                    className="writing-cursor"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.9, repeat: Infinity }}
                  >
                    ✍
                  </motion.span>
                )}

                {finished && (
                  <motion.div
                    className="letter-signature"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                  >
                    <span>With lots of affection,</span>
                    <strong>Vishwani ❤️</strong>
                  </motion.div>
                )}
              </div>

              <div className="letter-paper-footer">
                <Heart size={16} fill="#b9d2ed" color="#b9d2ed" />
                <span>Written with a little extra love</span>
                <Heart size={16} fill="#b9d2ed" color="#b9d2ed" />
              </div>
            </div>

            {!finished && (
              <button
                className="letter-skip-btn"
                onClick={() => setShowAll(true)}
              >
                Read the complete letter
              </button>
            )}

            {finished && (
              <motion.button
                className="letter-continue-btn"
                onClick={onContinue}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                There's more waiting for you
                <ArrowRight size={18} />
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default LetterScreen;
