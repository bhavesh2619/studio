export type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  imageId: string;
};

export type Skill = {
  name: string;
  icon: React.ElementType;
};

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  imageId: string;
  content: string;
};
