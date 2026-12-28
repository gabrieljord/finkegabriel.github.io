import Bag from '$lib/components/blog/Bag.svelte';
import Christmas2024 from '$lib/components/blog/Christmas2024.svelte';
import CircuitPine from '$lib/components/blog/CircuitPine.svelte';
import Cyberdeck from '$lib/components/blog/Cyberdeck.svelte';
import Disclaimer from '$lib/components/blog/Disclaimer.svelte';
import Drone from '$lib/components/blog/Drone.svelte';
import HackersInWoods from '$lib/components/blog/HackersInWoods.svelte';
import PrivacyPolicy from '$lib/components/blog/PrivacyPolicy.svelte';
import Radio from '$lib/components/blog/Radio.svelte';
import Telescope from '$lib/components/blog/Telescope.svelte';
import Usda from '$lib/components/blog/Usda.svelte';
import Yaris from '$lib/components/blog/Yaris.svelte';
import {
	bagPhotos,
	christmas2024Photos,
	circuitPinePhotos,
	cyberdeckPhotos,
	telescopePhotos,
	usdaPhotos,
	yarisPhotos
} from './photos.js';

/**
 * @typedef {{
 *   slug: string;
 *   url: string;
 *   title: string;
 *   date?: string;
 *   coverPhoto?: string;
 *   isDisabled: boolean;
 *   status: string;
 *   listed: boolean;
 *   component: import('svelte').Component;
 * }} BlogPost
 */

/** @type {BlogPost[]} */
export const allPosts = [
	{
		slug: 'circuitpine',
		url: '/bat/circuitpine',
		title: 'Circuit Pine',
		coverPhoto: circuitPinePhotos.coverPhoto,
		isDisabled: true,
		status: 'Halt',
		listed: true,
		component: CircuitPine
	},
	{
		slug: 'USDA',
		url: '/bat/USDA',
		title: 'USDA Internship',
		coverPhoto: usdaPhotos.coverPhoto,
		isDisabled: false,
		status: 'Done',
		listed: true,
		component: Usda
	},
	{
		slug: 'cyberdeckv1',
		url: '/bat/cyberdeckv1',
		title: 'Cyberdeck',
		coverPhoto: cyberdeckPhotos.coverPhoto,
		isDisabled: false,
		status: 'WIP',
		listed: true,
		component: Cyberdeck
	},
	{
		slug: 'yaris',
		url: '/bat/yaris',
		title: 'Yaris Shelf',
		coverPhoto: yarisPhotos.coverPhoto,
		isDisabled: false,
		status: 'Halt',
		listed: true,
		component: Yaris
	},
	{
		slug: 'bag',
		url: '/bat/bag',
		title: 'EDC Bag',
		coverPhoto: bagPhotos.coverPhoto,
		isDisabled: false,
		status: 'Draft',
		listed: false,
		component: Bag
	},
	{
		slug: 'christmas2024',
		url: '/bat/christmas2024',
		title: 'Christmas Gift Ideas 2024',
		coverPhoto: christmas2024Photos.coverPhoto,
		isDisabled: false,
		status: 'Done',
		listed: false,
		component: Christmas2024
	},
	{
		slug: 'telescope',
		url: '/bat/telescope',
		title: 'Telescope Project',
		coverPhoto: telescopePhotos.coverPhoto,
		isDisabled: false,
		status: 'Draft',
		listed: false,
		component: Telescope
	},
	{
		slug: 'radio',
		url: '/bat/radio',
		title: 'Offline Radio Mesh Network',
		coverPhoto: telescopePhotos.coverPhoto,
		isDisabled: false,
		status: 'Draft',
		listed: false,
		component: Radio
	},
	{
		slug: 'drone',
		url: '/bat/drone',
		title: 'Drone',
		isDisabled: false,
		status: 'Draft',
		listed: false,
		component: Drone
	},
	{
		slug: 'hackers',
		url: '/bat/hackers',
		title: 'Hackers in the Woods',
		isDisabled: false,
		status: 'Draft',
		listed: false,
		component: HackersInWoods
	},
	{
		slug: 'disclaimer',
		url: '/bat/disclaimer',
		title: 'My promise to you the reader',
		isDisabled: false,
		status: 'Draft',
		listed: false,
		component: Disclaimer
	},
	{
		slug: 'privacy-policy',
		url: '/privacy-policy',
		title: 'Privacy Policy',
		isDisabled: false,
		status: 'Done',
		listed: false,
		component: PrivacyPolicy
	}
];

export const publishedPosts = allPosts.filter((post) => post.listed);

/** @param {string} slug */
export function getPostBySlug(slug) {
	return allPosts.find((post) => post.slug === slug);
}
