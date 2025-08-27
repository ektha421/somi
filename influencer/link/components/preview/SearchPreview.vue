<template>
	<div v-if="block.visibleYn === 'Y'" class="search-preview-comp" :style="themeVars">
		<div class="search-bar" role="search" aria-label="검색(프리뷰)">
			<input class="search-input" value="검색" readonly tabindex="-1" aria-readonly="true" />
			<span class="search-icon" aria-hidden="true">
				<img src="/images/svg/search-outlined.svg" alt="" />
			</span>
		</div>
	</div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
const { designData } = storeToRefs(useLinkStore());

defineProps<{ block: any }>();

/** 디자인 타입별 CSS 변수 */
const themeVars = computed(() => {
	const d = designData.value;
	return {
		'--border-radius': d.blockBtnStyle === '03' ? '30px' : d.blockBtnStyle === '02' ? '0' : '12px',
	} as Record<string, string>;
});
</script>

<style scoped lang="scss">
.search-preview-comp {
	width: 100%;
	cursor: pointer;
}

/* 검색바 래퍼 */
.search-bar {
	width: 100%;
	height: 44px;
	display: flex;
	align-items: center;
	gap: 10px;
	padding: 0 14px 0 16px;
	background: #fff;
	border-radius: var(--border-radius);
	box-shadow:
		0 6px 10px 0 rgba(0, 0, 0, 0.08),
		0 10px 24px 0 rgba(0, 0, 0, 0.1);
	pointer-events: none; /* ✅ 완전 읽기 전용 (클릭/포커스 방지) */
	box-sizing: border-box;
}

/* 입력창 모양만, 실제 입력 불가 */
.search-input {
	flex: 1;
	border: 0;
	outline: 0;
	background: transparent;
	color: var(--color-text-subtler, #6d6d6d);
	font: var(--typo-body-lg);
	caret-color: transparent; /* 커서 숨김 */
}

/* 아이콘 */
.search-icon {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 24px;
	height: 24px;
	border-radius: 50%;
	img {
		filter: invert(63%) sepia(6%) saturate(0%) hue-rotate(297deg) brightness(92%) contrast(96%);
	}
}
</style>
