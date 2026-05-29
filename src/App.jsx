import { motion } from "framer-motion";

const story = [
  {
    icon: "📞",
    title: "June 2024 - Where Everything Started",
    text: `
Do you remember?

Our story didn't start with love.

It didn't start with a proposal.

It started with a simple coding doubt.

I called you because I needed help with coding.

At that time I never imagined that one phone call would become such an important memory in my life.

We talked about coding.
Projects.
Errors.
Assignments.

Little by little our conversations became longer.

And our journey started.
`,
  },

  {
    icon: "💻",
    title: "Learning Together",
    text: `
You helped me so much.

Not only in coding.

Whenever I got stuck you encouraged me.

Whenever I felt like giving up you motivated me.

Every small achievement felt special because you were there.

Honestly...

I learned more than coding from you.
`,
  },

  {
    icon: "❤️",
    title: "Slowly Becoming Special",
    text: `
One day I realized something.

Talking to you was no longer just a habit.

It became part of my day.

Good Morning messages.

Random calls.

Late night chats.

Waiting for your reply.

Without realizing it you became very special to me.
`,
  },

  {
    icon: "😅",
    title: "Our Fights",
    text: `
Of course...

Our story wasn't perfect.

We argued.

We got angry.

Sometimes we misunderstood each other.

Sometimes we stopped talking.

Sometimes both of us were stubborn.

But somehow...

After every fight we always came back.

Because deep inside we never wanted to lose each other.
`,
  },

  {
    icon: "🚍",
    title: "Our First Meeting In Guntur",
    text: `
One of my favourite memories.

Guntur Bus Stand.

I was waiting for you.

Feeling nervous.

Feeling excited.

Checking around again and again.

Then finally you came.

Everything happened quickly.

We didn't even see each other properly.

But that day became unforgettable.

A memory that still makes me smile.
`,
  },

  {
    icon: "🌍",
    title: "Distance, Time & Challenges",
    text: `
There were happy days.

There were difficult days.

There were emotional days.

There were misunderstandings.

There were moments when things felt hard.

But we stayed.

Not because everything was perfect.

Because we chose each other again and again.
`,
  },

  {
    icon: "✨",
    title: "Countless Memories",
    text: `
Random calls.

Late night conversations.

Laughing for no reason.

Getting angry for silly reasons.

Helping each other.

Supporting each other.

Making memories without even planning.

Every small moment became part of our story.
`,
  },

  {
    icon: "💕",
    title: "2024 ➜ 2026",
    text: `
Two Years.

Hundreds of Calls.

Thousands of Messages.

Countless Memories.

Lots of Fights.

Lots of Smiles.

Lots of Emotions.

And after everything...

We are still together.
`,
  },

  {
    icon: "❤️",
    title: "Thank You",
    text: `
Thank you for answering that first call.

Thank you for helping me learn.

Thank you for caring.

Thank you for staying.

If someone asks me where our story started...

I will smile and say...

"It all started with a coding doubt."

And honestly...

That was one of the best doubts of my life ❤️
`,
  },
];

function App() {
  return (
    <div style={styles.container}>
      {/* Floating Hearts */}

      {[...Array(35)].map((_, index) => (
        <motion.div
          key={index}
          style={{
            position: "fixed",
            left: `${Math.random() * 100}%`,
            fontSize: `${20 + Math.random() * 20}px`,
            zIndex: 1,
          }}
          initial={{
            y: "100vh",
            opacity: 0,
          }}
          animate={{
            y: "-20vh",
            opacity: [0, 1, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            repeat: Infinity,
            duration: 8 + Math.random() * 8,
            delay: Math.random() * 5,
          }}
        >
          ❤️
        </motion.div>
      ))}

      {/* Hero */}

      <motion.div
        style={styles.hero}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.h1
          animate={{
            scale: [1, 1.08, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          style={styles.heading}
        >
          💕 Our Beautiful Journey 💕
        </motion.h1>

        <h2>June 2024 ➜ May 2026</h2>

        <motion.div
          animate={{
            scale: [1, 1.3, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          style={{
            fontSize: "120px",
            marginTop: "20px",
          }}
        >
          ❤️
        </motion.div>
      </motion.div>

      {/* Timeline */}

      {story.map((item, index) => (
        <motion.div
          key={index}
          style={styles.card}
          initial={{
            opacity: 0,
            y: 80,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          <h2>
            {item.icon} {item.title}
          </h2>

          <p style={styles.text}>{item.text}</p>
        </motion.div>
      ))}

      {/* Final Section */}

      <motion.div
        style={styles.final}
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
      >
        <h1>❤️ Forever Grateful For You ❤️</h1>

        <h2>June 2024 ➜ May 2026</h2>

        <p>
          We Fought ❤️ <br />
          We Laughed ❤️ <br />
          We Learned ❤️ <br />
          We Cried ❤️ <br />
          We Understood ❤️ <br />
          We Stayed ❤️
        </p>

        <h2>
          And That's What Makes Our Story Beautiful ❤️
        </h2>

        <h1>Thank You For Staying ❤️</h1>
      </motion.div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "20px",
    color: "white",
    background:
      "linear-gradient(135deg,#ff4d6d,#ff758f,#c9184a,#590d22)",
    overflow: "hidden",
  },

  hero: {
    textAlign: "center",
    paddingTop: "60px",
    position: "relative",
    zIndex: 10,
  },

  heading: {
    fontSize: "4rem",
  },

  card: {
    maxWidth: "900px",
    margin: "40px auto",
    padding: "30px",
    borderRadius: "25px",
    backdropFilter: "blur(15px)",
    background: "rgba(255,255,255,0.15)",
    boxShadow: "0 0 20px rgba(255,255,255,0.2)",
    position: "relative",
    zIndex: 10,
  },

  text: {
    lineHeight: 2,
    whiteSpace: "pre-line",
    fontSize: "18px",
  },

  final: {
    textAlign: "center",
    padding: "80px 20px",
    marginTop: "50px",
    position: "relative",
    zIndex: 10,
  },
};

export default App;