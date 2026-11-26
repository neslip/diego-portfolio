export const profile = {
  name: "Diego Martín Benítez",
  email: "neslip@gmail.com",
  linkedin: "https://www.linkedin.com/in/diegopy/",
  github: "https://github.com/neslip",
} as const;

export const repoUrl = (name: string) => `${profile.github}/${name}`;
