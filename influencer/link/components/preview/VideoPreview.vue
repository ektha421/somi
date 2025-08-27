<template>
	<div v-if="block.visibleYn === 'Y'" class="video-preview-comp" :style="themeVars">
		<!-- YouTube: 자동재생(무음) -->
		<iframe
			v-if="provider === 'youtube'"
			:key="iframeKey"
			:src="youtubeSrc"
			title="YouTube video player"
			frameborder="0"
			allow="picture-in-picture; fullscreen"
			allowfullscreen
			playsinline
			loading="lazy"
		></iframe>

		<!-- TikTok: 임베드 예시(자동재생 불가, 스크립트 필요) -->
		<div v-else-if="provider === 'tiktok'">
			<blockquote
				class="tiktok-embed"
				:cite="block.videoUrl"
				:data-video-id="tiktokId"
				style="max-width: 605px; min-width: 325px"
			>
				<section></section>
			</blockquote>
			<!-- 페이지에서 한 번만 로드하는 것을 권장 -->
			<!-- <script async src="https://www.tiktok.com/embed.js"></script> -->
		</div>

		<!-- 기타: 링크로 대체 -->
		<a v-else :href="block.videoUrl" target="_blank" rel="noopener">영상을 보려면 클릭</a>
	</div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
const { designData } = storeToRefs(useLinkStore());

const props = defineProps({
	block: {
		type: Object,
		required: true,
	},
});

/** 디자인 타입별 CSS 변수 */
const themeVars = computed(() => {
	const d = designData.value;
	return {
		'--border-radius': d.blockBtnStyle === '03' ? '30px' : d.blockBtnStyle === '02' ? '0' : '12px',
	} as Record<string, string>;
});

// 제공자 판별 + ID 추출
const provider = computed<'youtube' | 'tiktok' | null>(() => {
	const u = props.block.videoUrl ?? '';
	if (/youtu\.be|youtube\.com/i.test(u)) return 'youtube';
	if (/tiktok\.com/i.test(u)) return 'tiktok';
	return null;
});

const youTubeId = computed(() => {
	if (provider.value !== 'youtube') return '';
	const u = props.block.videoUrl;
	// https://youtu.be/ID
	let m = u.match(/youtu\.be\/([A-Za-z0-9_-]{6,})/);
	if (m) return m[1];
	// https://www.youtube.com/watch?v=ID
	m = u.match(/[?&]v=([A-Za-z0-9_-]{6,})/);
	if (m) return m[1];
	// shorts / embed
	m = u.match(/\/shorts\/([A-Za-z0-9_-]{6,})/) || u.match(/\/embed\/([A-Za-z0-9_-]{6,})/);
	return m ? m[1] : '';
});

const tiktokId = computed(() => {
	if (provider.value !== 'tiktok') return '';
	// .../video/1234567890
	const m = props.block.videoUrl.match(/\/video\/(\d+)/);
	return m ? m[1] : '';
});

// SSR 대비 origin
const origin = typeof window !== 'undefined' ? window.location.origin : '';

// 자동재생: 브라우저 정책상 **무음(mute=1)** 필요
const youtubeSrc = computed(() => {
	if (!youTubeId.value) return '';
	const base = `https://www.youtube.com/embed/${youTubeId.value}`;
	const qs = new URLSearchParams({
		mute: '1',
		playsinline: '1',
		rel: '0',
		modestbranding: '1',
		enablejsapi: '1',
		origin,
	});
	return `${base}?${qs.toString()}`;
});

// url 변경 시 iframe 강제 리로드
const iframeKey = ref(0);
watch(
	() => props.block.videoUrl,
	() => iframeKey.value++,
	{ immediate: true },
);
</script>

<style scoped lang="scss">
.video-preview-comp {
	width: 100%;
	/* 16:9 비율 박스 */
	aspect-ratio: 16 / 9;
	background: #000;
	border-radius: 12px;
	overflow: hidden;
	iframe {
		width: 100%;
		height: 100%;
		display: block;
	}
}
</style>
