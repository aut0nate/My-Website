export const siteContent = {
  name: "Nathan Darker",
  avatar: {
    src: "/images/ndweb.png",
    alt: "Portrait avatar for Nathan Darker"
  },
  homeIntro:
    "Hi, I’m Nathan, a UK-based DevOps Engineer working with Microsoft Azure. I’m naturally curious about technology and enjoy exploring how things work, solving practical problems and experimenting with AI.",
  links: [
    {
      label: "Blog",
      href: "https://blog.nathandarker.it",
      ariaLabel: "Visit Nathan Darker's blog",
      icon: "rss"
    },
    {
      label: "GitHub",
      href: "https://github.com/aut0nate",
      ariaLabel: "Visit Nathan Darker's GitHub profile",
      icon: "github"
    },
    {
      label: "X",
      href: "https://x.com/aut0nate",
      ariaLabel: "Visit Nathan Darker's X profile",
      icon: "x"
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/nathandarker/",
      ariaLabel: "Visit Nathan Darker's LinkedIn profile",
      icon: "linkedin"
    }
  ],
  about: {
    paragraphs: [
      "I’m Nathan, a UK-based DevOps Engineer with a natural curiosity about technology and how things work. I enjoy learning through hands-on experience, exploring new ideas and finding practical solutions to problems.",
      "Since moving into IT in 2016, initially through web hosting support and systems administration, I have been exposed to a wide range of technologies that have shaped my career and interests. My experience spans Windows, Linux, macOS, cloud infrastructure and containerisation, with a particular fondness for working at the command line.",
      "In my current role as a DevOps Engineer, I work primarily with Microsoft Azure, deploying and managing cloud infrastructure and application environments, with experience in Docker, Kubernetes, observability and cloud cost reporting.",
      "Artificial intelligence has become a particular interest of mine. In my spare time, I enjoy experimenting with different AI tools, including Codex and Claude Code, exploring how large language models work and how AI can be used as a thought partner for learning, problem-solving and building practical solutions. I value responsible experimentation, using controlled environments, limiting access and verifying outputs.",
      "Outside of technology, I enjoy football, photography, history and travel."
    ],
    interests: []
  },
  projects: {
    intro:
      "A showcase of apps and tools I have built using agentic coding tools, self hosted on my VPS via Docker.",
    items: [
      {
        name: "Prompt Vault",
        description:
          "A practical prompt library for saving, organising, and reusing AI prompts.",
        siteUrl: "https://prompts.autonate.dev/",
        githubUrl: "https://github.com/aut0nate/Prompt-Vault"
      },
      {
        name: "AI Art Hub",
        description:
          "A gallery and workspace for AI-generated images and visual experiments.",
        siteUrl: "https://images.autonate.dev/",
        githubUrl: "https://github.com/aut0nate/AI-Art-Hub"
      },
      {
        name: "The Collection",
        description:
          "A curated collection of useful links, resources, and references.",
        siteUrl: "https://collection.autonate.dev/",
        githubUrl: "https://github.com/aut0nate/The-Collection"
      }
    ]
  },
  footer: "© nathandarker.it. All rights reserved."
} as const;
