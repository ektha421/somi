<template>
	<BaseModal id="upload-fail-modal" ref="modal" size="sm">
		<template #body>
			<div class="upload-fail-wrapper">
				<div class="fail-image-wrapper">
					<img src="/images/svg/nodata-image.svg" alt="업로드 실패 아이콘" />
					<div class="fail-count">n건 중 n 건의 업로드가 실패했어요</div>
				</div>
				<div class="fail-message-wrapper">
					<!-- <div v-dompurify-html="failMsg" class="fail-message" /> -->
					<div class="fail-message-box"></div>
				</div>
			</div>
		</template>
		<template #footer>
			<div class="footer-btn-wrapper">
				<BaseButton id="" width="100%" size="md" type="outlined" label="닫기" @click="closeModal" />
				<BaseButton
					id=""
					width="100%"
					size="md"
					type="cta"
					label="재시도하기"
					@click="onClickRetry"
				/>
			</div>
		</template>
	</BaseModal>
</template>
<script setup lang="ts">
import { ref } from 'vue';

import BaseModal from '~/components/common/BaseModal.vue';
import BaseButton from '~/components/common/BaseButton.vue';

// 모달 ref
const modal = ref<InstanceType<typeof BaseModal> | null>(null);
const emit = defineEmits(['retry']);

const modalItem = ref<any>(null); // 모달에 전달할 데이터

const failMsg = ref<string>('해당 영상이 중복 콘텐츠로 간주되어<br/>업로드가 실패했어요'); // 실패 메시지

const onClickRetry = () => {
	closeModal();
	emit('retry', modalItem.value); // 부모 컴포넌트에 재시도 이벤트 전달
};

const openModal = async (data: any) => {
	modalItem.value = data; // 데이터 설정
	console.log('Open Upload Fail Modal with data:', data);
	await modal.value?.openModal({
		title: '업로드',
		hasIcon: true,
	});
};
const closeModal = () => {
	modal.value?.closeModal(true);
};
defineExpose({ openModal });
</script>
<style scoped lang="scss">
#upload-fail-modal {
	.upload-fail-wrapper {
		width: 100%;
		height: 442px;
		display: flex;
		justify-content: center;
		flex-direction: column;
		gap: 32px;
		align-items: center;

		text-align: center;

		@media (max-width: 1280px) {
			height: 60vh;
		}
		.fail-image-wrapper {
			.fail-count {
				margin-top: 16px;
				font: var(--typo-title-lg-bold);
				color: var(--color-text-default, #111);
			}
		}

		.fail-message-wrapper {
			.fail-message {
				font: var(--typo-title-lg-bold);
				color: var(--color-text-default, #111);
			}
			.fail-message-box {
				display: flex;
				width: 460px;
				padding: var(--spacing-20, 20px) var(--spacing-24, 24px);
				flex-direction: column;
				justify-content: center;
				align-items: flex-start;
				border-radius: var(--borderRadius-md, 12px);
				background: var(--color-layer-neutral-03, #f2f2f2);
				box-sizing: border-box;
				@media (max-width: 1280px) {
					width: 100%;
					padding: var(--spacing-20, 20px) var(--spacing-16, 16px);
				}
			}
		}
	}

	.footer-btn-wrapper {
		display: flex;
		align-items: center;
		gap: var(--spacing-12);
		width: 100%;
		padding: var(--spacing-16) var(--spacing-32) var(--spacing-40);
		box-sizing: border-box;

		button {
			flex: 1;
		}
	}
}
</style>
