<template>
	<div v-if="block.visibleYn === 'Y'" class="inquiry-preview-comp" :style="themeVars">
		<!-- '02'는 핸드폰 프레임 하단 고정이라 MultiLinkPreview.vue 에 있음 -->
		<!-- '03'는 topBar에 있어야해서 PreviewContnets.vue 에 있음 -->
		<button v-if="block.inquiryBtnPstn.includes('01')" class="btn-01">
			{{ block.btnWord }}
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
		'--btn-color': d.btnColor || '#000000',
		'--btn-word-color': d.btnWordColor || '#ffffff',
		'--border-radius': d.blockBtnStyle === '03' ? '30px' : d.blockBtnStyle === '02' ? '0' : '12px',
	} as Record<string, string>;
});
</script>

<style scoped lang="scss">
.inquiry-preview-comp {
	margin-bottom: 24px;
	button {
		display: flex;
		width: 100%;
		height: 64px;
		padding: 0 var(--spacing-16, 16px);
		justify-content: center;
		align-items: center;
		align-self: stretch;
		border-radius: var(--spacing-12, 12px);
		background: var(--btn-color);
		border: 0;
		/* boxshadow/level2 */
		box-shadow:
			0 6px 10px 0 rgba(0, 0, 0, 0.08),
			0 10px 24px 0 rgba(0, 0, 0, 0.1);
		color: var(--btn-word-color);
		font: var(--typo-title-md-bold);
		&.btn-03 {
			position: absolute;
			bottom: 30px;
		}
	}
}
</style>
