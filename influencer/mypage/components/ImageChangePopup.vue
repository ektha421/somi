<template>
	<div
		v-if="isVisible"
		v-on-click-outside="close"
		class="image-change-popup"
		:class="{ 'no-image': !selectedImage }"
	>
		<div class="change-list" @click="emit('select-image')">이미지 선택</div>
		<div v-if="selectedImage" class="change-list" @click="emit('delete-image')">
			프로필 이미지 삭제
		</div>
	</div>
</template>

<script setup lang="ts">
import { vOnClickOutside } from '@vueuse/components';
const { isMobile, isMobileSub } = storeToRefs(useGlobalStore());
const isVisible = ref(false);

defineProps({
	selectedImage: {
		type: [String, null],
		default: null, // 기본값을 null로 변경
	},
});

const emit = defineEmits<{
	(e: 'select-image' | 'delete-image'): void;
}>();

// 알림함 열기
const open = () => {
	isVisible.value = true;
};
// 알림함 닫기
const close = () => {
	isVisible.value = false;
};

defineExpose({
	open,
	close,
});

onMounted(() => {
	if (isMobile.value) {
		isMobileSub.value = false;
	}
});
</script>

<style lang="scss" scoped>
.image-change-popup {
	position: absolute;
	z-index: 100;
	left: 85px;
	bottom: -50px;
	padding: var(--spacing-8, 8px) var(--borderRadius-sm, 8px);
	border-radius: var(--borderRadius-lg, 16px);
	border: 1px solid var(--color-border-default, #d6d6d6);
	background: var(--color-layer-neutral-01, #fff);
	&.no-image {
		bottom: -30px;
	}
	/* boxshadow/level2 */
	box-shadow:
		0px 6px 20px 0px rgba(0, 0, 0, 0.04),
		0px 10px 24px 0px rgba(0, 0, 0, 0.05);
	.change-list {
		display: flex;
		height: 36px;
		padding: 0px var(--spacing-12, 12px);
		align-items: center;
		gap: var(--spacing-8, 8px);
		align-self: stretch;
		font: var(--typo-body-md);
		cursor: pointer;
		&:hover {
			border-radius: var(--borderRadius-sm, 8px);
			background: var(--color-interaction-hover, rgba(0, 0, 0, 0.06));
		}
	}
}
</style>
