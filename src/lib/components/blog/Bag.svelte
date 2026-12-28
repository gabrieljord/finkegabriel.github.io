<script>
	import PostLayout from '$lib/components/PostLayout.svelte';
	import PhotoGallery from '$lib/components/PhotoGallery.svelte';
	import { bagPhotos } from '$lib/posts/photos.js';

	const photos = bagPhotos.photos.slice(0, 6);
</script>

<PostLayout title="EDC bag">
	<b>Intro:</b>
	<p>
		I have used a variety of backpacks and other bags throughout the years. From backpacks my
		parents would buy me while I was in elementary education, to college where I developed a
		specific taste in what I carry day to day.
	</p>
	<b>Tactical sling bag</b>
	<p>
		I really like the idea of having a set EDC (Every Day Carry), a carefully curated list of items
		that can get you through your daily life. For allot of us our phone, wallet, keys, and maybe
		something like a pocketknife is more than sufficient. For others who must carry a laptop and
		other supplies
	</p>
	<PhotoGallery {photos} />
</PostLayout>
