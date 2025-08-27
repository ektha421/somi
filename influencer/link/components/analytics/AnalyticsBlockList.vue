<template>
	<div class="analytics-block-list-comp">
		<div class="title-wrapper">
			<div>블록 목록</div>
			<div class="right-wrapper">
				<div class="right-btn-wrapper">
					<BaseButton
						v-if="delBlockList.length > 0"
						label="삭제 블록 지표 보기"
						type="outlined"
						size="xs"
						@click="openModal"
					/>
				</div>
				<BaseSelectbox
					id="selectbox"
					v-model="searchOptions.sortType"
					:list="SORT_OPTIONS"
					size="xs"
					align="right"
					placeholder="Placeholder"
					@select-handler="() => emit('refresh-data')"
				>
					<template #option="{ item }">
						{{ item }}
					</template>
				</BaseSelectbox>
			</div>
		</div>
		<div class="block-list-wrapper">
			<AnalyticsBlock v-for="block in blockList" :key="block.id" :item="block" />
		</div>
		<AnalyticsModal ref="analyticsModal" :block-list="delBlockList" />
	</div>
</template>
<script setup lang="ts">
import BaseButton from '~/components/common/BaseButton.vue';
import BaseSelectbox from '~/components/common/BaseSelectbox.vue';
import AnalyticsBlock from './AnalyticsBlock.vue';
import AnalyticsModal from './AnalyticsModal.vue';

const analyticsModal = ref<InstanceType<typeof AnalyticsModal> | null>(null);
const { searchOptions } = useLinkAnalyticsStore();

// emit 정의
const emit = defineEmits<{
	'refresh-data': [];
}>();

const props = defineProps<{
	items: MltlnSticsBlockDto[];
	delItems: MltlnDelBlockDto[];
}>();

const SORT_OPTIONS = [
	{ label: '블록 순서 순', value: 'BLOCK' },
	{ label: '클릭 높은 순', value: 'CLICK' },
];

function transformChartData(detailList: MltlnBlockClickCntDto[]) {
	const labels = detailList.map(item => item.date);
	const clickCntData = detailList.map(item => item.clickCnt);

	const datasets = [
		{
			label: '클릭 수',
			data: clickCntData,
			color: '#FFC770',
		},
	];

	return { labels, datasets };
}

const blockList = computed(() => {
	if (props.items && props.items.length > 0) {
		return props.items.map((item, index) => ({
			id: index,
			key: item.blockType,
			title: item.blockInfo,
			clickCount: item.clickCnt,
			clickRate: item.rate,
			status: item.visibleYn === 'Y',
			delDate: '',
			datasets: transformChartData(item.detailList).datasets,
			labels: transformChartData(item.detailList).labels,
		}));
	}
	return [];
});

const delBlockList = computed(() => {
	if (props.delItems && props.delItems.length > 0) {
		return props.delItems.map((item, index) => ({
			id: index,
			key: item.blockType,
			title: item.blockInfo,
			clickCount: item.clickCnt,
			clickRate: null,
			delDate: item.deleteScheduledDate,
			operationPeriod: item.operationPeriod,
			datasets: transformChartData(item.detailList).datasets,
			labels: transformChartData(item.detailList).labels,
		}));
	}
	return [];
});

const openModal = () => {
	if (analyticsModal.value !== null) {
		analyticsModal.value.openModal();
	}
};
</script>

<style lang="scss" scoped>
.analytics-block-list-comp {
	width: 100%;
	display: flex;
	flex-direction: column;
	gap: 16px;
	@media (max-width: 768px) {
		gap: 8px;
	}
	.title-wrapper {
		display: flex;
		justify-content: space-between;
		align-items: center;

		color: var(--color-text-default, #111);
		font: var(--typo-title-lg-bold);

		@media (max-width: 768px) {
			flex-direction: column;
			gap: 2px;
			align-items: flex-start;
		}
		.right-wrapper {
			display: flex;
			gap: 8px;
			@media (max-width: 768px) {
				width: 100%;
				justify-content: space-between;
			}
		}
	}

	.block-list-wrapper {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: var(--spacing-12);
		align-self: stretch;
	}
}
</style>
