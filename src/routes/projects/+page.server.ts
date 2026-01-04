import { GH_API_TOKEN } from '$env/static/private';
import type { PageServerLoad } from './$types';

interface GitHubRepo {
	id: string;
	name: string;
	description: string | null;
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
	data?: {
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
	errors?: Array<{ message: string }>;
}

export const load: PageServerLoad = async () => {
	const now = new Date();
	const year = now.getUTCFullYear();
	const from = new Date(Date.UTC(year, 0, 1, 0, 0, 0, 0));
	const to = now;

	const query = `
        query ($from: DateTime!, $to: DateTime!) {
            user(login: "chris-stinemetz") {
                contributionsCollection(from: $from, to: $to) {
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
                    orderBy: { field: UPDATED_AT, direction: DESC }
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
                        languages(first: 5, orderBy: { field: SIZE, direction: DESC }) {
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
			body: JSON.stringify({
				query,
				variables: {
					from: from.toISOString(),
					to: to.toISOString()
				}
			})
		});

		if (!response.ok) {
			throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
		}

		const result: GitHubResponse = await response.json();

		if (result.errors?.length) {
			throw new Error(result.errors.map((e) => e.message).join('; '));
		}

		const user = result.data?.user;
		if (!user) {
			throw new Error('GitHub API returned no user data');
		}

		return {
			repos: user.repositories.nodes,
			totalRepos: user.repositories.totalCount,
			totalContributions: user.contributionsCollection.contributionCalendar.totalContributions,
			contributionWeeks: user.contributionsCollection.contributionCalendar.weeks,
			followers: user.followers.totalCount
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
