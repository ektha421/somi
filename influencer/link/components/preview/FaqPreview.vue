<template>
	<div v-if="block.visibleYn === 'Y'" class="faq-preview-comp" :style="themeVars">
		<div class="faq-box">
			<div class="title">{{ block.dscr }}</div>

			<div v-for="(faq, i) in safeList" :key="faq.sortOrd ?? i" class="faq">
				<!-- 질문: 버튼으로 만들어 접근성 반영 -->
				<button
					type="button"
					class="qstn"
					:aria-expanded="isOpen(getKey(faq, i))"
					@click="toggle(getKey(faq, i))"
				>
					<span>Q {{ faq.qstn }}</span>
					<img
						src="/images/svg/arrow-down.svg"
						:class="{ open: isOpen(getKey(faq, i)) }"
						alt=""
						aria-hidden="true"
					/>
				</button>

				<!-- 답변 -->
				<div v-show="isOpen(getKey(faq, i))" class="answ">
					{{ faq.answ }}
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
const { designData } = storeToRefs(useLinkStore());

const props = defineProps<{
	block: {
		visibleYn: string;
		dscr: string;
		faqDtlList?: Array<{ sortOrd?: number; qstn: string; answ: string }>;
	};
	/** 여러 개 동시 열림 여부 (기본: 아코디언, 한 개만 열림) */
	multiple?: boolean;
	/** 처음에 모두 열기 */
	defaultOpenAll?: boolean;
}>();

/** 리스트 안전 처리 */
const safeList = computed(() =>
	Array.isArray(props.block.faqDtlList) ? props.block.faqDtlList : [],
);

/** 열린 항목 집합 */
const openSet = ref<Set<number>>(new Set());

/** key 계산 (sortOrd 있으면 그걸, 없으면 index 대체) */
const getKey = (item: { sortOrd?: number }, idx: number) => item.sortOrd ?? idx;

/** 초기화: 데이터가 바뀌면 열림 상태 재설정 */
watch(
	() => safeList.value.map((it, i) => getKey(it, i)), // 키 배열
	keys => {
		const next = new Set<number>();
		if (props.defaultOpenAll) keys.forEach(k => next.add(k));
		// 기본은 모두 닫힘
		openSet.value = next;
	},
	{ immediate: true },
);

const isOpen = (key: number) => openSet.value.has(key);

const toggle = (key: number) => {
	if (props.multiple) {
		// 여러 개 동시 열림
		if (openSet.value.has(key)) openSet.value.delete(key);
		else openSet.value.add(key);
	} else {
		// 아코디언: 한 개만 열림
		if (openSet.value.has(key)) {
			openSet.value.clear();
		} else {
			openSet.value = new Set([key]);
		}
	}
};

const themeVars = computed(() => {
	const d = designData.value;
	return {
		'--block-color': d.blockColor || '#FFFFFF',
		'--block-word-color': d.blockWordColor || '#000000',
		'--border-radius': d.blockBtnStyle === '03' ? '30px' : d.blockBtnStyle === '02' ? '0' : '12px',
	} as Record<string, string>;
});
</script>

<style scoped lang="scss">
.faq-preview-comp {
	margin-bottom: 24px;
	.faq-box {
		display: flex;
		padding: var(--spacing-20, 20px) var(--spacing-16, 16px);
		flex-direction: column;
		background: var(--block-color);
		border-radius: var(--border-radius);
		box-shadow:
			0 6px 10px 0 rgba(0, 0, 0, 0.08),
			0 10px 24px 0 rgba(0, 0, 0, 0.1);
		.title {
			width: 100%;
			min-height: 28px;
			font: var(--typo-title-lg-bold);
			color: var(--block-word-color);
			text-align: center;
			margin-bottom: 15px;
		}

		.faq {
			width: 100%;

			.qstn {
				/* 버튼으로 변경 */
				display: flex;
				width: 100%;
				min-height: 40px;
				padding: var(--spacing-12, 12px);
				align-items: center;
				// gap: var(--borderRadius-sm, 8px);
				justify-content: space-between;
				box-sizing: border-box;
				border: 0;
				border-top: 1px solid var(--color-border-subtle, #ebebeb);
				background: transparent;
				text-align: left;
				cursor: pointer;
				font: var(--typo-body-lg-bold);
				color: var(--block-word-color);

				span {
					flex: 1 1 auto;
					padding-right: 8px;
				}
				img {
					width: 26px;
					height: 26px;
					transition: transform 0.2s ease;
				}
				img.open {
					transform: rotate(180deg);
				}
			}

			.answ {
				display: block;
				padding: var(--spacing-16, 16px);
				margin-bottom: 8px;
				border-radius: var(--borderRadius-md, 12px);
				background: var(--color-layer-neutral-03, #f2f2f2);
				font: var(--typo-body-lg);
				color: var(--block-word-color);
			}
		}
	}
}
</style>
