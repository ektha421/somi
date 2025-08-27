<template>
	<div v-if="block.visibleYn === 'Y'" class="text-preview-comp" :style="themeVars">
		<div class="text">{{ block.text }}</div>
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
		'--block-word-color': d.blockWordColor || '#000000',
		'--text-align':
			props.block.textAlign === 'C' ? 'center' : props.block.textAlign === 'R' ? 'right' : 'left',
	} as Record<string, string>;
});
</script>

<style scoped lang="scss">
.text-preview-comp {
	margin-bottom: 24px;
	.text {
		padding: 12px 16px;
		box-sizing: border-box;
		word-break: keep-all;
		font: var(--typo-title-md);
		color: var(--block-word-color);
		text-align: var(--text-align);
	}
}
</style>
