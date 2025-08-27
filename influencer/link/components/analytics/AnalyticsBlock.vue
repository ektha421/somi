<template>
	<div class="analytics-block-comp">
		<BaseBlock>
			<template #header>
				<div class="block-header-wrapper">
					<div class="block-header-left">
						<div class="date-badge" v-if="item?.delDate">삭제예정일 {{ item.delDate }}</div>
						<div class="icon-wrapper">
							<img
								:src="blockTypeMeta[item?.key]?.icon"
								class="icon"
								:class="`tooltip${item?.id}`"
								alt="click"
							/>
							<BaseTooltip
								:text="blockTypeMeta[item?.key]?.label"
								position="bottom"
								:target-selector="`.tooltip${item?.id}`"
								width="200px"
								:gap="4"
							/>
						</div>
						<div class="title">
							<template v-if="item?.key === 'IMAGE'">
								<img
									:src="item.title"
									class="thumbnail-image"
									alt="썸네일 이미지"
									@error="e => (e.target.src = '/images/svg/thumbnail.svg')"
								/>
							</template>
							<template v-else>
								{{ item?.title }}
							</template>
						</div>
					</div>
					<div class="block-header-right">
						<div class="right-items">
							<div class="date-badge" v-if="item?.delDate">삭제예정일 {{ item.delDate }}</div>
							<div class="item" :class="`tooltip-click${item?.id}`">
								<img src="/images/svg/icon-mouse.svg" class="right-icon" alt="click" />
								{{ item?.clickCount }}
							</div>
							<BaseTooltip
								text="클릭수"
								position="bottom"
								:target-selector="`.tooltip-click${item?.id}`"
								width="200px"
								:gap="4"
							/>
							<div class="item" v-if="item?.clickRate" :class="`tooltip-rate${item?.id}`">
								<img src="/images/svg/icon-chart.svg" class="right-icon" alt="rate" />
								{{ item.clickRate }}
							</div>
							<BaseTooltip
								text="클릭률"
								position="bottom"
								:target-selector="`.tooltip-rate${item?.id}`"
								width="200px"
								:gap="4"
							/>
						</div>
						<BaseBadge
							v-if="item?.status !== undefined"
							:type="item.status ? 'on' : 'off'"
							:label="item.status ? 'ON' : 'OFF'"
						></BaseBadge>
					</div>
				</div>
			</template>
			<template #body>
				<LineChart
					:new-labels="item?.labels"
					:new-datasets="item?.datasets"
					:key="item?.clickCount"
				>
					<template #chart-header>
						<div class="chart-header-text" v-if="item?.operationPeriod">
							운영기간 : <br class="br-mo" />{{ item?.operationPeriod }}
						</div>
					</template>
				</LineChart>
			</template>
		</BaseBlock>
	</div>
</template>
<script setup lang="ts">
import BaseBlock from '~/components/common/BaseBlock.vue';
import BaseBadge from '~/components/common/BaseBadge.vue';
import BaseTooltip from '~/components/common/BaseTooltip.vue';
import LineChart from '~/components/chart/LineChart.vue';

import { blockTypeMeta } from '~/constants/link';

defineProps<{
	item?: {
		id: string;
		key: string;
		title: string;
		clickCount: number;
		clickRate: number;
		status: boolean;
		delDate: string;
		operationPeriod?: string;
		datasets: {
			label: string;
			data: number[];
			color: string;
		}[];
		labels: string[];
	};
}>();
</script>

<style lang="scss" scoped>
.analytics-block-comp {
	width: 100%;

	.block-header-wrapper {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;

		@media (max-width: 1280px) {
			flex-direction: column;
			align-items: flex-start;
			gap: 8px;
			margin: 10px 0;
		}
		.block-header-left {
			display: flex;
			align-items: center;
			gap: 8px;
			flex: 1;
			overflow: hidden;
			width: 100%;
			@media (max-width: 1280px) {
				align-items: flex-start;
			}
			.title {
				width: 100%;
				white-space: nowrap; // 한 줄로 고정
				overflow: hidden;
				color: var(--color-text-default, #111);
				text-overflow: ellipsis;
				font: var(--typo-body-lg-bold);
				@media (max-width: 1280px) {
					font: var(--typo-body-md-bold);
				}

				.thumbnail-image {
					width: 42px;
					height: 42px;
					border-radius: var(--borderRadius-x-sm, 4px);
					vertical-align: middle;
					@media (max-width: 1280px) {
						width: 32px;
						height: 32px;
					}
				}
			}
			.icon-wrapper {
				display: flex;
				.icon {
					width: 26px;
					height: 26px;
					@media (max-width: 1280px) {
						width: 20px;
						height: 20px;
					}
				}
			}
			.date-badge {
				display: flex;
				@media (max-width: 1280px) {
					display: none;
				}
			}
		}

		.block-header-right {
			margin-right: 8px;
			display: flex;
			gap: 8px;
			.right-items {
				display: flex;
				align-items: center;
				gap: 24px;
				margin: 0 20px;
				@media (max-width: 1280px) {
					gap: 12px;
					margin: 0;
				}
				.item {
					display: flex;
					align-items: center;
					gap: 8px;
					font: var(--typo-body-lg-bold);
					@media (max-width: 1280px) {
						gap: 2px;
						font: var(--typo-body-md-bold);
					}
				}
			}
			.right-icon {
				@media (max-width: 1280px) {
					width: 16px;
					height: 16px;
				}
			}
			.date-badge {
				display: none;
				@media (max-width: 1280px) {
					display: flex;
				}
			}

			@media (max-width: 1280px) {
				margin-right: 0;
				flex-direction: row-reverse;
			}
		}
	}

	.chart-header-text {
		color: var(--color-text-subtler, #6d6d6d);
		font: var(--typo-body-md);
	}

	.date-badge {
		flex-shrink: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 118px;
		height: 24px;
		border-radius: var(--borderRadius-x-sm, 4px);
		border: 1px solid var(--color-border-default, #d6d6d6);
		background: var(--color-layer-neutral-02, #fafafa);
		color: var(--color-text-subtler, #6d6d6d);
		text-overflow: ellipsis;
		font: var(--typo-caption-md-default);
		white-space: nowrap; // 한 줄로 고정
	}
}
</style>
