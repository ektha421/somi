<template>
	<div v-if="block.visibleYn === 'Y'" class="map-preview-comp" :style="themeVars">
		<div class="content-box">
			<div class="title">{{ block.dscr }}</div>
			<ClientOnly>
				<div class="map-wrapper">
					<div
						ref="mapEl"
						style="
							width: 100%;
							height: 200px;
							border-radius: 12px;
							background: var(--color-layer-overlay-01, rgba(0, 0, 0, 0.44));
						"
					/>
					<a
						v-if="block.mapLinkUrl"
						class="map-action-btn"
						:href="block.mapLinkUrl"
						target="_blank"
						rel="noreferrer"
					>
						상세 보기
					</a>
				</div>
			</ClientOnly>
			<div class="address">
				{{ block.addr }}
				<div v-if="block.dtlAddr">{{ block.dtlAddr }}</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';

// Debounce function
const debounce = (fn: Function, delay: number) => {
	let timeoutId: ReturnType<typeof setTimeout>;
	return function (...args: any[]) {
		clearTimeout(timeoutId);
		timeoutId = setTimeout(() => fn(...args), delay);
	};
};

const { designData } = storeToRefs(useLinkStore());
const props = defineProps<{ block: any }>();
const { loadMaps } = useKakaoSdk();

const mapEl = ref<HTMLElement | null>(null);
let map: any;
let geocoder: any;
let marker: any;

const themeVars = computed(() => {
	const d = designData.value;
	return {
		'--block-color': d.blockColor || '#FFFFFF',
		'--block-word-color': d.blockWordColor || '#000000',
		'--border-radius': d.blockBtnStyle === '03' ? '30px' : d.blockBtnStyle === '02' ? '0' : '12px',
	} as Record<string, string>;
});

/** 주소 → 좌표로 지도/마커 세팅 */
async function renderMapByAddress(addr: string) {
	if (!addr || !mapEl.value) return;
	await loadMaps();
	const kakao = (window as any).kakao;

	// 1) 최초 1회 구성
	if (!map) {
		map = new kakao.maps.Map(mapEl.value, {
			center: new kakao.maps.LatLng(37.566826, 126.9786567),
			level: 3,
		});
		geocoder = new kakao.maps.services.Geocoder();
	}

	// 2) 지오코딩 → 마커/인포윈도우
	geocoder.addressSearch(addr, (results: any[], status: string) => {
		if (status !== kakao.maps.services.Status.OK || !results[0]) {
			return;
		}
		const { x, y } = results[0];
		const pos = new kakao.maps.LatLng(y, x);
		map.setCenter(pos);

		if (!marker) marker = new kakao.maps.Marker({ map });
		marker.setPosition(pos);
	});
}

const debouncedRenderMap = debounce(renderMapByAddress, 400);

onMounted(async () => {
	await nextTick();
	let tries = 0;
	while (!mapEl.value && tries < 10) {
		await new Promise(r => setTimeout(r, 50));
		tries++;
	}
	debouncedRenderMap(props.block.addr);
});

// 주소/상세가 바뀌면 다시 그림
watch(
	() => [props.block.addr, props.block.dtlAddr, props.block.mapLinkUrl],
	() => {
		debouncedRenderMap(props.block.addr);
	},
);
</script>

<style lang="scss" scoped>
.map-preview-comp {
	.content-box {
		padding: 16px 20px;
		box-sizing: border-box;
		border-radius: var(--border-radius);
		background: var(--block-color);
		box-shadow:
			0 6px 10px 0 rgba(0, 0, 0, 0.08),
			0 10px 24px 0 rgba(0, 0, 0, 0.1);
		box-sizing: border-box;
		.title {
			color: var(--block-word-color);
			font: var(--typo-title-md-bold);
			margin-bottom: 16px;
			text-align: center;
			word-break: keep-all;
		}
		.address {
			margin-top: 16px;
			color: var(--block-word-color);
			font: var(--typo-body-lg);
			text-align: left;
			word-break: keep-all;
		}
		.map-wrapper {
			position: relative;
			.map-action-btn {
				position: absolute;
				top: 12px;
				left: 12px;
				z-index: 10; /* 지도 위로 */
				display: inline-block;
				padding: 6px 10px;
				border-radius: 8px;
				background: #111;
				color: #fff;
				font: var(--typo-label-md);
				text-decoration: none;
				box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
				opacity: 0.95;
				transition:
					transform 0.08s ease,
					opacity 0.2s ease;
				&:hover {
					opacity: 1;
				}
				&:active {
					transform: translateY(1px);
				}
			}
		}
	}
}
</style>
