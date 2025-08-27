<template>
	<div v-if="block.visibleYn === 'Y'" class="link-preview-comp" :style="themeVars">
		<button v-if="block.linkStyle === '01'" class="link-box" :class="`style-${block.linkStyle}`">
			<div class="img-box">
				<img
					:src="block.imgUrl"
					alt="Link Thumbnail"
					@error="e => (e.target.src = '/images/png/no-data.png')"
				/>
			</div>
			<div class="text-box">
				<h3 class="title">{{ block.titl }}</h3>
			</div>
		</button>
		<button
			v-else-if="block.linkStyle === '02'"
			class="link-box"
			:class="`style-${block.linkStyle}`"
		>
			<div class="img-box">
				<img
					:src="block.imgUrl"
					alt="Link Thumbnail"
					@error="e => (e.target.src = '/images/png/no-data.png')"
				/>
			</div>
			<div class="text-box">
				<h3 class="title">{{ block.titl }}</h3>
			</div>
		</button>
		<button
			v-else-if="block.linkStyle === '03'"
			class="link-box"
			:class="`style-${block.linkStyle}`"
		>
			<div class="text-box">
				<h3 class="title">{{ block.titl }}</h3>
			</div>
		</button>
	</div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
const { designData } = storeToRefs(useLinkStore());

defineProps({
	block: {
		type: Object,
		required: true,
	},
});

/** 디자인 타입별 CSS 변수 */
const themeVars = computed(() => {
	const d = designData.value;
	return {
		'--block-color': d.blockColor || '#FFFFFF',
		'--block-word-color': d.blockWordColor || '#000000',
		'--border-radius': d.blockBtnStyle === '03' ? '30px' : d.blockBtnStyle === '02' ? '0' : '12px',
		'--img-radius': d.blockBtnStyle === '03' ? '16px' : d.blockBtnStyle === '02' ? '0' : '4px',
	} as Record<string, string>;
});
</script>

<style scoped lang="scss">
.link-preview-comp {
	margin-bottom: 24px;
	.link-box {
		display: block;
		width: 100%;
		border-radius: var(--border-radius);
		background: var(--block-color);
		box-shadow:
			0 6px 10px 0 rgba(0, 0, 0, 0.08),
			0 10px 24px 0 rgba(0, 0, 0, 0.1);
		box-sizing: border-box;
		border: 0;
		.title {
			color: var(--block-word-color);
			font: var(--typo-body-lg);
			word-break: keep-all;
		}
		&.style-01 {
			display: flex;
			align-items: center;
			padding: 12px;
			.img-box {
				img {
					width: 60px;
					height: 60px;
					object-fit: cover;
					border-radius: var(--img-radius);
				}
			}
			.text-box {
				padding-left: 12px;
				box-sizing: border-box;
			}
		}
		&.style-02 {
			.img-box {
				height: 250px;
				img {
					width: 100%;
					height: 100%;
					object-fit: cover;
					border-radius: var(--border-radius) var(--border-radius) 0 0;
				}
			}
			.text-box {
				min-height: 56px;
				padding: 16px;
				box-sizing: border-box;
			}
		}
		&.style-03 {
			.text-box {
				display: flex;
				align-items: center;
				padding: 16px 12px;
				box-sizing: border-box;
			}
		}
	}
}
</style>
