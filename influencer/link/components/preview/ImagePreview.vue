<template>
	<div v-if="block.visibleYn === 'Y'" class="image-preview-comp" :style="themeVars">
		<button class="content-box" :class="`style-${designData.blockBtnStyle}`">
			<img
				:src="block.imgUrl"
				alt="Link Thumbnail"
				@error="e => (e.target.src = '/images/png/no-data.png')"
			/>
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
		'--border-radius': d.blockBtnStyle === '03' ? '30px' : d.blockBtnStyle === '02' ? '0' : '12px',
	} as Record<string, string>;
});
</script>

<style scoped lang="scss">
.image-preview-comp {
	margin-bottom: 24px;
	.content-box {
		width: 100%;
		height: 250px;
		border-radius: var(--border-radius);
		box-shadow:
			0 6px 10px 0 rgba(0, 0, 0, 0.08),
			0 10px 24px 0 rgba(0, 0, 0, 0.1);
		box-sizing: border-box;
		border: 0;
		img {
			width: 100%;
			height: 100%;
			object-fit: cover;
			border-radius: var(--border-radius);
		}
	}
}
</style>
