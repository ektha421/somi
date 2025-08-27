<template>
	<BaseModal ref="modal" size="lg">
		<template #body>
			<div class="analytics-modal-body">
				<div class="info-text">삭제한 블록의 데이터는 삭제 후 30일간만 보관됩니다</div>
				<div class="block-wrapper">
					<AnalyticsBlock v-for="(block, idx) in blockList" :key="idx" :item="block" />
				</div>
			</div> </template
	></BaseModal>
</template>

<script setup lang="ts">
import BaseModal from '~/components/common/BaseModal.vue';
import AnalyticsBlock from './AnalyticsBlock.vue';

const modal = ref<InstanceType<typeof BaseModal> | null>(null);

const openModal = async () => {
	await modal.value?.openModal({
		title: '삭제 블록 클릭 지표 보기',
		hasIcon: true,
	});
};

defineProps<{
	blockList: MltlnDelBlockDto[];
}>();

// const blockList = [
// 	{
// 		id: '1',
// 		key: 'link',
// 		title: '닌자믹서기 공구 구매링크 🔗🔥',
// 		clickCount: 100,
// 		delDate: '23.05.10',
// 		datasets: [
// 			{
// 				label: '클릭 수',
// 				data: [20, 30, 2, 25, 0, 67, 77, 11, 90, 100, 110, 120],
// 				color: '#FFC770',
// 			},
// 		],
// 	},
// 	{
// 		id: '2',
// 		key: 'video',
// 		title: '직장인 Vlog | 벚꽃놀이 가고 데이트 하는 일상',
// 		clickCount: 200,
// 		delDate: '23.05.10',
// 		datasets: [
// 			{
// 				label: '클릭 수',
// 				data: [20, 30, 2, 25, 0, 67, 77, 11, 90, 100, 110, 120],
// 				color: '#FFC770',
// 			},
// 		],
// 	},
// 	{
// 		id: '3',
// 		key: 'map',
// 		title: '팬밋업 장소',
// 		clickCount: 150,
// 		delDate: '23.05.10',
// 		datasets: [
// 			{
// 				label: '클릭 수',
// 				data: [200, 300, 20, 250, 0, 67, 77, 110, 90, 100, 110, 120],
// 				color: '#FFC770',
// 			},
// 		],
// 	},
// 	{
// 		id: '4',
// 		key: 'text',
// 		title: '협업 제안 📨',
// 		clickCount: 80,
// 		delDate: '23.05.10',
// 		datasets: [
// 			{
// 				label: '클릭 수',
// 				data: [20, 30, 2, 25, 0, 67, 77, 11, 90, 100, 110, 120],
// 				color: '#FFC770',
// 			},
// 		],
// 	},
// ];
defineExpose({ openModal });
</script>

<style lang="scss" scoped>
.analytics-modal-body {
	width: 100%;

	.info-text {
		margin-bottom: 12px;
		color: var(--color-icon-subtle, #4f4f4f);
		font: var(--typo-body-md);
	}

	.block-wrapper {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
}
</style>
