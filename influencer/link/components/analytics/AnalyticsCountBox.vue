<template>
	<div class="analytics-count-box-comp">
		<div class="count-item">
			<div class="title">
				<div class="icon-wrapper user">
					<img src="/images/svg/icon-user.svg" class="icon" alt="icon-user" />
				</div>
				방문 수
			</div>
			<div class="count">{{ formatNumberUnit(summary?.totalPv) }}</div>
		</div>
		<div class="count-bar"></div>
		<div class="count-item">
			<div class="title">
				<div class="icon-wrapper mouse">
					<img src="/images/svg/icon-mouse.svg" class="icon" alt="icon-mouse" />
				</div>
				클릭 수
			</div>
			<div class="count">{{ formatNumberUnit(summary?.totalClickCnt) }}</div>
		</div>
		<div class="count-bar"></div>
		<div class="count-item">
			<div class="title">
				<div class="icon-wrapper chart">
					<img src="/images/svg/icon-chart.svg" class="icon" alt="icon-chart" />
				</div>
				클릭률
			</div>
			<div class="count">{{ summary?.rate }}</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import { formatNumberUnit } from '~/composables/inputFilter';

defineProps<{
	summary: MltlnSummaryDto;
}>();
</script>

<style lang="scss" scoped>
.analytics-count-box-comp {
	display: flex;
	// max-width: 1114px;
	padding: var(--spacing-24);
	justify-content: center;
	align-items: flex-start;
	gap: var(--spacing-16);
	align-self: stretch;

	border-radius: var(--spacing-16);
	background: var(--color-layer-neutral-02);

	@media (max-width: 768px) {
		// 모바일
		padding: var(--spacing-12) var(--spacing-16);
		align-items: center;
		gap: var(--spacing-12);
		align-self: stretch;
		border-radius: var(--spacing-12);
		background: var(--color-layer-neutral-03);
	}

	.count-bar {
		display: none;
		@media (max-width: 768px) {
			display: block;
			border-left: 1px solid #d9d9d9;
			width: 1px;
			height: 44px;
		}
	}

	.count-item {
		display: flex;
		flex-direction: column;
		display: flex;
		padding: var(--spacing-20) var(--spacing-32) var(--spacing-20) var(--spacing-24);
		justify-content: space-between;
		align-items: flex-start;
		flex: 1 0 0;
		border-radius: var(--spacing-12);
		border: 1px solid var(--color-border-default);
		background: var(--color-layer-neutral-01);

		@media (max-width: 768px) {
			padding: 0;
			border: none;
			background: transparent;
			gap: 8px;
		}
		.title {
			display: flex;
			align-items: center;
			gap: 20px;
			color: var(--color-text-default);
			font: var(--typo-title-md-bold);
			@media (max-width: 768px) {
				gap: 4px;
				font: var(--typo-caption-md-bold);
			}
			.icon-wrapper {
				display: flex;
				padding: var(--spacing-8);
				align-items: center;
				justify-content: center;
				gap: 8px;
				width: 26px;
				height: 26px;
				border-radius: var(--borderRadius-full);

				&.user {
					background: #987bd1;
				}
				&.mouse {
					background: var(--color-orange-30);
				}
				&.chart {
					background: #89a9ff;
				}
				@media (max-width: 768px) {
					width: 16px;
					height: 16px;
					background: transparent !important;
				}

				.icon {
					filter: invert(99%) sepia(1%) saturate(3477%) hue-rotate(217deg) brightness(117%)
						contrast(100%);
					@media (max-width: 768px) {
						filter: invert(17%) sepia(10%) saturate(17%) hue-rotate(8deg) brightness(102%)
							contrast(90%);
					}
				}
			}
		}

		.count {
			width: 100%;
			color: var(--color-text-default);
			text-align: right;
			text-overflow: ellipsis;
			white-space: nowrap;
			font: var(--typo-display-sm);
			@media (max-width: 768px) {
				font: var(--typo-title-lg-bold);
			}
		}
	}
}
</style>
