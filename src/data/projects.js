// Add a new project by copying one block and changing the words.
// image: put a screenshot in public/projects/ and write its path.
// Use null for no image yet. Use null for links that don't exist yet.
export const projects = [
  {
    slug: "auth-vault",
    title: "Auth Vault",
    description: "A password vault with two-step email login.",
    image: "/projects/auth-vault.png",
    status: "Live",
    demo: "https://auth-vault-frontend-phi.vercel.app",
    code: "https://github.com/CodewithDivine-src/auth-vault-frontend",
  },
  {
    slug: "next-one",
    title: "Next project",
    description: "Something new is being built.",
    image: null,
    status: "Coming soon",
    demo: null,
    code: null,
  },
  {
    slug: "next-two",
    title: "Another idea",
    description: "On the list for 2027.",
    image: null,
    status: "Coming soon",
    demo: null,
    code: null,
  },
];