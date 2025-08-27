<template>
	<BaseModal ref="modal" size="lg" class="collab-guide-modal">
		<template #body>
			<div class="collab-guide-wrapper">
				<div class="guide-wrapper">
					<div class="guide-box" v-for="(guide, idx) in guideList" :key="guide.title">
						<div class="content-wrapper">
							<div class="guide-title">{{ guide.title }}</div>
							<div class="guide-text" v-dompurify-html="guide.text"></div>
						</div>
						<div class="image-wrapper">
							<img :src="`/images/png/collab/guide${idx}.png`" alt="guide image" />
						</div>
					</div>
				</div>
				<div class="text-box">
					당신을 자세히 알려줄수록, <br />
					당신과 더 잘 맞는 광고주들이<br />
					관심을 가지고 제안할 가능성이 높아져요.
				</div>
			</div>
		</template>
	</BaseModal>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import BaseModal from '~/components/common/BaseModal.vue';
import BaseButton from '~/components/common/BaseButton.vue';

const toastStore = useToastStore();

// ==================== 모달 ==================== //
// 모달 ref
const modal = ref<InstanceType<typeof BaseModal> | null>(null);

const guideList = [
	{
		title: '내 SNS 소개',
		text: `광고주에게 소개하고 싶은<br/>
		<b>내 SNS의 매력과 강점을 자세히 알려주세요.</b><br/>
		아주 작은것도 좋아요`,
	},
	{
		title: '대표 콘텐츠 소개',
		text: `<b>가장 자신있는 콘텐츠를 자랑해주세요.</b><br/>
		많은 사람들이 본 것, 반응이 좋았던 것,<br/>
		콘텐츠의 퀄리티가 남다른 것 모두 좋아요.`,
	},
];

const openModal = async () => {
	await modal.value?.openModal({
		title: '협업 프로필 관리',
		hasIcon: true,
		confirmText: '시작하기',
	});
};

defineExpose({ openModal });
</script>

<style lang="scss" scoped>
.collab-guide-wrapper {
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	gap: var(--spacing-32);
	align-self: stretch;
	@media (max-width: 1280px) {
		gap: var(--spacing-24);
	}
	.text-box {
		display: flex;
		padding: var(--spacing-32, 32px) 0px;
		justify-content: center;
		align-items: center;
		align-self: stretch;
		border-radius: var(--borderRadius-md, 12px);
		background: var(--color-layer-blue-01, #ecf3ff);
		color: var(--color-text-default, #111);
		text-align: center;
		font: var(--typo-title-md-bold);
		@media (max-width: 1280px) {
			font: var(--typo-body-lg-bold);
		}
	}
	.guide-wrapper {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--spacing-12, 12px);
		align-self: stretch;
		.guide-box {
			display: flex;
			height: 264px;
			align-items: center;
			align-self: stretch;
			border-radius: 12px;
			background: var(--color-layer-neutral-02, #fafafa);
			@media (max-width: 1280px) {
				flex-direction: column-reverse;
				height: auto;
			}
			.content-wrapper {
				flex: 1; // 나머지 영역 다 먹음
				padding-left: 48px;
				color: var(--color-text-default, #111);
				@media (max-width: 1280px) {
					padding: 0 16px 24px;
					text-align: center;
				}
				.guide-title {
					margin-bottom: 12px;
					font: var(--typo-headline-sm);
					@media (max-width: 1280px) {
						margin-bottom: 8px;
						font: var(--typo-title-lg-bold);
					}
				}
				.guide-text {
					font: var(--typo-body-lg);
					@media (max-width: 1280px) {
						font: var(--typo-body-md);
					}
				}
			}
			.image-wrapper {
				display: flex;
				justify-content: center;
				width: 410px;
				padding: 31px;
				box-sizing: border-box;
				@media (max-width: 1280px) {
					width: 100%;
					padding: 23px 34px;
				}
				img {
					width: 348px;
					object-fit: cover;
					border-radius: 12px;
					@media (max-width: 1280px) {
						max-width: 260px;
					}
				}
			}
		}
	}
}
</style>
