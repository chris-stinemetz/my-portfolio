import type { PageLoad } from './$types';
import { getPost, getPosts } from '$lib/utils/posts';
import { error } from '@sveltejs/kit';

export const load: PageLoad = async ({ params }) => {
	const post = await getPost(params.slug);
	
	if (!post) {
		throw error(404, 'Post not found');
	}
	
	return {
		post
	};
};

// Tell SvelteKit which blog post routes to prerender
export async function entries() {
	const posts = await getPosts();
	return posts.map(post => ({ slug: post.slug }));
}