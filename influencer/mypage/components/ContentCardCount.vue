<template>
	<div class="content-card-count-comp">
		<div class="count" v-for="(item, index) in list" :key="index">
			<span class="text">{{ item.label }}</span>
			<span class="number">{{ formatNumberUnit(content[item?.value] || 0) }} </span>
		</div>
	</div>
</template>
<script setup lang="ts">
import { formatNumberUnit } from '~/composables/inputFilter';

defineProps<{
	content: {
		viewCount: number;
		likeCount: number;
		commentCount: number;
		shareCount: number;
		saveCount: number;
	};
	list: Array<{
		label: string;
		value: number;
	}>;
}>();
</script>
<style lang="scss" scoped>
.content-card-count-comp {
	display: flex;
	height: 60px;
	min-height: 60px;
	padding-left: var(--spacing-8, 8px);
	align-items: center;
	align-content: center;
	gap: 32px var(--spacing-32, 32px);
	flex-shrink: 0;
	align-self: stretch;
	flex-wrap: wrap;
	@media (max-width: 1280px) {
		width: 100%;
		padding-left: 0;
		gap: 0;
	}
	.count {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--spacing-4, 4px);
		@media (max-width: 1280px) {
			flex: 1;
		}
		.text {
			color: var(--color-text-subtle, #454545);
			text-overflow: ellipsis;
			font: var(--typo-body-md);
			@media (max-width: 1280px) {
				font: var(--typo-caption-md-default);
			}
		}
		.number {
			overflow: hidden;
			color: var(--color-text-default, #111);
			text-overflow: ellipsis;
			font: var(--typo-title-lg-bold);
			@media (max-width: 1280px) {
				font: var(--typo-body-lg-bold);
			}
		}
	}
}
</style>
