<template>
	<div class="notice-popup">
		<BaseModal v-if="!isMobile" ref="modal" size="sm" class="notice-modal" @close="onModalClose">
			<template #body>
				<div class="message-wrapper">
					<div v-dompurify-html="modalMessage" class="modal-message"></div>
					<div v-dompurify-html="modalSubMessage" class="modal-sub-message"></div>
				</div>
			</template>
			<template #footer>
				<div class="do-not-show-again modal">
					<BaseCheckbox v-model:checkbox-data="doNotShowAgain" mode="2" label="7일간 보지 않기" />
				</div>
			</template>
		</BaseModal>

		<BaseAlertDialog
			v-else
			ref="alert"
			class="notice-alert"
			:title="modalTitle"
			:message="modalMessage"
			:buttons="[
				{
					label: '자세히 보기',
					type: 'cta',
					onClick: moveToNotice,
				},
			]"
			close-icon
			@close="onAlertClose"
		>
			<template #content>
				<div v-dompurify-html="modalSubMessage" class="sub-message"></div>
			</template>
			<template #footer>
				<div class="do-not-show-again alert">
					<BaseCheckbox v-model:checkbox-data="doNotShowAgain" mode="2" label="7일간 보지 않기" />
				</div>
			</template>
		</BaseAlertDialog>
	</div>
</template>

<script setup>
import BaseModal from '~/components/common/BaseModal.vue';
import BaseAlertDialog from '~/components/common/BaseAlertDialog.vue';
import BaseCheckbox from '~/components/common/BaseCheckbox.vue';
import { useCookie } from '#app';
import { watch, readonly } from 'vue';

// Store and refs
const { isMobile } = storeToRefs(useGlobalStore());
const modal = ref();
const alert = ref();
const doNotShowAgain = ref(false);
const isOpen = ref(false);

// Emits
const emit = defineEmits(['close']);

// Constants
const modalTitle = '성장 플랜 달성률 기준 변경';
const modalMessage = `<span>매주 라운드클럽이 제안하는<br class='br-mo' /> <strong>필수 미션을<br class='br-pc'/> 얼마나 완료했는지</strong><br class='br-mo' /> 더 쉽게 확인할 수 있도록<br /> 달성률이 새롭게 변경됩니다!</span>`;
const modalSubMessage = `※ 콘텐츠 수당 이벤트에서는<br class='br-mo' /> 제안된 주간 미션 횟수까지만 달성으로 인정됩니다`;
const MISSION_NOTICE_COOKIE_KEY = 'missionNoticeDoNotShowAgain';

// Cookie handling
const setDoNotShowAgainCookie = () => {
	const expires = new Date();
	expires.setDate(expires.getDate() + 7);
	const cookie = useCookie(MISSION_NOTICE_COOKIE_KEY, { expires });
	cookie.value = 'true';
};

// Navigation
const moveToNotice = () => {
	// 모달 상태 먼저 정리
	isOpen.value = false;
	emit('close');

	// 모달 닫기
	if (isMobile.value) {
		alert.value?.close();
	} else {
		modal.value?.closeModal();
	}

	// 스크롤 락 해제
	document.body.style.position = '';
	document.body.style.top = '';
	document.body.style.left = '';
	document.body.style.right = '';
	document.body.style.width = '';
	document.body.style.overflow = '';

	setTimeout(() => {
		navigateTo('/cs/notice/4');
	}, 50);
};

// Modal and Alert Actions
const openModal = async () => {
	isOpen.value = true;
	const isConfirmed = await modal.value.openModal({
		title: modalTitle,
		confirmText: '자세히 보기',
	});

	isOpen.value = false;
	emit('close');

	if (isConfirmed) {
		moveToNotice();
	}
};

const openAlert = () => {
	isOpen.value = true;
	alert.value.open();
};

// Close event handlers
const onModalClose = () => {
	isOpen.value = false;
	emit('close');
};

const onAlertClose = () => {
	isOpen.value = false;
	emit('close');
};

// Main open function, exposed to parent
const open = () => {
	const cookie = useCookie(MISSION_NOTICE_COOKIE_KEY);
	if (cookie.value === 'true') return;

	if (isMobile.value) {
		openAlert();
	} else {
		openModal();
	}
};

// Watcher for the "Do not show again" checkbox
watch(doNotShowAgain, isChecked => {
	if (isChecked) {
		setDoNotShowAgainCookie();
		if (isMobile.value) {
			alert.value?.close();
		} else {
			modal.value?.closeModal();
		}
		isOpen.value = false;
		emit('close');
	}
});

defineExpose({
	open,
	isOpen: readonly(isOpen),
});
</script>

<style lang="scss" scoped>
.message-wrapper {
	display: flex;
	padding: var(--spacing-64, 64px) var(--spacing-8, 8px) 0px var(--spacing-8, 8px);
	flex-direction: column;
	align-items: center;
	gap: var(--spacing-40, 40px);
	align-self: stretch;

	.modal-message {
		color: var(--color-text-default, #111);
		font: var(--typo-title-lg);
		text-align: center;
	}
	.modal-sub-message {
		color: var(--color-text-default, #111);
		text-align: center;
		font: var(--typo-body-md);
	}
}
.do-not-show-again {
	display: flex;
	justify-content: center;
	align-items: center;
	gap: var(--spacing-12, 12px);

	&.modal {
		align-self: flex-end;
		margin-right: 36px;
	}
}
.sub-message {
	margin-top: var(--spacing-8, 8px);
	color: var(--color-text-default, #111);
	text-align: center;
	font: var(--typo-caption-md-default);
}
</style>
