<template>
	<div class="link-block-comp">
		<div class="link-block-wrapper">
			<!-- s: 안내 문구 -->
			<div class="block-style-box">
				<div class="title require">안내 문구</div>
				<BaseInput
					v-model:input-data="editableBlock.dscr"
					placeholder="ex) 자주 묻는 질문"
					show-length
					:max-length="30"
					:error-message="linkStore.getError(`FAQ-${props.block.sortOrd}-dscr`)"
					@blur="linkStore.blurValidation(editableBlock, 'dscr')"
					@input="editableBlock.dscr = $event"
				/>
			</div>
			<!-- e: 안내 문구 -->

			<!-- s: 질문/답변 -->
			<div class="block-style-box">
				<div class="title-box">
					<div class="title require">질문/답변</div>
					<BaseButton type="outlined" size="xs" label="질문 추가하기" @click="addFaq">
						<template #icon>
							<img src="/images/svg/plus-outlined.svg" style="width: 16px" alt="질문 추가하기" />
						</template>
					</BaseButton>
				</div>
				<div ref="dragEl" class="faq-wrapper">
					<BaseBlock
						v-for="(item, index) in editableBlock.faqDtlList"
						:key="index"
						draggable
						:is-arrow="item.blockType !== 'SEARCH'"
						class="block-item"
						height="40px"
						:fold="false"
					>
						<template #header>
							<div class="header-box">
								<!-- 질문이 2개 이상일 때만 삭제 가능 -->
								<img
									v-if="editableBlock.faqDtlList.length > 1"
									src="/images/svg/icon-trash.svg"
									alt="질문/답변 삭제"
									style="cursor: pointer"
									@click="removeFaq(index)"
								/>
								<img
									v-else
									src="/images/svg/icon-trash.svg"
									alt="삭제 비활성화"
									style="opacity: 0.4; cursor: not-allowed"
								/>
							</div>
						</template>
						<template #body>
							<div class="block-style-box">
								<div class="title">질문</div>
								<BaseInput
									v-model:input-data="item.qstn"
									placeholder="자주 묻는 질문을 입력하세요"
									show-length
									:max-length="100"
									:error-message="
										linkStore.getError(`FAQ-${props.block.sortOrd}-${item.sortOrd}-qstn`)
									"
									is-delete
									@blur="linkStore.blurValidation(editableBlock, 'qstn', item.sortOrd)"
									@input="item.qstn = $event"
								/>
							</div>
							<div class="block-style-box" style="margin-top: 20px">
								<div class="title">답변</div>
								<BaseInput
									v-model:input-data="item.answ"
									placeholder="질문에 대한 답변을 입력하세요"
									show-length
									:max-length="100"
									textarea-rows="4"
									type="textarea"
									height="120px"
									is-auto-resize
									:error-message="
										linkStore.getError(`FAQ-${props.block.sortOrd}-${item.sortOrd}-answ`)
									"
									@blur="linkStore.blurValidation(editableBlock, 'answ', item.sortOrd)"
									@input="item.answ = $event"
								/>
							</div>
						</template>
					</BaseBlock>
				</div>
				<BaseButton type="outlined" size="xs" label="질문 추가하기" @click="addFaq">
					<template #icon>
						<img src="/images/svg/plus-outlined.svg" style="width: 16px" alt="질문 추가하기" />
					</template>
				</BaseButton>
			</div>
			<!-- e: 질문/답변 -->
		</div>
	</div>
</template>

<script setup lang="ts">
import BaseInput from '~/components/common/BaseInput.vue';
import BaseButton from '~/components/common/BaseButton.vue';
import BaseBlock from '~/components/common/BaseBlock.vue';

import { useDraggable } from 'vue-draggable-plus';
const linkStore = useLinkStore();

const props = defineProps({
	block: {
		type: Object,
		required: true,
	},
});

/** faqDtlList 무조건 1개는 노출 */
const editableBlock = props.block;

/** 질문 추가하기(최초 생성) */
const addFaq = () => {
	const nextSortOrd = editableBlock.faqDtlList.length + 1;

	editableBlock.faqDtlList.push({
		seq: editableBlock.seq ?? null,
		faqSeq: editableBlock.blockSeq, //부모 seq랑 같음
		sortOrd: nextSortOrd,
		qstn: '',
		answ: '',
	});
};

/** 질문 삭제하기 */
const removeFaq = (index: number) => {
	if (editableBlock.faqDtlList.length > 1) {
		editableBlock.faqDtlList.splice(index, 1);
		// 삭제 후 정렬 순서 재정의
		editableBlock.faqDtlList.forEach((item, i) => {
			item.sortOrd = i + 1;
		});
	}
};

const dragEl = ref(); // 드래그 영역
onMounted(async () => {
	// 마운트 시 초기 1개 세팅
	if (!editableBlock.faqDtlList || editableBlock.faqDtlList.length === 0) {
		editableBlock.faqDtlList = [
			{
				seq: null,
				faqSeq: null,
				sortOrd: 1,
				qstn: '',
				answ: '',
			},
		];
	}

	await nextTick();
	useDraggable(dragEl, editableBlock.faqDtlList, {
		animation: 150,
		handle: '.drag-icon',
		onUpdate() {
			// 드래그 후 순서 업데이트
			editableBlock.faqDtlList.forEach((item, index) => {
				item.sortOrd = index + 1; // 1부터 시작
			});
		},
	});
});
</script>

<style lang="scss" scoped>
.link-block-comp {
	.title {
		font: var(--typo-label-md-bold);
		margin-bottom: 8px;
		&.require {
			&::after {
				content: '*';
				color: var(--color-support-error, #f83b3b);
				margin-left: 2px;
			}
		}
	}
	.title-box {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.link-block-wrapper {
		display: flex;
		flex-direction: column;
		gap: 24px;
		.block-style-box {
			.selectore-box {
				border-radius: var(--borderRadius-md, 12px);
				background: var(--color-layer-neutral-03, #f2f2f2);
				padding: 16px;
			}
			.faq-wrapper {
				margin: 0 0 8px;
				.block-item {
					margin-top: 8px;
					.header-box {
						display: flex;
						width: 100%;
						align-items: center;
						justify-content: flex-end;
					}
					// BaseInput이 꽉 차게
					:deep(.base-input-comp) {
						flex: 1;
						width: auto; // 기본값 오버라이드
					}
				}
			}
		}
	}
}
</style>
