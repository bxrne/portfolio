import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
	NAME: "bxrne",
	EMAIL: "adamrbyrne@gmail.com",
	NUM_POSTS_ON_HOMEPAGE: 3,
	NUM_WORKS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
	TITLE: "home",
	DESCRIPTION:
		"I'm Adam. First cohort alum of ISE. I work at BJF Research & Development as a Sr Software Engineer, working on self-healing architectures, AI driven tooling and platforms.",
};

export const BLOG: Metadata = {
	TITLE: "writing",
	DESCRIPTION: "Notes on software and its design. Human written.",
};

export const WORK: Metadata = {
	TITLE: "work",
	DESCRIPTION: "Where I have worked and what I have done.",
};

export const READING: Metadata = {
	TITLE: "reading",
	DESCRIPTION: "Books and papers I've read and recommend.",
};

export const TALKS: Metadata = {
	TITLE: "talks",
	DESCRIPTION: "Talks and presentations I've given.",
};

export const ABOUT: Metadata = {
	TITLE: "about",
	DESCRIPTION:
		"Adam Byrne is a Sr Software Engineer at BJF Research & Development, working on self-healing architectures, AI driven tooling and platforms.",
};

export const SOCIALS: Socials = [
	{
		NAME: "GitHub",
		HREF: "https://github.com/bxrne",
	},
	{
		NAME: "LinkedIn",
		HREF: "https://www.linkedin.com/in/bxrne",
	},
	{
		NAME: "Twitter",
		HREF: "https://twitter.com/abxrne",
	},
	{
		NAME: "tau",
		HREF: "https://tau.bxrne.com",
	},
];
