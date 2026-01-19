export interface Post {
	slug: string;
	title: string;
	description: string;
	date: string;
	published: boolean;
	tags?: string[];
	author?: string;
	readingTime?: number;
}

export interface PostWithContent extends Post {
	content: any;
}

// Calculate reading time based on word count
function calculateReadingTime(content: string): number {
	const wordsPerMinute = 200;
	const words = content.trim().split(/\s+/).length;
	const minutes = Math.ceil(words / wordsPerMinute);
	return minutes;
}

// Get all posts from the posts directory
export async function getPosts(): Promise<Post[]> {
	const modules = import.meta.glob('../posts/*.md', { eager: false });
	const posts: Post[] = [];

	for (const path in modules) {
		const module: any = await modules[path]();
		const slug = path.split('/').pop()?.replace('.md', '') || '';
		
		// Calculate reading time from the raw content
		const readingTime = module.default?.render ? 
			calculateReadingTime(module.default.render().html) : 5;
		
		if (module.metadata.published !== false) {
			posts.push({
				slug,
				readingTime,
				...module.metadata
			});
		}
	}

	// Sort by date, newest first
	return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// Get a single post by slug
export async function getPost(slug: string): Promise<PostWithContent | null> {
	try {
		const post = await import(`../posts/${slug}.md`);
		const readingTime = post.default?.render ? 
			calculateReadingTime(post.default.render().html) : 5;
		
		return {
			slug,
			content: post.default,
			readingTime,
			...post.metadata
		};
	} catch (e) {
		return null;
	}
}