const CHAT_NAMES = [
  "Aarav Patel",
  "Mia Chen",
  "Noah Williams",
  "Aisha Khan",
  "Leo Martin",
  "Sofia Garcia",
  "Ravi Shah",
  "Emma Johnson",
  "Oliver Brown",
  "Priya Singh",
  "Ethan Davis",
  "Zara Ahmed",
];

const CHAT_MESSAGES = [
  "Loving this video!",
  "This is so helpful, thank you.",
  "Hello everyone 👋",
  "Can you make a part two?",
  "That explanation was really clear.",
  "Watching from Canada!",
  "Great work on this video.",
  "I learned something new today.",
  "The editing is excellent!",
  "Could you explain that last part again?",
  "Been waiting for this one!",
  "This channel never disappoints.",
];

const getRandomItem = (items) => items[Math.floor(Math.random() * items.length)];

export const generateRandomChatMessage = () => ({
  name: getRandomItem(CHAT_NAMES),
  message: getRandomItem(CHAT_MESSAGES),
});