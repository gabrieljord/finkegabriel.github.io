<script>
	import PostLayout from '$lib/components/PostLayout.svelte';
	import PhotoGallery from '$lib/components/PhotoGallery.svelte';
	import { hackersPhotos } from '$lib/posts/photos.js';
</script>

<PostLayout title="Hackers in the woods">
	<b>Intro:</b>
	<PhotoGallery photos={hackersPhotos} />
</PostLayout>
