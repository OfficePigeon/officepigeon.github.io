<script>

// Import CSS
import '@/assets/css/backgrounds.css';
import '@/assets/css/fonts.css';
import '@/assets/css/minecraft.css';
import '@/assets/css/pokemon.css';

// Import Swiper Vue.js (Gallery)
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination } from 'swiper/modules';
//OpenVue (tabs)
import {Tabs, TabList, Tab, TabPanels, TabPanel} from "openvue";
//Import SVG Icons
import DownloadIcon from "@/components/icons/DownloadIcon.vue";
import CopyIcon from "@/components/icons/CopyIcon.vue";
import EmailIcon from "@/components/icons/EmailIcon.vue";
import PresentationIcon from "@/components/icons/PresentationIcon.vue";
import FileIcon from "@/components/icons/FileIcon.vue";
import PhoneIcon from "@/components/icons/PhoneIcon.vue";
import ComputerIcon from "@/components/icons/ComputerIcon.vue";
import GitHubLogoIcon from "@/components/icons/logos/GitHubLogoIcon.vue";
import YouTubeLogoIcon from "@/components/icons/logos/YouTubeLogoIcon.vue";
import VideoIcon from "@/components/icons/VideoIcon.vue";
import ModrinthLogoIcon from "@/components/icons/logos/ModrinthLogoIcon.vue";
import ItchIOLogoIcon from "@/components/icons/logos/ItchIOLogoIcon.vue";

export default {
	components: {
		//Swiper (Gallery)
		Swiper, SwiperSlide,
		//OpenVue (Tabs)
		Tabs, Tab, TabList, TabPanels, TabPanel,
		//SVG Icons
		DownloadIcon, CopyIcon, EmailIcon, PresentationIcon, FileIcon, PhoneIcon, ComputerIcon, GitHubLogoIcon,
		YouTubeLogoIcon, VideoIcon, ModrinthLogoIcon, ItchIOLogoIcon
	},
	setup() {
		const removeById = (id) => {
			let e = document.getElementById(id);
			if (e) {
				e.remove();
				return true;
			}
			return false;
		}
		const refactorHeaderFooter = () => {
			//removeById("site-header");
			removeById("site-header-home");
			removeById("site-header-directory");
			removeById("site-header-commission");
			removeById("site-header-mods");
			removeById("site-header-nav");

			removeById("site-footer-icons");
			let e = document.getElementById("site-footer-copyright");
			if (e) e.innerHTML = "Copyright &copy2016-" +  new Date().getFullYear().toString() + " Aidan Buffum"
		}
		refactorHeaderFooter();
		setInterval(refactorHeaderFooter, 1000);
		return {
			pagination: { clickable: true },
			modules: [Navigation, Pagination],
		};
	},
};
</script>
<style scoped>
main {
	padding: 0;
}
</style>
<template>
	<div style="min-width:700px">
		<h1>Portfolio - Aidan Buffum</h1>
		<div style="display: flex;align-items:center;justify-content:center;flex-wrap:wrap;height:36px;line-height:36px;vertical-align:center">
			<a href="mailto:aabuffum@gmail.com" target="_blank" title="Email" class="tooltip">
				<EmailIcon class="social-icon hover-filtered" style="padding:0 10px 0 0"/>
				<span class="tooltipText" style="bottom:32px;margin-left:-10px">Email Me</span>
			</a>
			<a href="mailto:aabuffum@gmail.com" target="_blank" title="Email">aabuffum@gmail.com</a>
			<a href="/pdf/portfolio/Resume.pdf" target="_blank" title="Resume" class="tooltip">
				<FileIcon class="social-icon hover-filtered" style="padding-left: 10px"/>
				<span class="tooltipText" style="bottom:34px;margin-left:10px">PDF</span>
			</a>
			<a href="/pdf/portfolio/Resume.pdf" target="_blank" title="Resume">Resume</a>
			<a href="tel:+14018718494" target="_blank" title="Phone" class="tooltip">
				<PhoneIcon class="social-icon hover-filtered" style="padding-left: 10px"/>
				<span class="tooltipText" style="bottom:34px;margin-left:10px">Call Me</span>
			</a>
			<a href="tel:+14018718494" target="_blank" title="Phone">+1(401)871-8494 </a>
		</div>
		<Tabs value="serious-games-tab">
			<TabList>
				<Tab value="serious-games-tab">Serious Games</Tab>
				<Tab value="entertainment-games-tab">Entertainment Games</Tab>
				<Tab value="technical-work-tab">Technical Work</Tab>
				<Tab value="game-mods-tab">Game Mods</Tab>
				<Tab value="artwork-tab">Artwork</Tab>
			</TabList>
			<TabPanels>
				<TabPanel value="serious-games-tab">
					<div class="showcase-group">
						<div class="tall-showcase">
							<h2>Now We're Talking!</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Educational</div>
								<div class="showcase-tag">C#</div>
								<div class="showcase-tag">WebGL</div>
								<div class="showcase-tag">Mobile</div>
							</div>
							<div class="showcase-gallery" style="height:180px;min-height:180px;max-height:180px">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="A player has several dialogue options to speak with an upset character. Icons indicate that
												the character's trust in the player is low. Icons to the sides of the dialogue options indicate
												that they may each be examples of positive or negative behaviors"
												class="slide" src="@/assets/img/portfolio/NWT/NowWereTalking_0.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A player receives feedback after making a dialogue choice. Icons indicate that their choice
												was an example of positive behavior and a virtual therapist character explains why"
												class="slide" src="@/assets/img/portfolio/NWT/NowWereTalking_1.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="An opening screen for a level, describing the setting of the episode and the emotional
												intelligence learning goals for the episode: commitment and betrayal"
												class="slide" src="@/assets/img/portfolio/NWT/NowWereTalking_2.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A level selection screen showing player's scores in each episode. Episodes the player has
												not unlocked are grayed out"
												class="slide" src="@/assets/img/portfolio/NWT/NowWereTalking_3.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A character customization screen for the player's virtual partner character. There are
												options for names, pronouns, facial features, and the character's outfit"
												class="slide" src="@/assets/img/portfolio/NWT/NowWereTalking_4.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								An emotional intelligence game simulating interactions with a virtual stand-in for the player's partner. Each
								episode features branching dialogues and new learning objectives building upon those from previous episodes.
							</p>
							<p class="showcase-description showcase-little-text">
								Presented at the <a href="https://seriousplayconf.com/" target="_blank">Serious Play Conference</a>
								<span title="Serious Play Conference Presentation (2021)">
									<a href="/pdf/portfolio/SeriousPlayConf2021.pdf" target="_blank">
										<PresentationIcon class="filtered showcase-little-text-icon"/>
									</a>
								</span>
								and the <a href="https://www.thenarrativesociety.org/" target="_blank">International Conference on Narrative</a>
								and <a href="https://www.mitre.org/news-insights/impact-story/mitres-latest-serious-game-works-level-personal-relationships" target="_blank">featured</a>
								<span title="Article - MITRE’s Latest Serious Game Works to Level Up Personal Relationships (2022)">
									<a href="/pdf/portfolio/MITRE-Article-2022-01-12.pdf" target="_blank">
										<FileIcon class="filtered showcase-little-text-icon"/>
									</a>
								</span>
								by <a href="https://www.mitre.org/" target="_blank">The MITRE Corporation</a>
							</p>
						</div> <!-- Now We're Talking! --> <!-- Co-Authors: Beth Elson, Peter Leveille, Tony Donadio, Amanda Andrei, Jeff Stanley -->
						<div class="tall-showcase">
							<h2 style="font-size:18px">Keeping Up With The Smiths</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Experiment</div>
								<div class="showcase-tag">C#</div>
								<div class="showcase-tag">WebGL</div>
								<div class="showcase-tag">Desktop</div>
							</div>
							<div class="showcase-gallery" style="height:200px;min-height:200px;max-height:200px">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="The results of an in-game event. The player's neighbors are shocked that Alice was fined
												during an outdoor watering ban. The player's lawn is greener and Jose tells the player he knows
												their lawn is greener from using Alice's water on their lawn"
												class="slide" src="@/assets/img/portfolio/KeepingUpWithTheSmiths.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								An experimental game analyzing tax reporting accuracy with a file-free system. In the life-simulation game,
								the player makes financial choices over several in-game years in order to have the best home on their street.
								Each year, players handle their taxes regularly or file-free.
							</p>
						</div> <!-- Keeping Up With The Smiths --> <!-- Co-Authors: Peter Leveille, Stephen Cunha -->
						<div class="tall-showcase">
							<h2>Loki's Marauders</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Educational</div>
								<div class="showcase-tag">C#</div>
								<div class="showcase-tag">WebGL</div>
							</div>
							<div class="showcase-gallery" style="height:170px;min-height:170px;max-height:170px">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="Four monsters argue about their plans. A troll accuses the others of threatening their
												 survival while the player has options to accept his argument, accuse him of manipulation, or
												 ignore him"
												class="slide" src="@/assets/img/portfolio/NWT/LokisMarauders_1.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="An introduction screen explaining the player's goals and primary resource during the game"
												class="slide" src="@/assets/img/portfolio/NWT/LokisMarauders_4.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A tutorial screen explaining the game's event system and decision-making rules"
												class="slide" src="@/assets/img/portfolio/NWT/LokisMarauders_8.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="An event screen where the player has the option to attack or parlay with a mystery ship.
												Attacking is in the player's best interest"
												class="slide" src="@/assets/img/portfolio/NWT/LokisMarauders_9.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								An educational game where players take on the role of one of four monster viking captains. Players learn to
								identify different fallacies and tactics for manipulation as they attempt to sway the other captains while
								staying wary of their fellow monsters' attempts to trick them.
							</p>
							<p class="showcase-description showcase-little-text">
								Presented at the <a href="https://seriousplayconf.com/" target="_blank">Serious Play Conference</a>
								<span title="Serious Play Conference Presentation (2023)">
							<a href="/pdf/portfolio/SeriousPlayConf2023.pdf" target="_blank">
								<PresentationIcon class="filtered showcase-little-text-icon"/>
							</a>
						</span>
								<span title="Serious Play Conference Presentation (2023) - Recording (YouTube)">
							<a href="https://www.youtube.com/watch?v=GwzRHcKO9iE" target="_blank">
								<YouTubeLogoIcon class="hover-filtered showcase-little-text-icon"/>
							</a>
						</span>
								<span title="Serious Play Conference Presentation (2023) - Recording (Archive)">
							<a href="/video/portfolio/SeriousPlayConf2023.mkv" target="_blank">
								<VideoIcon class="filtered showcase-little-text-icon"/>
							</a>
						</span>
							</p>
						</div> <!-- Loki's Marauders --> <!-- Co-Authors: Josh LeFevre, Peter Leveille -->
						<div class="tall-showcase">
							<h2>Course of Action Simulation Engine</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Strategy</div>
								<div class="showcase-tag">Simulation</div>
								<div class="showcase-tag">Wargame</div>
								<div class="showcase-tag">TypeScript</div>
							</div>
							<div class="showcase-gallery" style="height:170px;min-height:170px;max-height:170px">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="A facilitator walks participants through a game built in the C.A.S.E engine"
												class="slide" src="@/assets/img/portfolio/case/Facilitator.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A gameplay screenshot from a game built in the C.A.S.E engine"
												class="slide" src="@/assets/img/portfolio/case/DigitalSilkRoadGame.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								A strategy and war game engine designed for distributed and asynchronous global play. Facilitators
								customize roles, resources, objectives, game speed, and design, supported by a robust REST API and
								automatic capture of game data and player strategies for analysis.
							</p>
							<p class="showcase-description showcase-little-text">
								<a href="https://www.mitre.org/our-impact/intellectual-property/course-action-simulation-engine-case" target="_blank">Featured</a>
								<span title="Article - Course of Action Simuation Engine (C.A.S.E) (2023)">
									<a href="/pdf/portfolio/MITRE-Article-2023-08-04.pdf" target="_blank">
										<FileIcon class="filtered showcase-little-text-icon"/>
									</a>
								</span>
								by <a href="https://www.mitre.org/" target="_blank">The MITRE Corporation</a>
							</p>
						</div> <!-- Course of Action Simulation Engine --> <!-- Co-Authors: Peter Leveille, Isabel Tuson, Josh Elliott -->
						<div class="tall-showcase">
							<h2>TimeQuake Escape!</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Experiment</div>
								<div class="showcase-tag">C#</div>
								<div class="showcase-tag">WebGL</div>
							</div>
							<div class="showcase-gallery" style="height:170px;min-height:170px;max-height:170px">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="A survey screen from the game, asking the player a question from the United States census.
												A Time Oracle character provides helpful information about how to answer the question."
												class="slide" src="@/assets/img/portfolio/nwt/TimeQuake_1.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A screenshot of the TimeQuake Escape! introduction screen"
												class="slide" src="@/assets/img/portfolio/NWT/TimeQuake_2.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								A guided census survey experiment aimed to identify whether a gamified experience with ongoing feedback can
								increase response rates and reporting accuracy from underrepresented populations.
							</p>
							<p class="showcase-description showcase-little-text">
								* This game includes art assets created with Generative Artificial Intelligence systems. I do not and have
								never endorsed the use of AI as a total replacement for human artists and creatives.
							</p>
							<p class="showcase-description showcase-little-text">
								Presented at the <a href="https://seriousplayconf.com/" target="_blank">Serious Play Conference</a>
								<span title="Serious Play Conference Presentation (2024) - Presentation">
							<a href="/pdf/portfolio/SeriousPlayConf2024.pdf" target="_blank">
								<PresentationIcon class="filtered showcase-little-text-icon"/>
							</a>
						</span>
								<span title="Serious Play Conference Presentation (2024) - Recording (YouTube)">
							<a href="https://www.youtube.com/watch?v=25o488NXUWk" target="_blank">
								<YouTubeLogoIcon class="hover-filtered showcase-little-text-icon"/>
							</a>
						</span>
								<span title="Serious Play Conference Presentation (2024) - Recording (Archive)">
							<a href="/video/portfolio/SeriousPlayConf2024.mp4" target="_blank">
								<VideoIcon class="filtered showcase-little-text-icon"/>
							</a>
						</span>
								and part of research submitted for publication in the
								<a href="https://ijpor.oxfordjournals.org/" target="_blank">International Journal of Public Opinion Research</a>
							</p>
						</div> <!-- TimeQuake Escape! --> <!-- Co-Authors: Peter Leveille, Zue Lopez Diaz, Alison Dingwall, Adam Edwards, Laila Handoo -->
						<div class="tall-showcase">
							<h2>Scenarios for Workplace Violence Recognition</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Experiment</div>
								<div class="showcase-tag">C#</div>
								<div class="showcase-tag">WebGL</div>
								<div class="showcase-tag">Desktop</div>
							</div>
							<div class="showcase-gallery" style="height:180px;min-height:180px;max-height:180px">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img alt="A screenshot of the workplace violence scenarios game" class="slide" src="@/assets/img/portfolio/NWT/WorkplaceViolence.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A screenshot of the workplace violence scenarios game" class="slide" src="@/assets/img/portfolio/NWT/WorkplaceViolence_2.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A screenshot of the workplace violence scenarios game" class="slide" src="@/assets/img/portfolio/NWT/WorkplaceViolence_3.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A screenshot of the workplace violence scenarios game" class="slide" src="@/assets/img/portfolio/NWT/WorkplaceViolence_4.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								A set of interactive simulations for behavioral experimentation. Players are tasked with identifying warning signs
								of potential workplace violence incidents in an experimental environment that aims to measure the user's
								responses and reactivity to different scenarios and behaviors.
							</p>
						</div> <!-- Workplace Violence Scenarios --> <!-- Co-Authors: Peter Leveille -->
						<div class="tall-showcase">
							<h2>Hiring Interview Simulation Exercise</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Educational</div>
								<div class="showcase-tag">C#</div>
								<div class="showcase-tag">WebGL</div>
							</div>
							<div class="showcase-gallery" style="height:200px;min-height:200px;max-height:200px">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="A gameplay screenshot providing feedback to a player who has asked an inappropriate
												question during the planning for a hiring interview"
												class="slide" src="@/assets/img/portfolio/NWT/InterviewSimulationExercise.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								An interview training game where the player interviews several candidates for a position and discusses the
								candidates in a guided dialogue with their colleagues. The player must identify inappropriate questions and
								educate their colleagues on proper interviewing procedures.
							</p>
						</div> <!-- Interview Simulation Exercise --> <!-- Co-Authors: Peter Leveille -->
						<div class="tall-showcase">
							<h2>Agile Tactics</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Educational</div>
								<div class="showcase-tag">C#</div>
								<div class="showcase-tag">WebGL</div>
							</div>
							<div class="showcase-gallery" style="height:190px;min-height:190px;max-height:190px">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="The result screen after a player has given the game characters helpful and accurate advice.
												A coach character elaborates on why the player's choice was correct"
												class="slide" src="@/assets/img/portfolio/NWT/AgileTactics.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								A multi-episode interactive training game allowing users to test their knowledge of DevOps and Agile
								methodologies. Users are given multiple choices in an ongoing dialogue with their boss and colleagues in
								which they must choose the correct responses in order to win their team's trust and deliver the project on
								time.
							</p>
						</div> <!-- Agile Tactics --> <!-- Co-Authors: Peter Leveille -->
						<div class="tall-showcase">
							<h2>Dollar Domination</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Asymmetric</div>
								<div class="showcase-tag">Board Game</div>
								<div class="showcase-tag">3-6 Players</div>
							</div>
							<div class="showcase-gallery" style="height:240px;min-height:240px;max-height:240px">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="A board game cover for Dollar Domination: A Game of Unregulated Capitalism"
												class="slide" src="@/assets/img/portfolio/dollardomination/cover.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A photo of a game board, cards, and pieces for the Dollar Domination game"
												class="slide" src="@/assets/img/portfolio/dollardomination/dollarDomination.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A showcase of the industries players control in the Dollar Domination game"
												class="slide" src="@/assets/img/portfolio/dollardomination/industries.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="One of the game's developers presents the game to attendees at the Games for Change
												Festival"
												class="slide" src="@/assets/img/portfolio/dollardomination/gamesforchange.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								A Monopoly-style board game about unregulated capitalism where players try to gain control of the economy
								while facing increasing economic inequality.
							</p>
							<p class="showcase-description showcase-little-text">
								Presented at the <a href="https://festival.gamesforchange.org/" target="_blank">Games for Change Festival</a>
								and <a href="https://www.wpi.edu/news/imgd-creates-games-change" target="_blank">featured</a>
								<span title="Article - IMGD Creates Games for Change (2017)">
							<a href="/pdf/portfolio/WPI-Article-2017-08-23.pdf" target="_blank">
								<FileIcon class="filtered showcase-little-text-icon"/>
							</a>
						</span>
								by <a href="https://www.wpi.edu/" target="_blank">Worcester Polytechnic Institute</a>
							</p>
						</div> <!-- Dollar Domination --> <!-- Co-Authors: Kate Olguin, Shiyi Liu -->
						<div class="tall-showcase">
							<h2>Robo Race</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Educational</div>
								<div class="showcase-tag">Board Game</div>
								<div class="showcase-tag">2-4 Players</div>
							</div>
							<div class="showcase-gallery" style="height:270px;min-height:270px;max-height:270px">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="A board game cover for Robo Race"
												class="slide" src="@/assets/img/portfolio/roborace/shorterCover.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A photo of a game board, cards, and pieces for the Robo Race game"
												class="slide" src="@/assets/img/portfolio/roborace/componentsSpread.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A photo of the Robo Race game board during play"
												class="slide" src="@/assets/img/portfolio/roborace/robotrace1.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="An adult plays Robo Race with a young child"
												class="slide" src="@/assets/img/portfolio/roborace/playSession.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="Four adults play Robo Race with the most complicated rules for the game"
												class="slide" src="@/assets/img/portfolio/roborace/robotrace2.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								A game teaching logical and critical thinking skills for ages 5-14+ with varied rules by age group. Players
								use cards to move robots to their secret goals and set others back.
							</p>
						</div> <!-- Robo Race --> <!-- Solo Project --> <!-- In collaboration with Hasbro -->
					</div>
				</TabPanel>
				<TabPanel value="entertainment-games-tab">
					<div class="showcase-group">
						<div class="medium-showcase">
							<h2>Umbra</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Puzzle</div>
								<div class="showcase-tag">JavaScript</div>
								<a href="/static_games/umbra/cover.html" target="_blank" title="Play in Browser">
									<ComputerIcon class="filtered showcase-text-icon"/>
								</a>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="The cover screen for Umbra by Aidan Buffum and William Hartman with a dark ball on the
												ground"
												class="slide" src="/static_games/umbra/cover.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A ball is separated from its goal by a short wall"
												class="slide" src="@/assets/img/portfolio/umbra/screenshot_1.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="Five balls are separated from their goals by boxes"
												class="slide" src="@/assets/img/portfolio/umbra/screenshot_2.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A ball is in the corner of a maze with its objective in the other corner"
												class="slide" src="@/assets/img/portfolio/umbra/screenshot_3.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A ball has moved halfway through a maze with a wall of darkness chasing it "
												class="slide" src="@/assets/img/portfolio/umbra/screenshot_4.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								An abstract puzzle game where the player carefully navigates a ball to the goal while avoiding an encroaching darkness.
							</p>
						</div> <!-- Umbra --> <!-- Co-Authors: William Hartman -->
						<div class="medium-showcase">
							<h2>Contrast Bounce</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Physics</div>
								<div class="showcase-tag">Puzzle</div>
								<div class="showcase-tag">JavaScript</div>
								<a href="/static_games/contrastbounce/cover.html" target="_blank" title="Play in Browser">
									<ComputerIcon class="filtered showcase-text-icon"/>
								</a>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="The cover screen for Contrast Bound by William Hartman and Aidan Buffum with black and
												white balls bouncing around"
												class="slide" src="/static_games/contrastbounce/cover.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A launcher and goal position are in disconnected black spaces"
												class="slide" src="@/assets/img/portfolio/contrastbounce/screenshot_1.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A launcher and goal position are obstructed by gray walls"
												class="slide" src="@/assets/img/portfolio/contrastbounce/screenshot_2.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A launcher and goal are separated by a central wall and a neutral launch trigger"
												class="slide" src="@/assets/img/portfolio/contrastbounce/screenshot_3.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A launcher and goal are surrounded by a variety of complex obstacles"
												class="slide" src="@/assets/img/portfolio/contrastbounce/screenshot_4.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								An abstract puzzle game where the player inverts the colors of the map to bounce a ball into the goal.
							</p>
						</div> <!-- Contrast Bounce --> <!-- Co-Authors: William Hartman -->
						<div class="medium-showcase">
							<h2>House Party</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Cooperative</div>
								<div class="showcase-tag">Board Game</div>
								<div class="showcase-tag">3-6 Players</div>
								<a href="https://www.thegamecrafter.com/games/house-party2" target="_blank"
								   title="Available on The Game Crafter" style="text-decoration:none;margin-left:4px">$</a>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="The cover of House Party. Several people are standing around a house while one of them
												spills a drink"
												class="slide" src="@/assets/img/portfolio/houseparty/cover.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="The game bord of House Party with a timeline and a map of the house"
												class="slide" src="@/assets/img/portfolio/houseparty/board.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="Several people playing the House Party board game"
												class="slide" src="@/assets/img/portfolio/houseparty/playSession.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="Several people playing the House Party board game"
												class="slide" src="@/assets/img/portfolio/houseparty/playSession2.png">
									</swiper-slide>
								</swiper>
							</div>
							<div class="showcase-description-section">
								<p class="showcase-description">
									Keep your house party safe by escorting guests, sobering them up, and getting the rowdy ones home before anyone gets hurt.
								</p>
								<p class="showcase-description showcase-little-text" style="margin-top:4px">
									* This game depicts consumption of alcoholic beneverages.
								</p>
							</div>
						</div> <!-- House Party --> <!-- Co-Authors: Kate Briggs, William Suriner, Jarod Thompson  -->
						<div class="medium-showcase">
							<h2>ExChange The World</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Physics</div>
								<div class="showcase-tag">Puzzle</div>
								<div class="showcase-tag">C#</div>
								<div class="showcase-tag">Unity</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="The cover graphic for ExChange The World by Aidan Buffum and Kyle Trottier"
												class="slide" src="@/assets/img/portfolio/exchangetheworld/cover.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A soccer ball is highlighted while swining in a tire swing"
												class="slide" src="@/assets/img/portfolio/exchangetheworld/screenshot_1.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A pool is filled with miscellaneous objects from the yard. Some are floating while others
												are sinking"
												class="slide" src="@/assets/img/portfolio/exchangetheworld/screenshot_2.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A dog is stuck in a tree and highlighted by the swap gun"
												class="slide" src="@/assets/img/portfolio/exchangetheworld/screenshot_3.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A squirrel is highlighted by the swap gun and a picnic table is balanced on another branch
												in the tree"
												class="slide" src="@/assets/img/portfolio/exchangetheworld/screenshot_4.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								Solve a variety of everyday problems with a special swap gun. Not every pair of objects swaps but every swap
								matters. ExChange The World carefully!
							</p>
						</div> <!-- ExChange The World --> <!-- Co-Authors: Kyle Trottier -->
						<div class="medium-showcase">
							<h2>Batastrophe</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Asymmetric</div>
								<div class="showcase-tag">Multiplayer</div>
								<div class="showcase-tag">Party</div>
								<div class="showcase-tag">C#</div>
								<div class="showcase-tag">Unity</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="An abstract title screen for Batastrophe with a pink background and small bats fluttering
												around"
												class="slide" src="@/assets/img/portfolio/batastrophe/cover.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A bat flying through a house with a score marker for damage caused"
												class="slide" src="@/assets/img/portfolio/batastrophe/01.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A hastily armored human character chasing a bat through a house"
												class="slide" src="@/assets/img/portfolio/batastrophe/02.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A split-screen view of asymmetric gameplay between three human characters and a bat
												character" class="slide" src="@/assets/img/portfolio/batastrophe/03.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A split-screen view of asymmetric gameplay between three human characters and a bat
												character"
												class="slide" src="@/assets/img/portfolio/batastrophe/04.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A split-screen view of asymmetric gameplay between a human character and a bat character
												who has been stunned"
												class="slide" src="@/assets/img/portfolio/batastrophe/05.png">
									</swiper-slide>
								</swiper>
							</div>
							<div class="showcase-description-section">
								<p class="showcase-description">
									A split-screen party game where players take turns breaking everything in their house as a bat and running
									damage control.
								</p>
								<p class="showcase-description showcase-little-text" style="margin-top:0">
									Created as a
									<a href="https://www.wpi.edu/project-based-learning/project-based-education/major-qualifying-project" target="_blank">Major Qualifying Project</a>
									<span title="Batastrophe Paper (2020)">
							<a href="/pdf/portfolio/Batastrophe.pdf" target="_blank">
								<FileIcon class="filtered showcase-little-text-icon"/>
							</a>
						</span>
									at <a href="https://www.wpi.edu/" target="_blank">Worcester Polytechnic Institute</a>
								</p>
							</div>
						</div> <!-- Batastrophe --> <!-- Co-Authors: Isaac Donkoh-Halm, Matthew Figueroa, Marc McFatter, Gavin Taylor -->
						<div class="medium-showcase">
							<h2>Solve Your Escape</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Mystery</div>
								<div class="showcase-tag">Puzzle</div>
								<div class="showcase-tag">C++</div>
								<div class="showcase-tag">Unreal Engine</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="An abstract icon of a purple figure exiting through a door"
												class="slide" src="@/assets/img/portfolio/solveyourescape/cover.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A gameplay screenshot from Solve Your Escape. A man stands in a gray room in front of
												several empty bookshelves"
												class="slide" src="@/assets/img/portfolio/solveyourescape/SolveYourEscape.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								Be Smart, or be trapped. Solve Your Escape is a short point-and-click escape room puzzle game.
							</p>
						</div> <!-- Solve Your Escape --> <!-- Co-Authors: Hung Hong, Regina Reynolds -->
						<div class="medium-showcase">
							<h2>Little Worlds</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Physics</div>
								<div class="showcase-tag">Multiplayer</div>
								<div class="showcase-tag">C#</div>
								<div class="showcase-tag">Unity</div>
								<a href="https://aidanbuffum.itch.io/little-worlds" target="_blank" title="itch.io">
									<ItchIOLogoIcon class="hover-filtered showcase-text-icon"/>
								</a>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="A title graphic for Little Worlds. A model of earth is orbited by the moon, a billiards
												ball, and a soccer ball"
												class="slide" src="@/assets/img/portfolio/littleworlds/cover.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="Earth rolls through a debris field in space with household objects in orbit"
												class="slide" src="@/assets/img/portfolio/littleworlds/screenshot_1.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="Mars rolls through a debris field in space with household objects in orbit"
												class="slide" src="@/assets/img/portfolio/littleworlds/screenshot_2.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="Pluto rolls through a debris field in space with household objects in orbit"
												class="slide" src="@/assets/img/portfolio/littleworlds/screenshot_3.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								Players race to build the largest planet they can. With Katamari-inspired rolling, planets grow and real
								orbits and pilfered moons.
							</p>
						</div> <!-- Little Worlds --> <!-- Solo Project -->
						<div class="medium-showcase">
							<h2>I Dig It</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Multiplayer</div>
								<div class="showcase-tag">C#</div>
								<div class="showcase-tag">Unity</div>
								<a href="https://aidanbuffum.itch.io/i-dig-it" target="_blank" title="itch.io">
									<ItchIOLogoIcon class="hover-filtered showcase-text-icon"/>
								</a>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="The I Dig It title screen"
												class="slide" src="@/assets/img/portfolio/idigit/cover.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="The main menu of I Dig It. The screen shows the game's controls while the blob characters
												and blocks that make up the world rain chaotically in the background"
												class="slide" src="@/assets/img/portfolio/idigit/screenshot_title.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="Two simple blob game characters digging holes in a blocky field"
												class="slide" src="@/assets/img/portfolio/idigit/screenshot_1.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="An end screen announcing a red blob character as the winner"
												class="slide" src="@/assets/img/portfolio/idigit/screenshot_winner.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A photo of two people playing I Dig It on a large screen with a smiling bystander"
												class="slide" src="@/assets/img/portfolio/idigit/WPIShowfest_Spring2019.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								In a fast-paced frenzy, players must dig the ground out from under their opponents until they are the last one standing.
							</p>
							<p class="showcase-description showcase-little-text">
								* Controllers are required to play this game.
							</p>
						</div> <!-- I Dig It --> <!-- Solo Project -->
						<div class="medium-showcase">
							<h2>Wizards vs. Robots</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Action</div>
								<div class="showcase-tag">Platformer</div>
								<div class="showcase-tag">GML</div>
								<div class="showcase-tag">GameMaker</div>
								<a href="https://aidanbuffum.itch.io/wizards-vs-robots" target="_blank" title="itch.io">
									<ItchIOLogoIcon class="hover-filtered showcase-text-icon"/>
								</a>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="A pixelated wizard sitting in grass with the text Wizards vs Robots"
												class="slide" src="@/assets/img/portfolio/wizardsvsrobots/titleSquare.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A wizard shoots fire at a robot"
												class="slide" src="@/assets/img/portfolio/wizardsvsrobots/screenshot_1.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A wizard in an icy cave with a red orb"
												class="slide" src="@/assets/img/portfolio/wizardsvsrobots/screenshot_4.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A wizard fights robots in the clouds, surrounded by a ring of lightning"
												class="slide" src="@/assets/img/portfolio/wizardsvsrobots/screenshot_5.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A wizard shoots fire at robots in a world full of rocks and lava"
												class="slide" src="@/assets/img/portfolio/wizardsvsrobots/screenshot_8.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								It's a wizard's job to destroy robots! Follow a branching path and switch between spells to fight the evil
								robots in the way of victory.
							</p>
						</div> <!-- Wizards vs. Robots --> <!-- Co-Authors: Matthew Kaminski, William Lucca -->
						<div class="medium-showcase">
							<h2>Joe</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Comedy</div>
								<div class="showcase-tag">RPG</div>
								<div class="showcase-tag">GML</div>
								<div class="showcase-tag">GameMaker</div>
								<a href="https://aidanbuffum.itch.io/joe" target="_blank" title="itch.io">
									<ItchIOLogoIcon class="hover-filtered showcase-text-icon"/>
								</a>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img alt="A title screen with a smiling barista and the text Joe By Aidan Buffum" class="slide" src="@/assets/img/portfolio/joe/titleSquare.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A pixelated barista walks over grass on his way to work. His boss is standing outside"
												class="slide" src="@/assets/img/portfolio/joe/screenshot_1.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="An awkward dialogue screen over a strange paved structure with only the letter K"
												class="slide" src="@/assets/img/portfolio/joe/screenshot_2.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A pithy dialogue screen about a character's coffee preferences"
												class="slide" src="@/assets/img/portfolio/joe/screenshot_3.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A dialogue screen where a smiling character compliments a a fountain and the town planner"
												class="slide" src="@/assets/img/portfolio/joe/screenshot_4.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								There's nothing out of the ordinary about Joe A. Verage. Outside his barista day-job, he's just an
								average joe. Grab a coffee and have some fun!
							</p>
						</div> <!-- Joe --> <!-- Solo Project -->
						<div class="medium-showcase">
							<h2>Take A Breather</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Comedy</div>
								<div class="showcase-tag">Physics</div>
								<div class="showcase-tag">C#</div>
								<div class="showcase-tag">Unity</div>
								<a href="https://aidanbuffum.itch.io/take-a-breather" target="_blank" title="itch.io">
									<ItchIOLogoIcon class="hover-filtered showcase-text-icon"/>
								</a>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="A cartoon shark has its mouth wide open as if it is shouting. The title over its head
												reads Take A Breather By Aidan Buffum"
												class="slide" src="@/assets/img/portfolio/takeabreather/cover.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A shark flops cartoonishly over grassy hills. Water bottles are raining down from the sky
												around it"
												class="slide" src="@/assets/img/portfolio/takeabreather/screenshot_1.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A stingray lies flat on a crosswalk. It is wearing a top hat and their is a bow tie on the
												ground next to it"
												class="slide" src="@/assets/img/portfolio/takeabreather/screenshot_2.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								A QWOP-style slapstick game about a shark out of water. Seek out hydration and stop to Take a Breather.
							</p>
						</div> <!-- Take A Breather --> <!-- Solo Project -->
						<div class="medium-showcase">
							<h2>Murder Bee Wrote</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Platformer</div>
								<div class="showcase-tag">Runner</div>
								<div class="showcase-tag">C#</div>
								<div class="showcase-tag">Unity</div>
								<a href="https://erikcerini.itch.io/murder-bee-wrote" target="_blank" title="itch.io">
									<ItchIOLogoIcon class="hover-filtered showcase-text-icon"/>
								</a>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="A title graphic with the text Murder Bee Wrote over a honeycomb pattern. The word Murder
												is stylized to look like blood"
												class="slide" src="@/assets/img/portfolio/murderbeewrote/titleSquare.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="An angry bee runs on two legs over grass"
												class="slide" src="@/assets/img/portfolio/murderbeewrote/screenshot_1.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="An angry bee runs on two legs over grass. It is throwing a stinger at another bee"
												class="slide" src="@/assets/img/portfolio/murderbeewrote/screenshot_2.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="An angry bee runs on two legs over grass. At the top of the screen, text indicates the
												bee is ready to throw a stinger at the other bees"
												class="slide" src="@/assets/img/portfolio/murderbeewrote/screenshot_3.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								A murderer has switched places with a bumblebee but their bloodlust cannot be sated. Punch bees and impale
								them with the stingers of the fallen!
							</p>
						</div> <!-- Murder Bee Wrote --> <!-- Co-Authors: Erik Cerini, Kate Olguin -->
						<div class="medium-showcase">
							<h2>Crab-Dab Revolution</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Parody</div>
								<div class="showcase-tag">Rhythm</div>
								<div class="showcase-tag">GML</div>
								<div class="showcase-tag">GameMaker</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img
												alt="A dancing crab parodies the title screen of Dance Dance Revolution. It is surrounded by the
												word &quot;Jam&quot;"
												class="slide" src="@/assets/img/portfolio/crabdabrevolution/titleSquare.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A crab dances on sand in front of a disturbing lobster-like character. Hermit crabs
												scrolling down from the top of the screen indicate which dance moves the player needs to make next"
												class="slide" src="@/assets/img/portfolio/crabdabrevolution/gameplay.png">
									</swiper-slide>
									<swiper-slide>
										<img
												alt="A loss screen with a distraught crab and bright messages shaming the player"
												class="slide" src="@/assets/img/portfolio/crabdabrevolution/loss_screen.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								Crabs dabbing to absurd beats with hand-animated dance moves, a fearsome lobster boss, and loving calibration
								for an almost-completable game.
							</p>
						</div> <!-- Crab-Dab Revolution --> <!-- Co-Authors: Jordan Cattelona, Kate Olguin -->
						<div class="medium-showcase">
							<h2>Beneath the Surface</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Runner</div>
								<div class="showcase-tag">Shooter</div>
								<div class="showcase-tag">GML</div>
								<div class="showcase-tag">GameMaker</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img alt="A title screen with a submarine and the text Beneath the Surface" class="slide" src="@/assets/img/portfolio/beneaththesurface/coverSquare.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A submarine moves through water over sand" class="slide" src="@/assets/img/portfolio/beneaththesurface/screenshot1.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A submarine moves through an underwater cave" src="@/assets/img/portfolio/beneaththesurface/screenshot2.png">
									</swiper-slide>
								</swiper>
							</div>
							<p class="showcase-description">
								A simple runner-shooter game about a submarine blasting others out of the water as it moves even deeper
								beneath the surface.
							</p>
						</div> <!-- Beneath The Surface --> <!-- Solo Project -->
					</div>
				</TabPanel>
				<TabPanel value="technical-work-tab">
					<div class="showcase-group">
						<div class="wide-showcase" style="width:868px">
							<h2>Quilt Generation for Computer Science Education</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Educational</div>
								<div class="showcase-tag">Java</div>
								<div class="showcase-tag">JavaScript</div>
								<div class="showcase-tag">Procedural Generation</div>
							</div>
							<div class="wide-showcase-content">
								<div class="showcase-gallery">
									<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
										<swiper-slide>
											<img alt="A generated quilt with bright cool colors" class="slide" src="@/assets/img/portfolio/quiltgen/Cool10.png">
										</swiper-slide>
										<swiper-slide>
											<img alt="A screenshot of a quilt editor interface with a vibrant pattern on screen" class="slide" src="@/assets/img/portfolio/quiltgen/javascriptEditorInterface.png">
										</swiper-slide>
										<swiper-slide>
											<img alt="A screenshot of a quilt generator with a colorful random pattern on screen" class="slide" src="@/assets/img/portfolio/quiltgen/javaEvolutionInterface.png">
										</swiper-slide>
										<swiper-slide>
											<img alt="A generated quilt with bright warm colors" class="slide" src="@/assets/img/portfolio/quiltgen/Warm1000.png">
										</swiper-slide>
									</swiper>
								</div>
								<div class="showcase-description-section">
									<p class="showcase-description">
										Two quilt design programs for computer science education for crafters unfamiliar with programming.
									</p>
									<p class="showcase-description">
										The first is an evolution-based generator using Java and
										<a href="https://processing.org/" target="_blank">Processing</a>. This prototype generates quilts
										based on user parameters over several generations before presenting results.
									</p>
									<p class="showcase-description">
										The second is a web-based editor using JavaScript and <a href="https://p5js.org/" target="_blank">p5.js</a>.
										With a more code-like interface, the prototype encourages users to edit &amp; define patterns with text.
										Fabric colors are used analogously to computer variables in a way that may be easier to understand.
									</p>
									<p class="showcase-description showcase-little-text">
										As part of the <a href="https://www.code-crafters.org/" target="_blank">Code Crafters</a> project
									</p>
								</div>
							</div>
						</div> <!-- Quilt Generation for Computer Science Education --> <!-- Co-Authors: Anne Sullivan, Gillian Smith, Trusting Inekwe, Fareya Ikram -->
						<div class="wide-showcase" style="width:560px">
							<h2>Scalable Hybrid Computing</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Game Streaming</div>
								<div class="showcase-tag">System Measurement</div>
								<div class="showcase-tag">User Experience</div>
								<div class="showcase-tag">Experimentation</div>
							</div>
							<div class="wide-showcase-content">
								<div class="showcase-gallery">
									<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
										<swiper-slide>
											<img alt="A screenshot of the RIDE application in the hybrid computing experiment" class="slide" src="@/assets/img/portfolio/HybridComputing.png">
										</swiper-slide>
									</swiper>
								</div>
								<div class="showcase-description-section">
									<p class="showcase-description">
										Leveraging the <a href="https://ride.ict.usc.edu/" target="_blank">RIDE</a> application to stand up
										and evaluate NVIDIA GeForce Now streaming servers for the scalable implementation low-latency,
										multi-user training and experimentation.
									</p>
									<p class="showcase-description showcase-little-text">
										In collaboration with <a href="https://ict.usc.edu/" target="_blank">USC Institute for Creative Technologies</a>
									</p>
								</div>
							</div>
						</div> <!-- Hybrid Computing --> <!-- Co-Authors: Sacha Panic, John Pham, Kaeden Le, David Laratta, Brian Parrish, Bruce Gorski --> <!-- In collaboration with NVIDIA, Cole Engineering Services (CESI), and USC ICT under DEVCOM Soldier Center STTC -->
						<div class="wide-showcase" style="width:300px">
							<h2 style="font-size:20px">Digital Twins for Collision Avoidance</h2>
							<div class="showcase-tags" style="height:40px">
								<div class="showcase-tag">Machine Learning</div>
								<div class="showcase-tag">C++</div>
								<div class="showcase-tag">ROS</div>
								<div class="showcase-tag">Python</div>
								<div class="showcase-tag">AirSim</div>
								<div class="showcase-tag">Webots</div>
								<div class="showcase-tag">Unreal Engine</div>
							</div>
							<div class="showcase-description-section">
								<p class="showcase-description">
									A digital twin framework for
									<a href="https://microsoft.github.io/AirSim/" target="_blank">AirSim</a> and
									<a href="https://github.com/cyberbotics/webots" target="_blank">Webots</a> simulations operating large
									swarms of virtual UAS platforms in real time alongside physical systems to facilitate training and
									efficacy evaluation of autonomous collision avoidance systems.
								</p>
								<p class="showcase-description showcase-little-text">
									Submitted to the <a href="https://scitech.aiaa.org/" target="_blank">AIAA SciTech Forum</a>
								</p>
							</div>
						</div> <!-- Digital Twins for Collision Avoidance --> <!-- Co-Authors: Anahita Imanian, Shereef Sayed, Matthew Sabin, Austin Whitesell, Anthony Matthews -->
						<div class="wide-showcase" style="width:868px">
							<h2>Data Generation for Computer Vision Segmentation</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Computer Vision</div>
								<div class="showcase-tag">Machine Learning</div>
								<div class="showcase-tag">C++</div>
								<div class="showcase-tag">ROS</div>
								<div class="showcase-tag">Python</div>
								<div class="showcase-tag">AirSim</div>
								<div class="showcase-tag">Unreal Engine</div>
								<div class="showcase-tag">Procedural Generation</div>
							</div>
							<div class="wide-showcase-content">
								<div class="showcase-gallery">
									<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
										<swiper-slide>
											<img
													alt="A split-image comparison between a sparse virtual forest and a colored segmentation map
													classifying the parts of the forest with different colors"
													class="slide" src="@/assets/img/portfolio/synthdataforcars/cover.png">
										</swiper-slide>
									</swiper>
								</div>
								<div class="showcase-description-section">
									<p class="showcase-description">
										A framework built on top of the <a href="https://microsoft.github.io/AirSim/" target="_blank">AirSim</a>
										tool for generating broad sets of variable synthetic data for the training of autonomous vehicle systems.
										Data is generated with real-world visual fidelity with automatic variation in environmental weather, camera
										conditions, and uncertain environments in a perfect-information simulation space.
									</p>
									<p class="showcase-description">
										All data is automatically
										annotated with temperature, distance, and semantic segmentation information to ease the burden of manual
										labeling and expedite the training of systems relying on camera, radar, and lidar systems for autonomous
										ground navigation.
									</p>
								</div>
							</div>
						</div> <!-- Synthetic Data Generation for Autonomous Vehicles --> <!-- Co-Authors: Daniel Powell, Cody Priess, Chris Galvan, Nicholas Arcaro -->
						<div class="wide-showcase" style="width:868px">
							<h2 style="font-size:20px">One World Terrain Experimentation</h2>
							<div class="showcase-tags" style="height:40px">
								<div class="showcase-tag">Real World Data</div>
								<div class="showcase-tag">Procedural Generation</div>
								<div class="showcase-tag">C++</div>
								<div class="showcase-tag">Python</div>
								<div class="showcase-tag">Unity</div>
								<div class="showcase-tag">Unreal Engine</div>
							</div>
							<div class="wide-showcase-content">
								<div class="showcase-gallery" style="height:180px;min-height:180px;max-height:180px">
									<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
										<swiper-slide>
											<img
													alt="Three-dimensional projections of buildings sitting on top of projections of satellite
													imagery of a coastal city"
													class="slide" src="@/assets/img/portfolio/owt.png">
										</swiper-slide>
									</swiper>
								</div>
								<div class="showcase-description-section">
									<p class="showcase-description">
										Utilizing public datasets for street maps, terrain information, and land use information to
										generate high-fidelity and immersive environments for games, simulations, and training
										tools in real time.
									</p>
									<p class="showcase-description">
										Over the course of the experiment, equivalent automated frameworks were developed for Unity, Unreal
										Engine, and generic 3D-viewing applications.
									</p>
									<p class="showcase-description showcase-little-text">
										Part of the
										<a href="https://www.cpest3.army.mil/Project-Offices/PM-SIM/-PdM-CSE/OWT/" target="_blank">One World Terrain</a>
										project.
									</p>
								</div>
							</div>
						</div> <!-- One World Terrain Experimentation --> <!-- Co-Authors: Brian Parrish, Zachary Evans, David Prochnow, Steven Prine -->
						<div class="wide-showcase" style="width:560px">
							<h2>Mario Level and Quilt Generator</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Game Analysis</div>
								<div class="showcase-tag">Java</div>
								<div class="showcase-tag">Grammatical Generation</div>
								<div class="showcase-tag">Procedural Generation</div>
							</div>
							<div class="wide-showcase-content">
								<div class="showcase-gallery">
									<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
										<swiper-slide>
											<img alt="A complex quilt pattern based on a mario level" class="slide" src="@/assets/img/portfolio/marioquilts/standard_quilt_output.png">
										</swiper-slide>
										<swiper-slide>
											<img alt="A mario level segmented by each tile with a bright grid" class="slide" src="@/assets/img/portfolio/marioquilts/standard_quilt_reference.png">
										</swiper-slide>
										<swiper-slide>
											<img alt="A top and bottom comparison between a generated quilt pattern and a reference mario level" class="slide" src="@/assets/img/portfolio/marioquilts/17.png">
										</swiper-slide>
										<swiper-slide>
											<img alt="A top and bottom comparison between a generated quilt pattern and a reference mario level" class="slide" src="@/assets/img/portfolio/marioquilts/13.png">
										</swiper-slide>
										<swiper-slide>
											<img alt="A top and bottom comparison between a generated quilt pattern and a reference mario level" class="slide" src="@/assets/img/portfolio/marioquilts/07.png">
										</swiper-slide>
										<swiper-slide>
											<img alt="A top and bottom comparison between a generated quilt pattern and a reference mario level" class="slide" src="@/assets/img/portfolio/marioquilts/06.png">
										</swiper-slide>
									</swiper>
								</div>
								<div class="showcase-description-section">
									<p class="showcase-description">
										A system for generating playable Mario levels, evaluating their playability and platforming challenge,
										and rendering levels in the standard graphics of Super Mario world and as a semi-optimized quilting
										pattern.
									</p>
								</div>
							</div>
						</div> <!-- Mario Level and Quilt Generator --> <!-- Co-Authors: Hung Hong, Remy Kaldawy -->
						<div class="wide-showcase" style="width:868px">
							<h2 style="font-size: 19px;">Interoperability and Data-Augmentation Framework for System Simulation</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Simulation</div>
								<div class="showcase-tag">Interoperability</div>
								<div class="showcase-tag">C++</div>
								<div class="showcase-tag">C#</div>
								<div class="showcase-tag">Python</div>
								<div class="showcase-tag">Unreal Engine</div>
								<div class="showcase-tag">AFSIM</div>
								<div class="showcase-tag">ArduPilot</div>
							</div>
							<div class="wide-showcase-content">
								<div class="showcase-gallery" style="height:200px;min-height:200px;max-height:200px">
									<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
										<swiper-slide>
											<img alt="A screenshot of a simulated UAS in flight over an ocean with visible analytical markings" class="slide" src="@/assets/img/portfolio/radius.png">
										</swiper-slide>
									</swiper>
								</div>
								<div class="showcase-description-section">
									<p class="showcase-description">
										A simulation tool combining the capabilities of modern gaming and simulation engines with
										hardware in the loop (HITL) and software in the loop (SITL) systems to create a common simulation
										environment for flight platforms under test.
									</p>
									<p class="showcase-description">
										The tool augments digital twin data and the output of
										integrated testing frameworks with additional physical state information and simulated data that is
										often omitted or ignored by traditional simulation platforms.
									</p>
								</div>
							</div>
						</div> <!-- Requirements Assessment Directory and Instrumentation Utility for Simulation --> <!-- Co-Authors: Zachary Evans, Timothy Masek -->
						<div class="wide-showcase" style="width:868px">
							<h2>Reprogrammable Puzzle Box for Escape Rooms</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Puzzle</div>
								<div class="showcase-tag">Arduino</div>
								<div class="showcase-tag">Embedded Programming</div>
								<div class="showcase-tag">Electrical Engineering</div>
							</div>
							<div class="wide-showcase-content">
								<div class="showcase-gallery">
									<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
										<swiper-slide>
											<img alt="A photo of a puzzle box with a keypad, control dials, status lights, and a switch" class="slide" src="../assets/img/portfolio/puzzlebox/cover.png">
										</swiper-slide>
										<swiper-slide>
											<img alt="A photo of a puzzle box with a keypad, control dials, status lights, and a switch" class="slide" src="@/assets/img/portfolio/puzzlebox/photo_0.png">
										</swiper-slide>
										<swiper-slide>
											<img alt="A photo of an open puzzle box with a keypad, control dials, status lights, and a switch" class="slide" src="@/assets/img/portfolio/puzzlebox/photo_1.png">
										</swiper-slide>
										<swiper-slide>
											<img alt="A photo of an open puzzle box with a keypad, control dials, status lights, and a switch" class="slide" src="@/assets/img/portfolio/puzzlebox/photo_2.png">
										</swiper-slide>
									</swiper>
								</div>
								<div class="showcase-description-section">
									<p class="showcase-description">
										A prototype tool for <a href="https://www.wpi.edu/" target="_blank">Worcester Polytechnic Institute</a>'s
										annual escape rooms, the puzzle box can be solved after a pre-programmed combination of keypad inputs
										and dial turns is received. Puzzles on the box are designed in multiple stages, with indications of
										progress displayed on lights on the front panel. Programmers can define the number of puzzle stages
										for the box with over 19,000 possible input combinations, including support for randomized
										combinations for each stage at runtime. The box can be manually locked and unlocked remotely and cheat
										protection is built into the box such that resetting the box will reset progress but will not unlock it.
									</p>
								</div>
							</div>
						</div> <!-- Reprogrammable Escape Room Puzzle Box --> <!-- Co-Authors: Sky Alsever -->
					</div>
				</TabPanel>
				<TabPanel value="game-mods-tab">
					<Tabs value="minecraft-mods-tab" style="margin:0 -24px">
						<TabList style="margin-left:16px">
							<Tab class="minecraft-font minecraft-background" value="minecraft-mods-tab">Minecraft Mods</Tab>
							<Tab class="minecraft-font minecraft-background tooltip" value="minecraft-datapacks-tab">
								Minecraft Data Packs
								<span class="tooltipText" style="bottom:48px;position:absolute">
									Packages that modify Minecraft&nbsp;<br>
									without any changes to the code
								</span>
							</Tab>
						</TabList>
						<TabPanels>
							<TabPanel value="minecraft-mods-tab">
								<div class="showcase-group">
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Mob Pouches</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/mob-pouches" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Pouches-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="An icon of a custom pouch item for Minecraft with the text Mob Pouches" class="slide" src="../assets/img/mods/minecraftpouchesmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A minecraft player holding a modded pouch item while looking at a chicken" class="slide" src="../assets/img/mods/minecraftpouchesmod/screenshot_0.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A minecraft player holding a modded pouch item while looking at a chicken" class="slide" src="../assets/img/mods/minecraftpouchesmod/screenshot_1.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A minecraft player holding a modded filled pouch item labeled Pouch of Chicken" class="slide" src="../assets/img/mods/minecraftpouchesmod/screenshot_2.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A minecraft inventory screen showing a modded filled pouch item labeled Pouch of Chicken" class="slide" src="../assets/img/mods/minecraftpouchesmod/screenshot_3.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											Pouches to pick up and carry mobs like bucketed fish. Generally compatibile with most base-game and modded mobs.
										</p>
									</div> <!-- Mob Pouches -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Data Driven Locator Bar Hiding</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Server</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/data-driven-locator-bar-hiding" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Data-Driven-Locator-Bar-Hiding-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="An icon of a split screenshot between Minecraft's Steve character on a locator bar and Steve hidden from the bar wearing a carved pumpkin on his head" class="slide" src="../assets/img/mods/minecraftdatadrivenlocatorbarhidingmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A split screenshot between Minecraft's Steve character on a locator bar and Steve hidden from the bar wearing a carved pumpkin on his head" class="slide" src="../assets/img/mods/minecraftdatadrivenlocatorbarhidingmod/screenshot_0.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											A utility mod for data packs to configure the items that hide players from the locator bar.
										</p>
									</div> <!-- Minecraft Data Driven Locator Bar Hiding -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Zombie Villager Variants</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/zombie-villager-variants" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Zombie-Villager-Variants-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="A pair of minecraft zombie villagers modified to look like the drowned and husk monsters with the text Zombie Villager Variants" class="slide" src="../assets/img/mods/minecraftzombievillagervariantsmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A pair of minecraft zombie villagers modified to look like the drowned and husk monsters" class="slide" src="../assets/img/mods/minecraftzombievillagervariantsmod/screenshot_0.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A minecraft zombie villager modified to look like the drowned monster" class="slide" src="../assets/img/mods/minecraftzombievillagervariantsmod/screenshot_1.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A minecraft zombie villager modified to look like the husk monster" class="slide" src="../assets/img/mods/minecraftzombievillagervariantsmod/screenshot_2.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A set of minecraft zombies and corresponding villagers" class="slide" src="../assets/img/mods/minecraftzombievillagervariantsmod/screenshot_3.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A set of minecraft zombies and corresponding villagers" class="slide" src="../assets/img/mods/minecraftzombievillagervariantsmod/screenshot_4.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A set of minecraft zombies and corresponding villagers" class="slide" src="../assets/img/mods/minecraftzombievillagervariantsmod/screenshot_5.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A set of minecraft zombies and corresponding villagers" class="slide" src="../assets/img/mods/minecraftzombievillagervariantsmod/screenshot_6.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A set of minecraft zombies and corresponding villagers" class="slide" src="../assets/img/mods/minecraftzombievillagervariantsmod/screenshot_7.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											Extra Zombie Villager variants to match the Drowned, Husk, and some modded zombie types.
										</p>
									</div> <!-- Minecraft Zombie Villager Variants -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Entity Item Tooltips</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/entity-item-tooltips" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Entity-Tooltips-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="A bucket of axolotl marked as leucistic with a chat message from the axolotl saying That's me!" class="slide" src="../assets/img/mods/minecraftentitytooltipsmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A minecraft player examining a bucket of axolotl marked as leucistic in their inventory" class="slide" src="../assets/img/mods/minecraftentitytooltipsmod/screenshot_0.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A minecraft player examining an invisible item frame in their inventory" class="slide" src="../assets/img/mods/minecraftentitytooltipsmod/screenshot_1.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											A client-side mod that adds extra tooltip information for entity-creating items like spawn eggs and buckets.
										</p>
									</div> <!-- Minecraft Entity Item Tooltips -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Chiseled Bookshelf Enchanting</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/chiseled-bookshelf-enchanting" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Chiseled-Bookshelf-Enchanting-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="An icon of a minecraft chiseled bookshelf with the top decorations and book of an enchanting table and the text Chiseled Bookshelf Enchanting on the side" class="slide" src="../assets/img/mods/minecraftchiseledenchantingmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="An active minecraft enchanting table surrounded by filled chiseled bookshelves" class="slide" src="../assets/img/mods/minecraftchiseledenchantingmod/screenshot_0.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											A configuration mod that allows chiseled bookshelves to be used for enchanting.
										</p>
									</div> <!-- Minecraft Chiseled Bookshelf Enchanting -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Reusable Smithing</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/reusable-smithing" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Reusable-Smithing-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="An icon of a Minecraft netherite upgrade template glowing with the text Reusable Smithing" class="slide" src="../assets/img/mods/minecraftreusablemithingmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A screenshot of the Minecraft smithing screen upgrading a diamond chestplate to a netherite chestplate" class="slide" src="../assets/img/mods/minecraftreusablemithingmod/screenshot_0.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A screenshot of the Minecraft smithing screen after upgrading a diamond chestplate to a netherite chestplate where the template has not been consumed" class="slide" src="../assets/img/mods/minecraftreusablemithingmod/screenshot_1.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A screenshot of the Minecraft smithing screen applying an armor trim to a netherite chestplate" class="slide" src="../assets/img/mods/minecraftreusablemithingmod/screenshot_2.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A screenshot of the Minecraft smithing screen after applying an armor trim to a netherite chestplate where the template has not been consumed" class="slide" src="../assets/img/mods/minecraftreusablemithingmod/screenshot_3.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											A utility mod adjusting smithing so that armor trimming and upgrade recipes no longer consume template items
											as part of the recipe.
										</p>
									</div> <!-- Minecraft Reusable Smithing -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Commands: Ignite & Extinguish</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/command-ignite" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Command-Ignite-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="An icon of Minecraft's Steve character with his head on fire and an open console window with the text /ignite Steve" class="slide" src="../assets/img/mods/minecraftcommandignitemod/cover.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											/ignite and /extinguish console commands to ignite entities and put them out.
										</p>
									</div> <!-- Minecraft Command: Ignite -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Command: Chorus</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/command-chorus" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Command-Chorus-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="An icon of a glowing Minecraft Chorus Fruit and an open console window with the text /chorus" class="slide" src="../assets/img/mods/minecraftcommandchorusmod/cover.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											A whimsical new /chorus console command to randomly teleport entities a short distance.
										</p>
									</div> <!-- Minecraft Command: Chorus -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Barter With Babies</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/barter-with-babies" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Baby-Bartering-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="A close image of a baby piglin inspecting gold with the text Barter With Babies" class="slide" src="../assets/img/mods/minecraftbabybarteringmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A minecraft player with gold looking at a baby piglin" class="slide" src="../assets/img/mods/minecraftbabybarteringmod/screenshot_0.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A minecraft player holding a gold ingot item while looking at a baby piglin" class="slide" src="../assets/img/mods/minecraftbabybarteringmod/screenshot_1.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A minecraft player with gold looking at a baby piglin inspecting gold" class="slide" src="../assets/img/mods/minecraftbabybarteringmod/screenshot_2.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A minecraft player with gold and an iron ingot dropped by a baby piglin running away" class="slide" src="../assets/img/mods/minecraftbabybarteringmod/screenshot_3.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A minecraft player with gold looking at string dropped by a baby piglin after bartering" class="slide" src="../assets/img/mods/minecraftbabybarteringmod/screenshot_4.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											A configuration mod that lets baby piglins barter like adults with a brand new and carefully balanced loot table.
										</p>
									</div> <!-- Minecraft Barter With Babies -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Lightning Rod Copper Armor</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/lightning-rod-copper-armor" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Lightning-Rod-Armor" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="An icon of Minecraft's Alex character being struck by lightning with the text Lightning Rod Copper Armor over head" class="slide" src="../assets/img/mods/minecraftlightningrodcopperarmormod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A screenshot of Minecraft's Steve character and two lightning rods sparkling before a thunder storm" class="slide" src="../assets/img/mods/minecraftlightningrodcopperarmormod/screenshot_0.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											A silly mod making copper armor a whole lot riskier to wear in a thunderstorm.
										</p>
									</div> <!-- Minecraft Lightning Rod Copper Armor -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Sunken Skeletons</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/sunken-skeletons" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Sunken-Skeleton-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="An icon of three minecraft skeleton skulls with coral growing out of them and the text Sunken Skeletons" class="slide" src="../assets/img/mods/minecraftsunkenskeletonsmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="Three minecraft skeletons with coral growing out of them in a coral reef" class="slide" src="../assets/img/mods/minecraftsunkenskeletonsmod/screenshot_0.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="Two minecraft skeletons with coral growing out of them in a coral reef" class="slide" src="../assets/img/mods/minecraftsunkenskeletonsmod/screenshot_1.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											Implements the Sunken Skeleton from Minecraft Dungeons, adding a new underwater threat with multiple variants.
										</p>
									</div> <!-- Minecraft Sunken Skeletons -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Honey Slimes</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/honey-slimes" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Honey-Slime-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="A close image of a honey slime with the text Honey Slimes" class="slide" src="../assets/img/mods/minecrafthoneyslimesmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A set of honey slimes and crystallized honey blocks arranged neatly" class="slide" src="../assets/img/mods/minecrafthoneyslimesmod/screenshot_0.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											Adds a new neutral Honey Slime mob and honey block set to expand on flowering biomes.
										</p>
									</div> <!-- Minecraft Honey Slimes -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Cluckshrooms</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/cluckshrooms" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Cluckshroom-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="An icon of two mushroom chickens and the text Cluckshrooms" class="slide" src="../assets/img/mods/minecraftcluckshroomsmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="Two minecraft mushroom chickens standing in a mushroom field" class="slide" src="../assets/img/mods/minecraftcluckshroomsmod/screenshot_0.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											Implements the Cluckshroom from Minecraft Earth, creating a mob that balances the best of chickens and mooshrooms.
										</p>
									</div> <!-- Minecraft Cluckshrooms -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Muddy Pigs</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/muddy-pigs-mod" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Muddy-Pigs-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="An icon of a minecraft pig covered in mud with a tulip on its head and the text Muddy Pigs" class="slide" src="../assets/img/mods/minecraftmuddypigsmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A pen full of minecraft pigs covered in mud" class="slide" src="../assets/img/mods/minecraftmuddypigsmod/screenshot_0.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A pink minecraft pig covered in mud with a red tulip on its head" class="slide" src="../assets/img/mods/minecraftmuddypigsmod/pig_temperate.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A brown minecraft pig covered in mud with a pink tulip on its head" class="slide" src="../assets/img/mods/minecraftmuddypigsmod/pig_warm.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A beige minecraft pig covered in mud with an orange tulip on its head" class="slide" src="../assets/img/mods/minecraftmuddypigsmod/pig_cold.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											Inspired by Muddy Pigs from Minecraft Earth, extends pigs with new mechanics for bathing in mud and making a mess.
										</p>
									</div> <!-- Minecraft Muddy Pigs -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Mossy Llamas</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/mossy-llamas" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Mossy-Llamas-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="A close icon of a Minecraft llama covered in moss with the text Mossy Llamas" class="slide" src="../assets/img/mods/minecraftmossyllamasmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A screenshot of two Minecraft llamas covered in moss and pale moss respectively" class="slide" src="../assets/img/mods/minecraftmossyllamasmod/screenshot_0.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											A mod enabling tamed llamas to equip and wear moss and pale moss carpets in addition to wool carpets.
										</p>
									</div> <!-- Minecraft Mossy Llamas -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Bouldering Zombies</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/bouldering-zombies" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Bouldering-Zombie-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="An image of a bouldering zombie with the text Bouldering Zombies" class="slide" src="../assets/img/mods/minecraftboulderingzombiesmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A bouldering zombie standing in a field at night" class="slide" src="../assets/img/mods/minecraftboulderingzombiesmod/screenshot_0.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											Implements the Bouldering Zombie from Minecraft Earth, adding a new undead climbing threat to rival spiders.
										</p>
									</div> <!-- Minecraft Bouldering Zombies -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Frozen Zombies</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/frozen-zombies" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Frozen-Zombie-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="A close image of a frozen zombie with the text Frozen Zombies" class="slide" src="../assets/img/mods/minecraftfrozenzombiesmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A frozen zombie standing in the snow at night" class="slide" src="../assets/img/mods/minecraftfrozenzombiesmod/screenshot_0.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A frozen zombie standing in the snow at night" class="slide" src="../assets/img/mods/minecraftfrozenzombiesmod/screenshot_1.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											Implements the Frozen Zombie monster from Minecraft Dungeons, initiating deadly snowball fights in the night.
										</p>
									</div> <!-- Minecraft Frozen Zombies -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Jungle Zombies</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/jungle-zombies" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Jungle-Zombie-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="A close image of a jungle zombie with the text Jungle Zombies" class="slide" src="../assets/img/mods/minecraftjunglezombiesmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A jungle jungle standing in a jungle" class="slide" src="../assets/img/mods/minecraftjunglezombiesmod/screenshot_0.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											Implements the Jungle Zombie from Minecraft Dungeons, adding a toxic threat to jungles and a source of vines.
										</p>
									</div> <!-- Minecraft Jungle Zombies -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Lobber Zombies</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Fabric</div>
											<a href="https://modrinth.com/mod/lobber-zombies" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Lobber-Zombie-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="An image of a lobber zombie with the text Lobber Zombies" class="slide" src="../assets/img/mods/minecraftlobberzombiesmod/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A lobber zombie standing in a field at night" class="slide" src="../assets/img/mods/minecraftlobberzombiesmod/screenshot_0.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											Implements the Lobber Zombie from Minecraft Earth, introducing a zombie that doesn't need to be close to be dangerous.
										</p>
									</div> <!-- Minecraft Lobber Zombies -->
								</div>
							</TabPanel>
							<TabPanel value="minecraft-datapacks-tab">
								<div class="showcase-group">
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Mob Pouches: Pouchable Villagers</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Data Pack</div>
											<a href="https://modrinth.com/datapack/mob-pouches-pouchable-villagers" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Pouches-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="An icon of a custom pouch item for Minecraft with a Villager sticking out and the text Pouchable Villagers" class="slide" src="../assets/img/mods/minecraftdatapacks/mobpouchespouchablevillagers/cover.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											An example data pack for the Mob Pouches mod letting Villagers be pouched.
										</p>
									</div> <!-- Minecraft Data Pack: Mob Pouches - Pouchable Villagers -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2 style="font-size:14px">Data Driven Locator Bar Hiding: Show Carved Pumpkins</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Data Pack</div>
											<a href="https://modrinth.com/datapack/data-driven-locator-bar-hiding-show-carved-pumpkins" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Data-Driven-Locator-Bar-Hiding-Mod" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="An icon of a Minecraft's Steve character on a locator bar wearing a carved pumpkin on his head" class="slide" src="../assets/img/mods/minecraftdatapacks/datadrivenlocatorbarhidingshowcarvedpumpkins/cover.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											An example data pack for the Data Driven Locator Bar Hiding mod making players wearing pumpkins show up on the bar.
										</p>
									</div> <!-- Minecraft Data Pack: Data Driven Locator Bar Hiding - Show Carved Pumpkins -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Saplings to<br>Dead Bushes</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Data Pack</div>
											<a href="https://modrinth.com/datapack/saplings-to-dead-bushes" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Saplings-To-Dead-Bushes-Datapack" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="A diagram of a minecraft sapling going into a furnace and a dead bush coming out" class="slide" src="../assets/img/mods/minecraftdatapacks/saplingstodeadbushes/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A minecraft smelting screen showing a sapling as the input and a dead bush as the output" class="slide" src="../assets/img/mods/minecraftdatapacks/saplingstodeadbushes/screenshot_0.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											A recipe data pack for smelting Saplings into Dead Bushes.
										</p>
									</div> <!-- Minecraft Data Pack: Saplings to Dead Bushes -->
									<div class="medium-showcase minecraft-font minecraft-background">
										<h2>Bone Block Shortcut</h2>
										<div class="showcase-tags">
											<div class="showcase-tag">Minecraft</div>
											<div class="showcase-tag">Data Pack</div>
											<a href="https://modrinth.com/datapack/bone-block-shortcut" target="_blank" title="Modrinth">
												<ModrinthLogoIcon class="hover-filtered showcase-text-icon"/>
											</a>
											<a href="https://github.com/OfficePigeon/Bone-Block-Shortcut-Datapack" target="_blank" title="GitHub">
												<GitHubLogoIcon class="filtered showcase-text-icon"/>
											</a>
										</div>
										<div class="showcase-gallery">
											<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
												<swiper-slide>
													<img alt="A diagram of minecraft bones being crafted into a bone block" class="slide" src="../assets/img/mods/minecraftdatapacks/boneblockshortcut/cover.png">
												</swiper-slide>
												<swiper-slide>
													<img alt="A minecraft crafting screen showing three bones as input and a bone block as the output" class="slide" src="../assets/img/mods/minecraftdatapacks/boneblockshortcut/screenshot_0.png">
												</swiper-slide>
											</swiper>
										</div>
										<p class="showcase-description">
											A shortcut recipe data pack for crafting bone blocks directly from bones, skipping the bone meal step.
										</p>
									</div> <!-- Minecraft Data Pack: Bone Block Shortcut -->
								</div>
							</TabPanel>
						</TabPanels>
					</Tabs>
				</TabPanel>
				<TabPanel value="artwork-tab">
					<div class="showcase-group">
						<div class="art-showcase stripes-background">
							<h2>Content-Creator Social Media Emotes</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Illustration</div>
								<div class="showcase-tag">Animation</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/emote/showcase_dovewich.webp">
											<source type="image/gif" srcset="@/assets/img/art/emote/showcase_dovewich.gif">
											<img alt="A grid of cartoon emotes of the dovewich vtuber character" class="slide no-save-img" src="@/assets/img/art/emote/showcase_dovewich.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="../assets/img/art/emote/showcase_Venrir.webp">
											<source type="image/gif" srcset="../assets/img/art/emote/showcase_Venrir.gif">
											<img alt="A pair of cartoon emotes of the Venrir vtuber character" class="slide no-save-img" src="../assets/img/art/emote/showcase_Venrir.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<img alt="A pair of cartoon emotes of the AngelHunnyBunn vtuber character" class="slide no-save-img" src="@/assets/img/art/emote/showcase_AngelHunnyBunn.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A set of cartoon emotes of the eyesofpucci vtuber character" class="slide no-save-img" src="@/assets/img/art/emote/showcase_eyesofpucci.png">
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/emote/wave_eyesofpucci.gif">
											<source type="image/gif" srcset="@/assets/img/art/emote/wave_eyesofpucci.gif">
											<img alt="A cartoon emote of the eyesofpucci vtuber mascot" class="slide no-save-img" src="@/assets/img/art/emote/wave_eyesofpucci.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<img alt="A cartoon emote of the Kriber vtuber character" class="slide no-save-img" src="@/assets/img/art/emote/bleh_Kriber.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A cartoon emote of the SintheticSkull vtuber character" class="slide no-save-img" src="@/assets/img/art/emote/smash_SintheticSkull.png">
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/emote/showcase_SinnaVT.webp">
											<source type="image/gif" srcset="@/assets/img/art/emote/showcase_SinnaVT.gif">
											<img alt="A pair of cartoon emotes of the SinnaVT vtuber character" class="slide no-save-img" src="@/assets/img/art/emote/showcase_SinnaVT.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<img alt="A cartoon emote of the DajzaDj vtuber character" class="slide no-save-img" src="@/assets/img/art/emote/wifeless_DajzaDj.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A cartoon emote of the Beanie_Aviyum vtuber character" class="slide no-save-img" src="@/assets/img/art/emote/drinked_Beanie_Aviyum.png">
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/emote/fine_eri_nostalgae.webp">
											<source type="image/gif" srcset="@/assets/img/art/emote/fine_eri_nostalgae.gif">
											<img alt="A cartoon emote of the eri_nostalgae vtuber character" class="slide no-save-img" src="@/assets/img/art/emote/fine_eri_nostalgae.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<img alt="A cartoon emote of the Beanie_Birrd vtuber character" class="slide no-save-img" src="@/assets/img/art/emote/dead_Beanie_Birrd.png">
									</swiper-slide>
								</swiper>
							</div>
						</div> <!-- Content-Creator Social Media Emotes -->
						<div class="art-showcase minecraft-background">
							<h2 class="minecraft-font">Minecraft-Inspired<br>3D Creature Models</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">3D Modeling</div>
								<div class="showcase-tag">Pixel Art</div>
								<div class="showcase-tag">Media-Inspired</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_pigeon.gltf"
										              poster="/3d/minecraft_model/render_pigeon.png"
										              alt="A 3D model of a pigeon in the Minecraft style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_salarymander_winston.gltf"
										              poster="/3d/minecraft_model/render_salarymander_winston.png"
										              alt="A 3D model of a corgi with a saddle on its back and a slinky for a leg in the Minecraft style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_xstraycat.gltf"
										              poster="/3d/minecraft_model/render_xstraycat.png"
										              alt="A 3D model of a black cat with gold earrings and a large bow in the Minecraft style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_salarymander_blocko.gltf"
										              poster="/3d/minecraft_model/render_salarymander_blocko.png"
										              alt="A 3D model of an abstract blue character with a scarf in the Minecraft style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_piranha.gltf"
										              poster="/3d/minecraft_model/render_piranha.png"
										              alt="A 3D model of a piranha in the Minecraft style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_manul.gltf"
										              poster="/3d/minecraft_model/render_manul.png"
										              alt="A 3D model of a pallas's cat in the Minecraft style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_vexune_miku.gltf"
										              poster="/3d/minecraft_model/render_vexune_miku.png"
										              alt="A 3D model of a vex from Minecraft dressed like Hatsune Miku"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
								</swiper>
							</div>
						</div> <!-- Minecraft-Inspired 3D Creature Models -->
						<div class="art-showcase wave-background">
							<h2>Low-Poly<br>Character Models</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">3D Modeling</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/lowpoly_character/model_dovewich.gltf"
										              poster="/3d/lowpoly_character/render_dovewich.png"
										              alt="A 3D model of the dovewich vtuber character"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/lowpoly_character/model_soleil.gltf"
										              poster="/3d/lowpoly_character/render_soleil.png"
										              alt="A 3D model of a blue character with hair buns and a dotted outfit"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
								</swiper>
							</div>
						</div> <!-- Low-Poly Character Models -->
						<div class="art-showcase minecraft-background">
							<h2 class="minecraft-font">Minecraft Skins</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Pixel Art</div>
								<div class="showcase-tag">Media-Inspired</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<model-viewer class="slide"
										              alt="A minecraft skin of the dovewich vtuber character"
										              src="/3d/minecraft_skin/model_dovewich.gltf"
										              poster="/3d/minecraft_skin/render_dovewich.gif"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              alt="A minecraft skin of the mousewich vtuber character"
										              src="/3d/minecraft_skin/model_mousewich.gltf"
										              poster="/3d/minecraft_skin/render_mousewich.gif"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              alt="A minecraft skin of a cow girl with a chocolate milk theme"
										              src="/3d/minecraft_skin/model_beanie_birrd_chocolate_milk.gltf"
										              poster="/3d/minecraft_skin/render_beanie_birrd_chocolate_milk.gif"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              alt="A minecraft skin of a cow girl with a strawberry milk theme"
										              src="/3d/minecraft_skin/model_beanie_birrd_strawberry_milk.gltf"
										              poster="/3d/minecraft_skin/render_beanie_birrd_strawberry_milk.gif"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              alt="A minecraft skin of a boy in a long blue and gold coat"
										              src="/3d/minecraft_skin/model_sapphirenoble.gltf"
										              poster="/3d/minecraft_skin/render_sapphirenoble.gif"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              alt="A minecraft skin of the TyranoMaximum vtuber character"
										              src="/3d/minecraft_skin/model_tyranomaximum.gltf"
										              poster="/3d/minecraft_skin/render_tyranomaximum.gif"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              alt="A minecraft skin of a girl with purple hair in a torn dark cloak"
										              src="/3d/minecraft_skin/model_xstraycat.gltf"
										              poster="/3d/minecraft_skin/render_xstraycat.gif"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              alt="A minecraft skin of a blue character with hair buns and a dotted outfit"
										              src="/3d/minecraft_skin/model_haven_smp_soleil.gltf"
										              poster="/3d/minecraft_skin/render_haven_smp_soleil.gif"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              alt="A minecraft skin of a scarred red character in circus attire"
										              src="/3d/minecraft_skin/model_haven_smp_ferris.gltf"
										              poster="/3d/minecraft_skin/render_haven_smp_ferris.gif"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              alt="A minecraft skin of a humanoid warden character"
										              src="/3d/minecraft_skin/model_ryft_smp_gubby.gltf"
										              poster="/3d/minecraft_skin/render_ryft_smp_gubby.gif"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              alt="A minecraft skin of a humanoid ancient guardian character"
										              src="/3d/minecraft_skin/model_ryft_smp_eldora.gltf"
										              poster="/3d/minecraft_skin/render_ryft_smp_eldora.gif"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              alt="A minecraft skin of the Coven Amaris vtuber character"
										              src="/3d/minecraft_skin/model_covenamaris.gltf"
										              poster="/3d/minecraft_skin/render_covenamaris.gif"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
								</swiper>
							</div>
						</div> <!-- Minecraft Skins -->
						<div class="art-showcase chain-background">
							<h2>Babbling Character Talk Sprites</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Illustration</div>
								<div class="showcase-tag">Animation</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/awawa/awawa_dovewich.webp">
											<source type="image/gif" srcset="@/assets/img/art/awawa/awawa_dovewich.gif">
											<img alt="A cartoon animation of the dovewich vtuber babbling" class="slide no-save-img" src="@/assets/img/art/awawa/awawa_dovewich.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/awawa/awawa_kerriri.webp">
											<source type="image/gif" srcset="@/assets/img/art/awawa/awawa_kerriri.gif">
											<img alt="A cartoon animation of the kerriri vtuber babbling" class="slide no-save-img" src="@/assets/img/art/awawa/awawa_kerriri.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/awawa/awawa_Venrir.webp">
											<source type="image/gif" srcset="@/assets/img/art/awawa/awawa_Venrir.gif">
											<img alt="A cartoon animation of the Venrir vtuber babbling" class="slide no-save-img" src="@/assets/img/art/awawa/awawa_Venrir.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/awawa/awawa_Sinner_Sister.webp">
											<source type="image/gif" srcset="@/assets/img/art/awawa/awawa_Sinner_Sister.gif">
											<img alt="A cartoon animation of the Sinner_Sister vtuber babbling" class="slide no-save-img" src="@/assets/img/art/awawa/awawa_Sinner_Sister.png">
										</picture>
									</swiper-slide>
								</swiper>
							</div>
						</div> <!-- Awawa Reactives -->
						<div class="art-showcase dot-grid-background">
							<h2 class="pokemon-font" style="font-size:16px">Pokemon-Inspired Sprites</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Pixel Art</div>
								<div class="showcase-tag">Media-Inspired</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<img alt="A pixel art rendition of the dovewich vtuber character in the pokemon style" class="slide no-save-img" src="@/assets/img/art/pokemon/pokemon_dovewich.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A pixel art rendition of a character in a vintage dress in the pokemon style" class="slide no-save-img" src="@/assets/img/art/pokemon/pokemon_cheri_cerise.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A pixel art rendition of a brown cat wearing a sporty outfit in the pokemon style" class="slide no-save-img" src="@/assets/img/art/pokemon/pokemon_madkiska.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A pixel art rendition of an energetic character in the pokemon style" class="slide no-save-img" src="@/assets/img/art/pokemon/pokemon_sapphirenoble.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A pixel art rendition of a character in a futuristic outfit with four arms in the pokemon style" class="slide no-save-img" src="@/assets/img/art/pokemon/pokemon_kajitu.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A pixel art rendition of a character in a nurse uniform in the pokemon style" class="slide no-save-img" src="@/assets/img/art/pokemon/pokemon_hazelch98.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A pixel art rendition of a cool young man in the pokemon style" class="slide no-save-img" src="@/assets/img/art/pokemon/pokemon_miloupshur.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A pixel art rendition of the SintheticSkull vtuber character in the pokemon style" class="slide no-save-img" src="@/assets/img/art/pokemon/pokemon_sintheticskull.png">
									</swiper-slide>
									<swiper-slide>
										<img alt="A pixel art rendition of the Coven Amaris vtuber character in the pokemon style" class="slide no-save-img" src="@/assets/img/art/pokemon/pokemon_covenamaris.png">
									</swiper-slide>
								</swiper>
							</div>
						</div> <!-- Pokemon Sprites -->
						<div class="art-showcase dots-background">
							<h2 class="fot-seurat-pro-b-font">Animal Crossing-Inspired<br>Character Model</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">3D Modeling</div>
								<div class="showcase-tag">Media-Inspired</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/misc_model/model_animal_crossing_pigeon.glb"
										              poster="/3d/misc_model/model_animal_crossing_pigeon.png"
										              alt="A 3D model of a pigeon villager in the Animal Crossing style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
								</swiper>
							</div>
						</div> <!-- Animal Crossing-Inspired Character Model -->
						<div class="art-showcase mosaic-background">
							<h2 class="crimson-pro-font">Helltaker-Inspired<br>Dancing Sprites</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Illustration</div>
								<div class="showcase-tag">Animation</div>
								<div class="showcase-tag">Media-Inspired</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/helltaker/helltaker_dovewich.webp">
											<source type="image/gif" srcset="@/assets/img/art/helltaker/helltaker_dovewich.gif">
											<img alt="A helltaker dancing animation of the dovewich vtuber character" class="slide no-save-img" src="@/assets/img/art/helltaker/helltaker_dovewich.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/helltaker/helltaker_RinaPumpkin.webp">
											<source type="image/gif" srcset="@/assets/img/art/helltaker/helltaker_RinaPumpkin.gif">
											<img alt="A helltaker dancing animation of the RinaPumpkin vtuber character" class="slide no-save-img" src="@/assets/img/art/helltaker/helltaker_RinaPumpkin.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/helltaker/helltaker_Cwstal.webp">
											<source type="image/gif" srcset="@/assets/img/art/helltaker/helltaker_Cwstal.gif">
											<img alt="A helltaker dancing animation of the Cwstal vtuber character" class="slide no-save-img" src="@/assets/img/art/helltaker/helltaker_Cwstal.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/helltaker/helltaker_LilineraCh.webp">
											<source type="image/gif" srcset="@/assets/img/art/helltaker/helltaker_LilineraCh.gif">
											<img alt="A helltaker dancing animation of the LilineraCh vtuber character" class="slide no-save-img" src="@/assets/img/art/helltaker/helltaker_LilineraCh.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/helltaker/helltaker_Beanie_Birrd.webp">
											<source type="image/gif" srcset="@/assets/img/art/helltaker/helltaker_Beanie_Birrd.gif">
											<img alt="A helltaker dancing animation of the Beanie_Birrd vtuber character" class="slide no-save-img" src="@/assets/img/art/helltaker/helltaker_Beanie_Birrd.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/helltaker/helltaker_ArchieBird.webp">
											<source type="image/gif" srcset="@/assets/img/art/helltaker/helltaker_ArchieBird.gif">
											<img alt="A helltaker dancing animation of the ArchieBird vtuber character" class="slide no-save-img" src="@/assets/img/art/helltaker/helltaker_ArchieBird.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/helltaker/helltaker_ych.webp">
											<source type="image/gif" srcset="@/assets/img/art/helltaker/helltaker_ych.gif">
											<img alt="A helltaker dancing animation of a generic gray character" class="slide no-save-img" src="@/assets/img/art/helltaker/helltaker_ych.png">
										</picture>
									</swiper-slide>
								</swiper>
							</div>
						</div> <!-- Helltaker-Inspired Dancing Sprites -->
						<div class="art-showcase check-grid-background">
							<h2 class="futura-heavy-font">Katamari-Inspired<br>Character Models</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">3D Modeling</div>
								<div class="showcase-tag">Media-Inspired</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/misc_model/model_katamari_dovewich.gltf"
										              poster="/3d/misc_model/render_katamari_dovewich.png"
										              alt="A 3D model of the a cousin character from the Katamari series designed to look like the dovewich vtuber character"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/misc_model/model_prince.gltf"
										              poster="/3d/misc_model/render_prince.png"
										              alt="A 3D model of the Prince character from the Katamari series"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
								</swiper>
							</div>
						</div> <!-- Katamari-Inspired Character Model -->
						<div class="art-showcase mesh-background">
							<h2 class="ibm-3270-font">Lethal Company-Inspired Dancing Sprites</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Illustration</div>
								<div class="showcase-tag">Animation</div>
								<div class="showcase-tag">Media-Inspired</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/lethalcompany/lethalcompany_dovewich.webp">
											<source type="image/gif" srcset="@/assets/img/art/lethalcompany/lethalcompany_dovewich.gif">
											<img alt="A lethal company dancing animation of the dovewich vtuber character" class="slide no-save-img" src="@/assets/img/art/lethalcompany/lethalcompany_dovewich.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/lethalcompany/lethalcompany_dahliastarbright.webp">
											<source type="image/gif" srcset="@/assets/img/art/lethalcompany/lethalcompany_dahliastarbright.gif">
											<img alt="A lethal company dancing animation of the DahliaStarbright vtuber character" class="slide no-save-img" src="@/assets/img/art/lethalcompany/lethalcompany_dahliastarbright.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/lethalcompany/lethalcompany_qrissybugg.webp">
											<source type="image/gif" srcset="@/assets/img/art/lethalcompany/lethalcompany_qrissybugg.gif">
											<img alt="A lethal company dancing animation of the QrissyBugg vtuber character" class="slide no-save-img" src="@/assets/img/art/lethalcompany/lethalcompany_qrissybugg.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/lethalcompany/lethalcompanY_atlasaureus.webp">
											<source type="image/gif" srcset="@/assets/img/art/lethalcompany/lethalcompanY_atlasaureus.gif">
											<img alt="A lethal company dancing animation of the Atlas Aureus vtuber character" class="slide no-save-img" src="@/assets/img/art/lethalcompany/lethalcompanY_atlasaureus.png">
										</picture>
									</swiper-slide>
								</swiper>
							</div>
						</div> <!-- Lethal Company-Inspired Dancing Sprites -->
						<div class="art-showcase ridge-background">
							<h2>Character Talk Sprites</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Illustration</div>
								<div class="showcase-tag">Animation</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/huggin/huggin_dovewich.webp">
											<source type="image/gif" srcset="@/assets/img/art/huggin/huggin_dovewich.gif">
											<img alt="A cartoon drawing of the dovewich vtuber character hugging a pigeon" class="slide no-save-img" src="@/assets/img/art/huggin/huggin_dovewich.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/huggin/huggin_AngelHunnyBunn.webp">
											<source type="image/gif" srcset="@/assets/img/art/huggin/huggin_AngelHunnyBunn.gif">
											<img alt="A cartoon drawing of the AngelHunnyBunn vtuber character hugging a pink bat" class="slide no-save-img" src="@/assets/img/art/huggin/huggin_AngelHunnyBunn.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/huggin/huggin_SintheticSkull.webp">
											<source type="image/gif" srcset="@/assets/img/art/huggin/huggin_SintheticSkull.gif">
											<img alt="A cartoon drawing of the SintheticSkull vtuber character hugging a wolf" class="slide no-save-img" src="@/assets/img/art/huggin/huggin_SintheticSkull.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/huggin/huggin_Beanie_Birrd2.webp">
											<source type="image/gif" srcset="@/assets/img/art/huggin/huggin_Beanie_Birrd2.gif">
											<img alt="A cartoon drawing of the BeanieAviyum vtuber character hugging a cow" class="slide no-save-img" src="@/assets/img/art/huggin/huggin_Beanie_Birrd2.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/huggin/huggin_Beanie_Birrd.webp">
											<source type="image/gif" srcset="@/assets/img/art/huggin/huggin_Beanie_Birrd.gif">
											<img alt="A cartoon drawing of the Beanie_Birrd vtuber character hugging a duck" class="slide no-save-img" src="@/assets/img/art/huggin/huggin_Beanie_Birrd.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/huggin/huggin_CovenAmaris.webp">
											<source type="image/gif" srcset="@/assets/img/art/huggin/huggin_CovenAmaris.gif">
											<img alt="A cartoon drawing of the Coven Amaris vtuber character hugging a fox soul" class="slide no-save-img" src="@/assets/img/art/huggin/huggin_CovenAmaris.png">
										</picture>
									</swiper-slide>
								</swiper>
							</div>
						</div> <!-- Huggin' Reactives -->
						<div class="art-showcase check-stripe-background">
							<h2>Character Animation</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Illustration</div>
								<div class="showcase-tag">Animation</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/artfight/kriber_flux.webp">
											<source type="image/gif" srcset="@/assets/img/art/artfight/kriber_flux.gif">
											<img alt="A happy elf swaying back and forth in a bubbling cauldron" class="slide no-save-img" src="@/assets/img/art/artfight/kriber_flux.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/artfight/kriber_cathode.webp">
											<source type="image/gif" srcset="@/assets/img/art/artfight/kriber_cathode.gif">
											<img alt="A tv static character stimming with its hands" class="slide no-save-img" src="@/assets/img/art/artfight/kriber_cathode.png">
										</picture>
									</swiper-slide>
								</swiper>
							</div>
						</div> <!-- Character Animation -->
						<div class="art-showcase circles-background">
							<h2>Fluffy Talk Sprites</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">Illustration</div>
								<div class="showcase-tag">Animation</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/floofy/floofy_dovewich.webp">
											<source type="image/gif" srcset="@/assets/img/art/floofy/floofy_dovewich.gif">
											<img alt="A cartoon drawing of the dovewich vtuber character in a fluffy pigeon outfit" class="slide no-save-img" src="@/assets/img/art/floofy/floofy_dovewich.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/floofy/floofy_maofall.webp">
											<source type="image/gif" srcset="@/assets/img/art/floofy/floofy_maofall.gif">
											<img alt="A cartoon drawing of the maofall vtuber character in a fluffy bunny outfit" class="slide no-save-img" src="@/assets/img/art/floofy/floofy_maofall.png">
										</picture>
									</swiper-slide>
									<swiper-slide>
										<picture>
											<source type="image/webp" srcset="@/assets/img/art/floofy/floofy_amorettie.webp">
											<source type="image/gif" srcset="@/assets/img/art/floofy/floofy_amorettie.gif">
											<img alt="A cartoon drawing of the amoretti vtuber character in a fluffy bunny outfit" class="slide no-save-img" src="@/assets/img/art/floofy/floofy_amorettie.png">
										</picture>
									</swiper-slide>
								</swiper>
							</div>
						</div> <!-- Floofy Reactives -->
						<div class="art-showcase minecraft-background">
							<h2 class="minecraft-font" style="font-size:18px">Minecraft-Inspired<br>Legend of Zelda Koroks</h2>
							<div class="showcase-tags">
								<div class="showcase-tag">3D Modeling</div>
								<div class="showcase-tag">Pixel Art</div>
								<div class="showcase-tag">Media-Inspired</div>
							</div>
							<div class="showcase-gallery">
								<swiper :cssMode="true" :loop="true" :navigation="true" :pagination="pagination" :modules="modules" class="mySwiper">
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_korok1.gltf"
										              poster="/3d/minecraft_model/render_korok1.png"
										              alt="A 3D model of a Korok from the Legend of Zelda series in the Minecraft style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_korok2.gltf"
										              poster="/3d/minecraft_model/render_korok2.png"
										              alt="A 3D model of a Korok from the Legend of Zelda series in the Minecraft style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_korok3.gltf"
										              poster="/3d/minecraft_model/render_korok3.png"
										              alt="A 3D model of a Korok from the Legend of Zelda series in the Minecraft style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_korok4.gltf"
										              poster="/3d/minecraft_model/render_korok4.png"
										              alt="A 3D model of a Korok from the Legend of Zelda series in the Minecraft style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_korok5.gltf"
										              poster="/3d/minecraft_model/render_korok5.png"
										              alt="A 3D model of a Korok from the Legend of Zelda series in the Minecraft style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_korok6.gltf"
										              poster="/3d/minecraft_model/render_korok6.png"
										              alt="A 3D model of a Korok from the Legend of Zelda series in the Minecraft style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_korok7.gltf"
										              poster="/3d/minecraft_model/render_korok7.png"
										              alt="A 3D model of a Korok from the Legend of Zelda series in the Minecraft style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_korok8.gltf"
										              poster="/3d/minecraft_model/render_korok8.png"
										              alt="A 3D model of a Korok from the Legend of Zelda series in the Minecraft style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
									<swiper-slide>
										<model-viewer class="slide"
										              src="/3d/minecraft_model/model_korok9.gltf"
										              poster="/3d/minecraft_model/render_korok9.png"
										              alt="A 3D model of a Korok from the Legend of Zelda series in the Minecraft style"
										              camera-controls touch-action="pan-y"/>
									</swiper-slide>
								</swiper>
							</div>
						</div> <!-- Minecraft-Inspired Legend of Zelda -->
					</div>
				</TabPanel>
			</TabPanels>
		</Tabs>
	</div>
</template>