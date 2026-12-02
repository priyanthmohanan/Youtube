export const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
export const YOUTUBE_API_URL = import.meta.env.VITE_YOUTUBE_VIDEO_API_URL;
export const YOUTUBE_SEARCH_API = import.meta.env.VITE_YOUTUBE_SEARCH_API;
export const YOUTUBE_VIDEO_BY_ID_API_URL = import.meta.env.VITE_YOUTUBE_VIDEO_BY_ID_API_URL;
export const YOUTUBE_SEARCH_API_URL = import.meta.env.VITE_YOUTUBE_SEARCH_API_URL;

export const OFFSET_LIMIT = 20;

 export const commentsData = [
  {
    name: "Arjun Mehta",
    comment: "Great explanation of the debounce logic. This finally made sense to me!",
    reply: [
      {
        name: "Priya Nair",
        comment: "Agreed! I was confused about why we need clearTimeout in the cleanup.",
        reply: [
          {
            name: "Arjun Mehta",
            comment: "It cancels the previous timer, so only the last keystroke triggers the API call.",
            reply: [
              {
                name: "Rohit Sharma",
                comment: "And that's what saves you from firing 10 requests while typing 'javascript'.",
                reply: [
                  {
                    name: "Priya Nair",
                    comment: "Exactly. Caching on top of that makes it even cheaper.",
                    reply: [],
                  },
                ],
              },
            ],
          },
          {
            name: "Sneha Iyer",
            comment: "Does the 200ms delay feel too short to you? I use 300ms.",
            reply: [
              {
                name: "Arjun Mehta",
                comment: "200 to 300 is the usual range. Go lower and you lose the benefit.",
                reply: [],
              },
            ],
          },
        ],
      },
      {
        name: "Karthik Raman",
        comment: "Would love a follow-up video on handling race conditions with AbortController.",
        reply: [],
      },
    ],
  },
  {
    name: "Divya Menon",
    comment: "Can someone explain why my Redux state isn't updating? I reassign state in the reducer.",
    reply: [
      {
        name: "Vikram Singh",
        comment: "With Redux Toolkit you must either mutate the draft or return a new object.",
        reply: [
          {
            name: "Divya Menon",
            comment: "Oh, so `state = {...}` does nothing at all?",
            reply: [
              {
                name: "Vikram Singh",
                comment: "Right, it only reassigns the local variable. Use Object.assign(state, payload).",
                reply: [
                  {
                    name: "Divya Menon",
                    comment: "That fixed it. Thank you so much!",
                    reply: [
                      {
                        name: "Ananya Das",
                        comment: "This thread should be pinned, it's a very common mistake.",
                        reply: [],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Manoj Pillai",
    comment: "The UI looks clean. Which Tailwind classes did you use for the suggestion dropdown?",
    reply: [
      {
        name: "Lakshmi Krishnan",
        comment: "Looks like absolute positioning with a white background and rounded-xl.",
        reply: [
          {
            name: "Manoj Pillai",
            comment: "Thanks! I'll try that with overflow-y-auto for long lists.",
            reply: [],
          },
        ],
      },
    ],
  },
  {
    name: "Faisal Ahmed",
    comment: "Please make a full series on building a YouTube clone with the MERN stack.",
    reply: [
      {
        name: "Meera Joseph",
        comment: "Second this! Adding video upload and authentication would be awesome.",
        reply: [
          {
            name: "Faisal Ahmed",
            comment: "And live chat using WebSockets, that would be a great finale.",
            reply: [
              {
                name: "Sandeep Kumar",
                comment: "Infinite scroll on the video feed would be a nice addition too.",
                reply: [],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Neha Verma",
    comment: "First time watching your channel and already subscribed. Great content!",
    reply: [],
  },
];