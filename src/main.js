import './assets/css/styles.css';

import { createApp } from 'vue'
import App from './App.vue';

import './assets/js/common.js';
//Vue Router
import { createRouter, createWebHistory } from 'vue-router';
//OpenVue
import OpenVue from 'openvue/config'
//Site Pages
import Home from '@/views/Home.vue';
import DiscordTimestamps from '@/views/DiscordTimestamps.vue';
import NotFound from '@/views/NotFound.vue';
import Directory from "@/views/Directory.vue";
import Attributions from "@/views/Attributions.vue";
import Portfolio from "@/views/Portfolio.vue";
import Mods from "@/views/Mods.vue";
import ExcitingChess from "@/views/ExcitingChess.vue";

const routes = [
	{ path: '/', component: Home, meta: { title: 'Home - wich.fun' }  },
	{ path: '/attributions', component: Attributions, meta: { title: 'Attributions - wich.fun' } },
	{ path: '/excitingchess', component: ExcitingChess, meta: { title: 'Exciting Chess - wich.fun' } },
	{ path: '/mods', component: Mods, meta: { title: 'Mods - wich.fun' } },
	{ path: '/portfolio', component: Portfolio, meta: { title: 'Portfolio' } },
	{ path: '/portfolio/:pathMatch(.*)*', redirect: { path: '/portfolio' } },
	{ path: '/directory', component: Directory, meta: { title: 'Directory - wich.fun' } },
	{ path: '/discord-timestamps', component: DiscordTimestamps, meta: { title: 'Discord Timestamps - wich.fun' } },
	//404 Page
	{ path: '/:pathMatch(.*)*', component: NotFound, meta: { title: 'Not Found - wich.fun' } }
];
const router = createRouter({
	history: createWebHistory(),
	routes
});
const redirects = {
	'/bluesky': 'https://bsky.app/profile/OfficePigeon.bsky.social',
	'/commission': 'https://vgen.co/OfficePigeon',
	'/discord': 'https://discord.com/invite/jB9exg6anW',
	'/github': 'https://github.com/OfficePigeon',
	'/ko-fi': 'https://ko-fi.com/OfficePigeon',
	'/modrinth': 'https://modrinth.com/user/OfficePigeon',
	'/tumblr': 'https://OfficePigeon.tumblr.com/',
	'/twitch': 'https://twitch.tv/dovewich',
	'/twitter': 'https://twitter.com/OfficePigeon',
	'/vgen': 'https://vgen.co/OfficePigeon',
	'/x': 'https://x.com/OfficePigeon',
	'/youtube': 'https://youtube.com/@OfficePigeon',
}
router.beforeEach((to, from) => {
	const redirect = redirects[to.path];
	if (redirect) window.location.href = redirect;
	//Apply titles in the router's meta object
	const nearestWithTitle = to.matched.slice().reverse().find(r => r.meta && r.meta.title);
	if(nearestWithTitle) document.title = nearestWithTitle.meta.title;
})

const app = createApp(App);
//Vue Router
app.use(router);
//OpenVue
app.use(OpenVue);
//Mount
app.mount('#app');
