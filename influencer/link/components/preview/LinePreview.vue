<template>
	<div v-if="block.visibleYn === 'Y'" class="line-preview-comp" :style="themeVars">
		<div :class="`line-${block.lineStyle}`"></div>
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
		'--line-color': d.lineColor || '#000000',
	} as Record<string, string>;
});
</script>

<style scoped lang="scss">
.line-preview-comp {
	margin-bottom: 24px;
	.line-01 {
		width: 100%;
		height: 38px;
	}
	.line-02 {
		width: 85%;
		height: 1px;
		margin: 40px auto;
		border-bottom: 1px solid var(--line-color);
	}
	.line-03 {
		width: 85%;
		height: 3px;
		margin: 40px auto;
		border: 1px double var(--line-color);
		border-right: 0;
		border-left: 0;
	}
	.line-04 {
		width: 85%;
		height: 1px;
		margin: 40px auto;
		border-bottom: 1px dashed var(--line-color);
	}
	/* 물결선: SVG 타일을 가로로 반복 */
	.line-05 {
		position: relative;
		width: 85%;
		margin: 40px auto;
		height: 10px; /* 파형 위치 잡는 용도 */
	}

	.line-05::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: 4px; /* 물결 위치 조정 */
		height: 8px; /* 물결 높이 줄임 */
		background-color: var(--line-color);

		/* ✅ SVG를 마스크로 써서 파형만 보이게 */
		-webkit-mask-image: url("data:image/svg+xml;utf8,\
<svg xmlns='http://www.w3.org/2000/svg' width='20' height='8' viewBox='0 0 20 8'>\
  <path d='M0 4 C2.5 0, 7.5 0, 10 4 S17.5 8, 20 4' \
        fill='none' stroke='black' stroke-width='1' stroke-linecap='round'/>\
</svg>");
		-webkit-mask-repeat: repeat-x;
		-webkit-mask-size: 20px 8px;
		-webkit-mask-position: left bottom;

		mask-image: url("data:image/svg+xml;utf8,\
<svg xmlns='http://www.w3.org/2000/svg' width='20' height='8' viewBox='0 0 20 8'>\
  <path d='M0 4 C2.5 0, 7.5 0, 10 4 S17.5 8, 20 4' \
        fill='none' stroke='black' stroke-width='1' stroke-linecap='round'/>\
</svg>");
		mask-repeat: repeat-x;
		mask-size: 20px 8px;
		mask-position: left bottom;
	}
}
</style>
