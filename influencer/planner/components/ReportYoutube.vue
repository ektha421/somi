<template>
	<!-- s: 유튜브 리포트 -->
	<div class="report-content-wrapper">
		<div class="chart-wrapper">
			<!-- s: 구독자 증감율 차트 -->
			<BaseCard
				class="rate-base-card"
				title="구독자 증감율"
				:class="checkRateStyle(snsReportData?.ytbDtlDto?.subscRateDto?.subscRate)"
				:sub-text="`${snsReportData?.ytbDtlDto?.subscRateDto?.subscRate ?? 0}%`"
			>
				<template #content>
					<BarChart v-if="subscRateDto?.labels?.length" :chart-data="subscRateDto" />
					<!-- s: 데이터 없을 때 처리 -->
					<BlurContent
						v-if="isEmptyMap['subsc']"
						title="최근 데이터를<br/>확인할 수 있는<br/>게시물이 없어요 🥲<br/><br/>최근 데이터가 생기면<br/>분석해 드려요!"
						font-size="sm"
					/>
				</template>
			</BaseCard>
			<!-- e: 구독자 증감율 차트 -->

			<!-- s: 좋아요 비율 차트 -->
			<BaseCard
				class="rate-base-card"
				title="좋아요 비율"
				:class="checkRateStyle(snsReportData?.ytbDtlDto?.likePctDto?.likePct)"
				:sub-text="`${snsReportData?.ytbDtlDto?.likePctDto?.likePct ?? 0}%`"
			>
				<template #tooltip>
					<svgo-icon-tooltip filled class="line-tooltip cursor-pointer" />
					<BaseTooltip
						text="최근 좋아요가 하나도 없을 경우<br/>'0' 으로 표기될 수 있어요!"
						position="bottom"
						target-selector=".line-tooltip"
						width="200px"
						:gap="4"
					/>
				</template>
				<template #content>
					<BarChart v-if="likePctDto?.labels?.length" :chart-data="likePctDto" />
					<!-- s: 데이터 없을 때 처리 -->
					<BlurContent
						v-if="isEmptyMap['like']"
						title="게시물에 대한<br/>최근 반응이 없어요 🥲<br/>반응이 생기면<br/>분석해 드려요!"
						font-size="sm"
					/>
				</template>
			</BaseCard>
			<!-- e: 좋아요 비율 차트 -->

			<!-- s: 채널 참여율 -->
			<BaseCard title="채널 참여율" sub-text="최근 7일 기준">
				<template #content>
					<div class="engagement-wrapper">
						<div class="rate">{{ channelRateDto?.postAvgRate }}%</div>
						<div class="engagement-box">
							<dl class="engagement-list">
								<dt>게시물 평균 조회</dt>
								<dd>{{ channelRateDto?.viewCnt.toLocaleString() }}</dd>
							</dl>
							<dl class="engagement-list">
								<dt>
									평균 시청 지속 시간(분) <svgo-question-filled filled class="watch-icon" />
									<BaseTooltip
										text="평균 시청 지속 지간은 데이터가<br/>생성되는데 1~2일 소요가 될 수 있어요"
										position="bottom"
										target-selector=".watch-icon"
										width="200px"
										:gap="4"
									/>
								</dt>
								<dd>{{ channelRateDto?.watchedMinute.toLocaleString() }}</dd>
							</dl>
							<dl class="engagement-list">
								<dt>게시물 평균 참여</dt>
								<dd>{{ channelRateDto?.postAvgCnt.toLocaleString() }}</dd>
							</dl>
							<div class="detail-list-box">
								<dl class="detail-list">
									<dt>평균 좋아요</dt>
									<dd>{{ channelRateDto?.likeCnt.toLocaleString() }}</dd>
								</dl>
								<dl class="detail-list">
									<dt>평균 댓글</dt>
									<dd>{{ channelRateDto?.commentsCnt.toLocaleString() }}</dd>
								</dl>
							</div>
						</div>
					</div>
					<!-- 게시물 없을 때 처리 -->
					<BlurContent
						v-if="isEmptyMap['channel']"
						title="최근 7일 내 올린<br/> 게시물이 없어요 🥲<br/>게시물을 올리면<br/> 참여율을 분석해 드려요!"
						font-size="sm"
					/>
				</template>
			</BaseCard>
			<!-- e: 채널 참여율 -->
		</div>

		<!-- s: 최근 7일 BEST 콘텐츠 -->
		<div class="best-content-wrapper">
			<div class="title-wrapper">
				<span class="section-title">최근 7일 BEST 콘텐츠</span>
				<div class="sort-box">
					<BaseSelectbox
						id="selectbox"
						v-model="sortBestContent"
						:list="sortOptions"
						size="xs"
						:scroll-size="288"
						@select-handler="handleChangeSort"
					>
						<template #option="{ item }">
							{{ item }}
						</template></BaseSelectbox
					>
				</div>
			</div>
			<div
				class="img-card-wrapper"
				:style="{ overflowX: isEmptyMap['content'] ? 'hidden' : 'auto' }"
			>
				<ImageCardFlexible
					v-for="(content, i) in bestContents"
					:key="i"
					:info-data="content"
					:sns-type="selectedProfile?.snsType"
					card-type="16:9"
				/>
				<!-- 게시물 없을 때 처리 -->
				<BlurContent
					v-if="isEmptyMap['content']"
					title=" 최근 7일 내 올린<br/> 게시물이 없어요 🥲<br/> 게시물을 올리면<br/> BEST 콘텐츠를 보여드려요!"
					font-size="md"
				/>
			</div>
		</div>
		<!-- s: 최근 7일 BEST 콘텐츠 -->

		<!-- s: 채널 보고서 -->
		<div class="title-wrapper">
			<span class="section-title">채널 보고서 <strong>* 최근 30일 기준</strong></span>
		</div>
		<div class="chart-wrapper">
			<!-- s: 쇼츠 N개의 조회 수 비율 -->
			<BaseCard
				:title="`쇼츠 <span class='point'>${snsReportData?.ytbDtlDto?.ytbReportDto?.shortFormCnt ?? 0}</span>개의 조회 수 비율`"
				class="base-card custom-text"
			>
				<template #content>
					<DoughnutChart v-if="shortFormDto?.labels?.length" :chart-data="shortFormDto" />
					<!-- s: 게시물 없을 때 처리 -->
					<BlurContent
						v-if="isEmptyMap['short']"
						title="30일 내 올린<br/> 게시물이 없어요 🥲<br/> 게시물을 올리면<br/> 분석 데이터를 보여드려요!"
						font-size="sm"
					/>
					<!-- e: 게시물 없을 때 처리 -->
				</template>
			</BaseCard>
			<!-- e: 쇼츠 N개의 조회 수 비율 -->

			<!-- s: 롱폼 N개의 조회 수 비율 -->
			<BaseCard
				:title="`롱폼 <span class='point'>${snsReportData?.ytbDtlDto?.ytbReportDto?.longFormCnt ?? 0}</span>개의 조회 수 비율`"
				class="base-card custom-text"
			>
				<template #content>
					<DoughnutChart v-if="longFormDto?.labels?.length" :chart-data="longFormDto" />
					<!-- s: 게시물 없을 때 처리 -->
					<BlurContent
						v-if="isEmptyMap['long']"
						title="30일 내 올린<br/> 게시물이 없어요 🥲<br/> 게시물을 올리면<br/> 분석 데이터를 보여드려요!"
						font-size="sm"
					/>
					<!-- e: 게시물 없을 때 처리 -->
				</template>
			</BaseCard>
			<!-- e: 롱폼 N개의 조회 수 비율 -->

			<!-- s: 최근 일주일 조회 수 추이 -->
			<BaseCard title="최근 일주일 조회 수 추이" class="base-card">
				<template #tooltip>
					<svgo-icon-tooltip filled class="channel-tooltip cursor-pointer" />
					<BaseTooltip
						text="전체 영상에 대한 최근 일주일간의 조회 수"
						position="bottom"
						target-selector=".channel-tooltip"
						width="200px"
						:gap="4"
					/>
				</template>
				<template #content>
					<BarChartGroup :chart-data="weekViewList" />
					<!-- s: 게시물 없을 때 처리 -->
					<BlurContent
						v-if="isEmptyMap['week']"
						title="30일 내 올린<br/> 게시물이 없어요 🥲<br/> 게시물을 올리면<br/> 분석 데이터를 보여드려요!"
						font-size="sm"
					/>
					<!-- e: 게시물 없을 때 처리 -->
				</template>
			</BaseCard>
			<!-- e: 최근 일주일 조회 수 추이 -->
		</div>
		<!-- e: 팔로워 분석 -->
	</div>
	<!-- e: 유튜브 리포트 -->
</template>

<script setup lang="ts">
import BaseCard from '~/components/common/BaseCard.vue';
import BaseSelectbox from '~/components/common/BaseSelectbox.vue';
import BarChart from '~/components/chart/BarChart.vue';
import DoughnutChart from '@/components/chart/DoughnutChart.vue';
import BlurContent from '~/components/BlurContent.vue';
import ImageCardFlexible from '~/components/ImageCardFlexible.vue';
import BaseTooltip from '~/components/common/BaseTooltip.vue';

import { storeToRefs } from 'pinia';
import {
	mockSubscChartData,
	mockLikeChartData,
	mockShortChartData,
	mockLongChartData,
	mockWeekChartData,
	mockBestContentList,
	mockChannelData,
} from '~/assets/fakeData/plannerData';
import { useMainStore } from '~/stores/mainStore';
import { usePlannerStore } from '~/stores/plannerStore';
import type { ChartData } from 'chart.js'; // chart.js 타입 활용 추천
import BarChartGroup from '~/components/chart/BarChartGroup.vue';

const { selectedProfile, userAccountList } = storeToRefs(useMainStore());
const plannerStore = usePlannerStore();

const snsReportData = ref<SnsReportData | null>(null); // 리포트 데이터
const channelRateDto = ref<ChannelRateDto | null>(null); // 채널 참여율 데이터
const bestContents = ref<SnsBestContentData[]>([]); // 최근 7일 BEST 콘텐츠

// 구독자 증가율 차트 데이터
const subscRateDto = ref<ChartData<'bar'>>({
	labels: [],
	datasets: [],
});

// 좋아요 비율 차트 데이터
const likePctDto = ref<ChartData<'bar'>>({
	labels: [],
	datasets: [],
});

// 쇼츠 조회 수 비율 데이터
const shortFormDto = ref<ChartData<'doughnut'>>({
	labels: [],
	datasets: [],
});

// 롱폼 조회 수 비율 데이터
const longFormDto = ref<ChartData<'doughnut'>>({
	labels: [],
	datasets: [],
});

// 최근 일주일 조회 수 추이
const weekViewList = ref<ChartData<'bar'>>({
	labels: [],
	datasets: [],
});

// 최근 7일 BEST 콘텐츠 정렬
const sortBestContent = ref('VIEWS');
const sortOptions = ref([
	{ label: '조회순', value: 'VIEWS' },
	{ label: '좋아요순', value: 'LIKE' },
]);

// 데이터가 없는지 확인
type EmptyType = 'subsc' | 'like' | 'channel' | 'content' | 'short' | 'long' | 'week';
const isEmptyMap: Ref<Record<EmptyType, boolean>> = ref({
	subsc: false,
	like: false,
	channel: false,
	content: false,
	short: false,
	long: false,
	week: false,
});

/** 계정 변경 감지  */
watch(
	() => selectedProfile.value,
	async newProfile => {
		if (newProfile) {
			await getReportData();
		}
	},
	{ deep: true },
);

/** 증가율, 감소율 스타일 */
const checkRateStyle = (rate: number | string | undefined | null): string | null => {
	if (rate == null) return null;
	return rate.toString().includes('-') ? 'red' : null;
};

/** 최근 7일 BEST 콘텐츠 정렬 변경 */
const handleChangeSort = async (value: string) => {
	const resContents = await plannerStore.getSnsBestContents(value);
	if (resContents) {
		// 데이터 있을 때
		bestContents.value = resContents;
	}
};

/** 분석 데이터 생성 */
const makeAnalysisData = (data: SnsReportData) => {
	// 초기화
	Object.keys(isEmptyMap.value).forEach(v => {
		return (isEmptyMap.value[v] = false);
	});

	// 구독자 증가율 차트 데이터
	const subscRateData = data?.ytbDtlDto?.subscRateDto || null;
	if (subscRateData !== null) {
		subscRateDto.value = {
			labels: [
				`저번 주 ${subscRateData.lastWeekSubscCnt >= 1000 ? (subscRateData.lastWeekSubscCnt / 1000).toFixed(1) + 'K' : subscRateData.lastWeekSubscCnt?.toLocaleString()}`,
				`이번 주 ${subscRateData.thisWeekSubscCnt >= 1000 ? (subscRateData.thisWeekSubscCnt / 1000).toFixed(1) + 'K' : subscRateData.thisWeekSubscCnt?.toLocaleString()}`,
			],
			datasets: [
				{
					backgroundColor: ['rgba(152, 123, 209, 0.40)', 'rgba(255, 140, 26, 0.40)'],
					borderColor: ['#B197FC', '#F4A261'],
					borderWidth: 2,
					borderRadius: 8, // 모서리 둥글게
					data: [subscRateData.lastWeekSubscCnt, subscRateData.thisWeekSubscCnt],
				},
			],
		};
	} else {
		isEmptyMap.value['subsc'] = true;
		subscRateDto.value = mockSubscChartData.value;
	}

	// 좋아요 비율 차트 데이터
	const likePctDtoData = data?.ytbDtlDto?.likePctDto || null;
	if (likePctDtoData !== null) {
		likePctDto.value = {
			labels: [
				`좋아요 ${likePctDtoData.totalLikeCnt >= 1000 ? (likePctDtoData.totalLikeCnt / 1000).toFixed(1) + 'K' : likePctDtoData.totalLikeCnt?.toLocaleString()}`,
				`싫어요 ${likePctDtoData.totalDislikeCnt >= 1000 ? (likePctDtoData.totalDislikeCnt / 1000).toFixed(1) + 'K' : likePctDtoData.totalDislikeCnt?.toLocaleString()}`,
			],
			datasets: [
				{
					backgroundColor: ['rgba(152, 123, 209, 0.40)', 'rgba(255, 140, 26, 0.40)'],
					borderColor: ['#B197FC', '#F4A261'],
					borderWidth: 2,
					borderRadius: 8, // 모서리 둥글게
					data: [likePctDtoData.totalLikeCnt, likePctDtoData.totalDislikeCnt],
				},
			],
		};
	} else {
		isEmptyMap.value['like'] = true;
		likePctDto.value = mockLikeChartData.value;
	}

	// 채널 참여율
	const channelRateDtoData = data?.ytbDtlDto?.channelRateDto || null;
	if (channelRateDtoData !== null) {
		channelRateDto.value = data.ytbDtlDto?.channelRateDto ?? null;
	} else {
		isEmptyMap.value['channel'] = true;
	}

	// 베스트 콘텐츠
	if (bestContents.value.length === 0) {
		// 베스트 콘텐츠 없을 때
		isEmptyMap.value['content'] = true;
		bestContents.value = mockBestContentList.value as SnsBestContentData[];
	} else {
		// 베스트 콘텐츠 있을 때
		isEmptyMap.value['content'] = false;
	}

	// 쇼츠 조회 수 비율 데이터
	const shortFormDtoData = data?.ytbDtlDto?.ytbReportDto?.shortFormList || null;
	if (shortFormDtoData !== null) {
		const validData = shortFormDtoData.filter(item => item.percentage >= 0);
		const labelMap: Record<string, string> = {
			'30초 미만': '30초 미만',
			'30초~1분': '30초~1분',
			'1~2분': '1~2분',
			'2~3분': '2~3분',
		};
		const colorMap: Record<string, string> = {
			'30초 미만': '#987BD1',
			'30초~1분': '#7DB2FF',
			'1~2분': '#B6E537',
			'2~3분': '#FFCC80',
		};
		shortFormDto.value = {
			labels: validData.map(item => `${labelMap[item.statKey]}`),
			datasets: [
				{
					data: validData.map(item => item.percentage),
					backgroundColor: validData.map(item => colorMap[item.statKey]),
					hoverBackgroundColor: validData.map(item => colorMap[item.statKey]),
					borderWidth: 0,
				},
			],
		};
	} else {
		isEmptyMap.value['short'] = true;
		shortFormDto.value = mockShortChartData.value;
	}

	// 롱폼 조회 수 비율 데이터
	const longFormDtoData = data?.ytbDtlDto?.ytbReportDto?.longFormList || null;
	if (longFormDtoData !== null) {
		const validData = longFormDtoData.filter(item => item.percentage >= 0);
		const labelMap: Record<string, string> = {
			'3~5분': '3~5분',
			'5~10분': '5~10분',
			'10~20분': '10~20분',
			'20분 이상': '20분 이상',
		};
		const colorMap: Record<string, string> = {
			'3~5분': '#987BD1',
			'5~10분': '#7DB2FF',
			'10~20분': '#B6E537',
			'20분 이상': '#FFCC80',
		};
		longFormDto.value = {
			labels: validData.map(item => `${labelMap[item.statKey]}`),
			datasets: [
				{
					data: validData.map(item => item.percentage),
					backgroundColor: validData.map(item => colorMap[item.statKey]),
					hoverBackgroundColor: validData.map(item => colorMap[item.statKey]),
					borderWidth: 0,
				},
			],
		};
	} else {
		isEmptyMap.value['long'] = true;
		longFormDto.value = mockLongChartData.value;
	}

	// 최근 일주일 조회 수 추이
	const weekViewListData = data?.ytbDtlDto?.weekViewList || null;
	if (weekViewListData !== null) {
		// 요일 순서 정의
		const weekOrder = ['월', '화', '수', '목', '금', '토', '일'];

		// 각 주차별로 데이터를 요일 순서대로 정렬
		const getWeekData = (weekRange: string) => {
			const weekData = weekViewListData.filter(item => item.weekRange === weekRange);

			// 요일 순서대로 정렬된 데이터 배열 생성
			return weekOrder.map(dayName => {
				const dayData = weekData.find(item => item.weekNm === dayName);
				return dayData ? dayData.viewCnt : 0; // 데이터가 없으면 0
			});
		};

		weekViewList.value = {
			labels: weekOrder, // ['월', '화', '수', '목', '금', '토', '일']
			datasets: [
				{
					label: '이전 일주일',
					backgroundColor: '#987BD1CC',
					data: getWeekData('lastWeek'),
				},
				{
					label: '최근 일주일',
					backgroundColor: '#FF8C1AB2',
					data: getWeekData('thisWeek'),
				},
			],
		};
	} else {
		isEmptyMap.value['week'] = true;
		weekViewList.value = mockWeekChartData.value;
	}
};

/**
 * 처음 페이지 진입 시 데이터 가져오기
 */
const getReportData = async () => {
	const resReport = await plannerStore.getSnsReport();
	const resContents = await plannerStore.getSnsBestContents(sortBestContent.value);
	// 최근 7일 BEST 콘텐츠 데이터
	if (resContents) {
		// 데이터 있을 때
		bestContents.value = resContents;
	} else {
		bestContents.value = [];
	}

	// 차트 데이터
	if (resReport) {
		// 데이터 있을 때
		snsReportData.value = resReport;
		makeAnalysisData(snsReportData.value);
	} else {
		// 데이터 없을 때
		subscRateDto.value = mockSubscChartData.value;
		likePctDto.value = mockLikeChartData.value;
		shortFormDto.value = mockShortChartData.value;
		longFormDto.value = mockLongChartData.value;
		weekViewList.value = mockWeekChartData.value;
		channelRateDto.value = mockChannelData.value;
	}
};

const initPage = async () => {
	if (selectedProfile.value?.snsType !== 'NAVERBLOG') {
		await getReportData();
	} else {
		const firstInstgAccnt = userAccountList.value.find(item => item.snsType !== 'NAVERBLOG');
		if (firstInstgAccnt) {
			const mainStore = useMainStore();
			await mainStore.getSnsAccountInfo(firstInstgAccnt);
			await getReportData();
		} else {
			// SNS 연동 안 했을 때
			subscRateDto.value = mockSubscChartData.value;
			likePctDto.value = mockLikeChartData.value;
			shortFormDto.value = mockShortChartData.value;
			longFormDto.value = mockLongChartData.value;
			weekViewList.value = mockWeekChartData.value;
			channelRateDto.value = mockChannelData.value;
		}
	}
};

onMounted(async () => {
	await initPage();
});

definePageMeta({
	middleware: 'auth',
});
</script>

<style lang="scss">
.cursor-pointer {
	cursor: pointer;
}
.sns-planner-detail-page {
	width: 100%;
	.sns-detail-wrapper {
		position: relative;
		.report-content-wrapper {
			position: relative;
		}
	}
	.title-wrapper {
		display: flex;
		height: 36px;
		padding: var(--spacing-4, 4px);
		justify-content: space-between;
		align-items: center;
		align-self: stretch;
		margin-bottom: 12px;
		margin-top: 40px;
		@media (max-width: 1280px) {
			margin-top: 32px;
			margin-left: 16px;
			margin-right: 16px;
			box-sizing: border-box;
		}
		.section-title {
			display: flex;
			align-items: center;
			font: var(--typo-title-lg-bold);
			strong {
				margin-left: 12px;
				color: var(--color-text-subtle, #454545);
				font: var(--typo-body-md);
			}
		}
	}
	.chart-wrapper {
		> .base-card {
			position: relative;
			flex: 1;
			box-sizing: border-box;
		}

		> .base-card:last-child {
			flex: 2;
		}

		// 태블릿 크기에서 추가 조정
		@media (max-width: 1700px) {
			> .base-card:last-child {
				flex: 1;
				min-width: 0;
			}
		}

		@media (max-width: 1280px) {
			flex-direction: column;
			background: transparent;
			padding: 0 16px 0;
			> .base-card {
				flex: unset !important;
				width: 100%;
				min-width: unset;
			}
		}
		.rate-base-card {
			.sub-text {
				font: var(--typo-title-lg-bold);
				color: var(--color-text-accent, #4258ff);
			}
			&.red {
				.sub-text {
					color: var(--color-support-error, #f83b3b);
				}
			}
		}
		.custom-text {
			.point {
				color: var(--color-text-accent, #4258ff);
			}
		}
	}

	.best-content-wrapper {
		.img-card-wrapper {
			position: relative;
			width: 100%;
			display: grid;
			grid-template-columns: repeat(5, 1fr);
			gap: 16px;
			&::-webkit-scrollbar {
				display: none;
			}
			@media (max-width: 1280px) {
				width: unset;
				overflow-x: auto;
				align-items: center;
				align-self: stretch;
				.hot-content-item {
					min-width: unset !important;
					padding: unset;
				}
			}
		}
	}
	.engagement-wrapper {
		.rate {
			color: var(--color-text-accent, #4258ff);
			text-align: center;
			font-family: Inter;
			font-size: 80px;
			font-style: normal;
			font-weight: 700;
			line-height: normal;
			@media (max-width: 1280px) {
				margin-bottom: 26px;
				font-size: 48px;
			}
		}
		.engagement-box {
			.engagement-list {
				display: flex;
				padding: var(--spacing-4, 4px) var(--spacing-16, 16px);
				justify-content: space-between;
				align-items: center;
				align-self: stretch;
				margin: 0;
				&:last-of-type {
					margin-bottom: 4px;
				}
				dt {
					font: var(--typo-body-lg);
					@media (max-width: 1280px) {
						font: var(--typo-body-md);
					}
				}
				dd {
					font: var(--typo-body-lg-bold);
					@media (max-width: 1280px) {
						font: var(--typo-body-md-bold);
					}
				}
			}
			.detail-list-box {
				padding: var(--spacing-12, 12px) var(--spacing-20, 20px);
				align-self: stretch;
				border-radius: var(--borderRadius-sm, 8px);
				border: 1px solid var(--color-border-default, #d6d6d6);
				background: var(--color-layer-neutral-02, #fafafa);

				.detail-list {
					display: flex;
					justify-content: space-between;
					align-items: center;
					align-self: stretch;
					&:not(:last-child) {
						margin-bottom: 8px;
					}
					margin: 0;
					dt {
						font: var(--typo-body-md);
						@media (max-width: 1280px) {
							font: var(--typo-caption-md-default);
						}
					}
					dd {
						font: var(--typo-body-md-bold);
						@media (max-width: 1280px) {
							font: var(--typo-caption-md-bold);
						}
					}
				}
			}
		}
	}
}
</style>
