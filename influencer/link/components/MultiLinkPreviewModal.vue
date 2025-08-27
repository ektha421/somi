<template>
	<div class="multi-link-preview-modal">
		<BaseModal
			ref="modal"
			size="sm"
			is-mobile-full
			class="preview-modal"
			:close-on-overlay-click="false"
			@close="closeModal"
		>
			<template #body>
				<PreviewContents :scroll-target="scrollHost" />
			</template>
			<template #footer>
				<div class="btn-wrapper">
					<BaseButton size="md" type="cta" label="확인" @click="closeModal"></BaseButton>
				</div>
			</template>
		</BaseModal>
	</div>
</template>

<script setup lang="ts">
import BaseModal from '~/components/common/BaseModal.vue';
import BaseButton from '~/components/common/BaseButton.vue';
import PreviewContents from './PreviewContents.vue';

const modal = ref<InstanceType<typeof BaseModal> | null>(null);

const openModal = async () => {
	await modal.value?.openModal({
		title: '링크 미리보기',
		hasIcon: true,
	});
};

const closeModal = () => {
	modal.value?.closeModal(true);
};

defineExpose({ openModal });
</script>

<style lang="scss" scoped>
.multi-link-preview-modal {
}
.btn-wrapper {
	width: 100%;
	padding: 16px 24px 40px;
	box-sizing: border-box;
	button {
		width: 100%;
	}
}
</style>
