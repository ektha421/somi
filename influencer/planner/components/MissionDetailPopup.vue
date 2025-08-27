<template>
	<teleport to="body">
		<div class="mission-detail-popup">
			<div v-if="isOpen" class="modal-overlay" @click.self="closeModal(false)">
				<div class="modal-container" @click.stop>
					<div class="modal-header">
						<div v-if="modalOptions.title" class="modal-title">
							{{ modalOptions.title }}
						</div>
					</div>
					<div class="modal-body">
						<ul class="mission-list">
							<li
								v-for="(mission, i) in props.selectedMissionList"
								:key="i"
								:class="mission.planType === '01' ? 'pink' : 'blue'"
							>
								{{ mission.planNm }}
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	</teleport>
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface Mission {
	planNm: string;
	planType: string;
}

const props = defineProps<{
	selectedMissionList?: Mission[];
}>();

// 상태 관리
const isOpen = ref<boolean>(false);
const modalOptions = ref<ModalOptions>({
	title: '',
});

// Promise의 결과값을 반환하는 함수를 저장하는 변수
let resolvePromise: ((value: boolean) => void) | null = null;

// 모달 메서드
const openModal = (options: ModalOptions): Promise<boolean> => {
	Object.assign(modalOptions.value, {
		...options,
	});

	isOpen.value = true;

	document.body.style.overflow = 'hidden';

	return new Promise(resolve => {
		resolvePromise = resolve;
	});
};

const closeModal = (result: boolean): void => {
	isOpen.value = false;
	document.body.style.overflow = '';
	if (resolvePromise) {
		resolvePromise(result);
		resolvePromise = null;
	}
};

defineExpose({
	openModal,
	closeModal,
});
</script>

<style lang="scss" scoped>
.mission-detail-popup {
	.modal-overlay {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background-color: rgba(23, 23, 25, 0.52);
		display: flex;
		justify-content: center;
		align-items: center;
		z-index: 9999;
		cursor: pointer;

		.modal-container {
			background-color: #fff;
			box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
			min-width: 280px;
			cursor: default;
			border-radius: 24px;
			background: var(--color-layer-neutral-01, #fff);
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			padding: 32px 24px;
			box-sizing: border-box;
			@media (max-width: 768px) {
				padding-top: 8px;
			}
			.modal-header {
				border: none;
				box-sizing: border-box;
				width: 100% !important;
				margin-bottom: 24px;
				padding: 20px 0 !important;
				.modal-title {
					overflow: visible;
					white-space: nowrap;
					color: var(--color-text-default, #111);
					font: var(--typo-title-md-bold);
					text-align: center;
					max-width: unset;
				}
			}

			.modal-body {
				box-sizing: border-box;
				overflow-y: auto; // 스크롤 추가
				width: 100% !important;

				.mission-list {
					li {
						display: flex;
						padding: var(--spacing-8, 8px) var(--spacing-12, 12px);
						align-items: center;
						gap: var(--spacing-8, 8px);
						align-self: stretch;
						border-radius: var(--spacing-8, 8px);
						color: var(--color-text-default, #111);
						&:not(:last-child) {
							margin-bottom: 4px;
						}
						font: var(--typo-body-md);
						// 업로드 미션
						&.pink {
							background: var(--color-layer-red-02, #ffe1e1);
						}
						// 소통 미션
						&.blue {
							background: var(--color-layer-blue-02, #dde8ff);
						}
					}
				}
				.content {
					font: var(--typo-body-lg);
					// width: 312px;
					// height: 240px;
					color: var(--color-text-default, #111);
					text-align: center;
				}
			}
		}
	}
}
</style>
