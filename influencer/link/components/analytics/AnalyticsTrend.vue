<template>
	<div class="analytics-trend">
		<div class="title">통계 추이</div>
		<div class="chart-box">
			<LineChart
				v-if="props.detailList && props.detailList.length > 0"
				:key="chartData.labels.join(',')"
				:new-labels="chartData.labels"
				:new-datasets="chartData.datasets"
			/>
		</div>
	</div>
</template>
<script setup lang="ts">
import LineChart from '~/components/chart/LineChart.vue';

const props = defineProps<{
	detailList: MltlnPeriodStatDto[];
}>();

function transformChartData(detailList: MltlnPeriodStatDto[]) {
	const labels = detailList.map(item => item.date);
	const pvData = detailList.map(item => item.pv);
	const clickCntData = detailList.map(item => item.clickCnt);

	const datasets = [
		{
			label: '방문 수',
			data: pvData,
			color: '#987BD1',
		},
		{
			label: '클릭 수',
			data: clickCntData,
			color: '#FFC770',
		},
	];

	return { labels, datasets };
}

const chartData = computed(() => transformChartData(props.detailList));
</script>

<style lang="scss" scoped>
.analytics-trend {
	width: 100%;
	display: flex;
	flex-direction: column;
	gap: 16px;
	.title {
		color: var(--color-text-default, #111);
		font: var(--typo-title-lg-bold);
	}
	.chart-box {
		display: flex;
		padding: var(--spacing-24);
		flex-direction: column;
		align-items: flex-end;
		gap: var(--spacing-8, 8px);
		align-self: stretch;
		border-radius: var(--spacing-12, 12px);
		border: 1px solid var(--color-border-default, #d6d6d6);
	}
}
</style>
