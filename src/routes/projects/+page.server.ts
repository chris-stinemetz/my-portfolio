import { GH_API_TOKEN } from '$env/static/private';
import type { PageServerLoad } from './$types';

interface GitHubRepo {
	id: string; // Add this line
	name: string;
	description: string;
	url: string;
	stargazerCount: number;
	forkCount: number;
	primaryLanguage: {
		name: string;
		color: string;
	} | null;
	languages: {
		edges: Array<{
			node: {
				name: string;
				color: string;
			};
			size: number;
		}>;
	};
	updatedAt: string;
	isPrivate: boolean;
	isFork: boolean;
}

interface GitHubResponse {
	data: {
		user: {
			contributionsCollection: {
				contributionCalendar: {
					totalContributions: number;
					weeks: Array<{
						contributionDays: Array<{
							contributionCount: number;
							date: string;
						}>;
					}>;
				};
			};
			repositories: {
				totalCount: number;
				nodes: GitHubRepo[];
			};
			followers: {
				totalCount: number;
			};
		};
	};
}

export const load: PageServerLoad = async () => {
	const query = `
        query {
            user(login: "chris-stinemetz") {
                contributionsCollection {
                    contributionCalendar {
                        totalContributions
                        weeks {
                            contributionDays {
                                contributionCount
                                date
                            }
                        }
                    }
                }
                repositories(
                    first: 20
                    orderBy: {field: UPDATED_AT, direction: DESC}
                    privacy: PUBLIC
					isFork: false
                ) {
                    totalCount
                    nodes {
						id
                        name
                        description
                        url
                        stargazerCount
                        forkCount
                        primaryLanguage {
                            name
                            color
                        }
                        languages(first: 5, orderBy: {field: SIZE, direction: DESC}) {
                            edges {
                                node {
                                    name
                                    color
                                }
                                size
                            }
                        }
                        updatedAt
                        isPrivate
                        isFork
                    }
                }
                followers {
                    totalCount
                }
            }
        }
    `;

	try {
		const response = await fetch('https://api.github.com/graphql', {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${GH_API_TOKEN}`,
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({ query })
		});

		if (!response.ok) {
			throw new Error(`GitHub API error: ${response.statusText}`);
		}

		const result: GitHubResponse = await response.json();
		const userData = result.data.user;

		return {
			repos: userData.repositories.nodes,
			totalRepos: userData.repositories.totalCount,
			totalContributions: userData.contributionsCollection.contributionCalendar.totalContributions,
			contributionWeeks: userData.contributionsCollection.contributionCalendar.weeks,
			followers: userData.followers.totalCount
		};
	} catch (error) {
		console.error('Failed to fetch GitHub data:', error);
		return {
			repos: [],
			totalRepos: 0,
			totalContributions: 0,
			contributionWeeks: [],
			followers: 0,
			error: 'Failed to load GitHub data'
		};
	}
};
