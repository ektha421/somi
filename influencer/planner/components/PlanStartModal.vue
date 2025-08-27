<template>
	<div class="plan-start-modal">
		<BaseModal ref="modal" size="md" :close-on-overlay-click="false">
			<template #body>
				<div class="plan-start-wrapper">
					<h2 class="text-wrapper">
						<span class="id"
							>{{ selectedProfile?.snsType === 'INSTG' ? '@' : ''
							}}{{ selectedProfile?.snsUserNm }}</span
						><br class="br-mo" />
						{{ SNS_TYPE[selectedProfile?.snsType] }}에 꼭 맞춘 위클리 플랜을 준비했어요.<br />
						언제, 얼마나 자주, 어떤 전략으로 <br class="br-mo" />계정을 성장 시킬 수 있는 지 모두
						알려드려요!
					</h2>
					<div class="content-wrapper">
						<ul class="content-list">
							<li v-for="item in planStartData" :key="item.id" :class="item.bgColor">
								<div class="left-box">
									<div class="title-box">
										<BaseBadge :label="item.frequency" type="filled" />
										<h3 v-dompurify-html="item.title" class="title"></h3>
									</div>
									<p v-dompurify-html="item.desc" class="desc"></p>
									<p v-dompurify-html="item.subDesc" class="sub-desc"></p>
								</div>
								<div class="right-box">
									<img :src="item.imgUrl" :alt="item.title" />
								</div>
							</li>
						</ul>
					</div>
					<div class="notice-box">
						<div class="icon"><svgo-sparkle-filled class="icon" /></div>
						플랜을 시작하면<br class="br-pc" /><br class="br-mo" />
						RROUND CLUB만의<br class="br-mo" />
						시크릿 비법을 알려드려요!
					</div>
				</div>
			</template>
			<template #footer>
				<div class="btn-wrapper">
					<BaseButton
						size="md"
						type="cta"
						class="btn-mission"
						label="확인"
						@click="emit('confirm')"
					></BaseButton>
				</div>
			</template>
		</BaseModal>
	</div>
</template>

<script setup lang="ts">
import BaseModal from '~/components/common/BaseModal.vue';
import BaseButton from '~/components/common/BaseButton.vue';
import BaseBadge from '~/components/common/BaseBadge.vue';

import { PLAN_START_DATA } from '~/constants/planner';
import { SNS_TYPE } from '~/constants/sns-connect';
import { useMainStore } from '~/stores/mainStore';
const { selectedProfile } = storeToRefs(useMainStore());

const modal = ref<InstanceType<typeof BaseModal> | null>(null); // 모달
const planStartData = ref([]);
const emit = defineEmits(['confirm']);

// selectedProfile 변경 감지
watch(
	() => selectedProfile.value?.snsType,
	newSnsType => {
		if (newSnsType && PLAN_START_DATA[newSnsType]) {
			planStartData.value = PLAN_START_DATA[newSnsType];
		}
	},
	{ immediate: true }, // 컴포넌트 마운트 시 즉시 실행
);

/** === 모달 === */
// 모달열기
const openModal = async () => {
	await modal.value?.openModal({
		title: '맞춤 위클리 플랜',
		hasIcon: true,
		close: false,
	});
};

// 모달 닫기
const closeModal = () => {
	modal.value?.closeModal(true);
};

defineExpose({ openModal, closeModal });
</script>

<style lang="scss" scoped>
.plan-start-wrapper {
	.text-wrapper {
		margin-bottom: 32px;
		text-align: center;
		font: var(--typo-title-md-bold);
		.id {
			color: var(--color-text-accent, #4258ff);
		}
		@media (max-width: 768px) {
			font: var(--typo-body-lg-bold);
		}
	}
}
.content-wrapper {
	width: 100%;
	.content-list {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--spacing-12, 12px);
		align-self: stretch;
		li {
			display: flex;
			align-self: stretch;
			border-radius: 12px;
			justify-content: space-between;
			@media (max-width: 768px) {
				flex-direction: column-reverse;
				align-items: center;
				text-align: center;
			}
			&.pink {
				background: var(--color-layer-red-01, #fff1f1);
			}
			&.blue {
				background: var(--color-layer-blue-01, #ecf3ff);
			}
			.left-box {
				padding: 32px 0 32px 32px;
				@media (max-width: 768px) {
					padding-top: 0;
					padding-left: 0;
				}
				.title-box {
					display: flex;
					align-items: center;
					gap: var(--spacing-8, 8px);
					text-align: left;
					margin-bottom: 8px;
					@media (max-width: 768px) {
						justify-content: center;
						align-items: center;
						text-align: center;
					}
					.title {
						font: var(--typo-title-md-bold);
					}
				}
				.desc {
					margin-bottom: 20px;
					font: var(--typo-caption-md-bold);
					color: var(--color-text-subtle, #454545);
				}
				.sub-desc {
					font: var(--typo-caption-sm);
					color: var(--color-text-subtle, #454545);
				}
			}
			.right-box {
				max-width: 300px;
				img {
					width: 100%;
				}
			}
		}
	}
}
.notice-box {
	display: flex;
	padding: var(--spacing-24, 24px) 0px;
	margin-top: 32px;
	margin-bottom: 24px;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	gap: var(--spacing-8, 8px);
	align-self: stretch;
	border-radius: var(--borderRadius-md, 12px);
	background: var(--color-layer-neutral-02, #fafafa);
	text-align: center;
	font: var(--typo-title-md-bold);
}

.btn-wrapper {
	width: 100%;
	padding: 16px 24px 40px;
	box-sizing: border-box;
	.btn-mission {
		width: 100%;
	}
}
</style>
