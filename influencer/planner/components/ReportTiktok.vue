<template>
	<!-- s: 틱톡 리포트 -->
	<div class="report-content-wrapper">
		<div class="chart-wrapper">
			<!-- s: 팔로워 증감율 차트 -->
			<BaseCard
				class="custom-sub-text"
				title="팔로워 증감율"
				:class="checkRateStyle(snsReportData?.tikTokDtlDto?.weekFollowersDto?.followersGrowthRate)"
				:sub-text="`${snsReportData?.tikTokDtlDto?.weekFollowersDto?.followersGrowthRate ?? 0}%`"
			>
				<template #content>
					<BarChart v-if="weekFollowersDto?.labels?.length" :chart-data="weekFollowersDto" />
					<!-- s: 데이터 없을 때 처리 -->
					<BlurContent
						v-if="isEmptyMap['follower']"
						title="최근 데이터를<br/>확인할 수 없어요 🥲<br/>연동 후 7일이 지나면<br/>증감율을 분석해 드려요!"
						font-size="sm"
					/>
				</template>
			</BaseCard>
			<!-- e: 구독자 증가율 차트 -->

			<!-- s: 조회수 증감율 차트 차트 -->
			<BaseCard
				class="custom-sub-text"
				title="조회수 증감율"
				:class="checkRateStyle(snsReportData?.tikTokDtlDto?.weekViewDto?.viewGrowthRate)"
				:sub-text="`${snsReportData?.tikTokDtlDto?.weekViewDto?.viewGrowthRate ?? 0}%`"
			>
				<template #content>
					<BarChart v-if="weekViewDto?.labels?.length" :chart-data="weekViewDto" />
					<!-- s: 데이터 없을 때 처리 -->
					<BlurContent
						v-if="isEmptyMap['view']"
						title="최근 7일 내 올린<br/>게시물이 없어요 🥲<br/>게시물을 올리면<br/>증감율을 분석해 드려요!"
						font-size="sm"
					/>
				</template>
			</BaseCard>
			<!-- e: 조회수 증감율 차트 차트 -->

			<!-- s: 계정 참여율 -->
			<BaseCard title="계정 참여율" sub-text="최근 7일 기준">
				<template #content>
					<div class="engagement-wrapper">
						<div class="rate">{{ channelRateDto?.postAvgRate }}%</div>
						<div class="engagement-box">
							<dl class="engagement-list">
								<dt>게시물 평균 조회</dt>
								<dd>{{ channelRateDto?.viewCnt.toLocaleString() }}</dd>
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
								<dl class="detail-list">
									<dt>평균 공유</dt>
									<dd>{{ channelRateDto?.shareCnt?.toLocaleString() }}</dd>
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
			<!-- e: 계정 참여율 -->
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
					card-type="9:16"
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

		<!-- s: 채널 분석 -->
		<div class="title-wrapper">
			<span class="section-title">채널 분석 <strong>* 최근 30일 기준</strong></span>
		</div>
		<div class="chart-wrapper">
			<!-- s: 영상 평균 구간별 비율 -->
			<BaseCard
				:title="`영상 평균 <span class='point'>${avgDuration}</span>의 구간별 비율`"
				class="custom-sub-text base-card"
			>
				<template #content>
					<DoughnutChart v-if="durationList?.labels?.length" :chart-data="durationList" />
				</template>
			</BaseCard>
			<!-- e: 영상 평균 구간별 비율 -->

			<!-- s: 영상 업로드 시간대 -->
			<BaseCard title="영상 업로드 시간대">
				<template #content>
					<BarChart
						v-if="hourList?.labels?.length"
						:chart-data="hourList"
						height="310px"
						type="hour"
					/>
				</template>
			</BaseCard>
			<!-- e: 영상 업로드 시간대 -->

			<!-- s: 게시물 없을 때 처리 -->
			<BlurContent
				v-if="isEmptyMap['analysis']"
				title="아직 채널 분석을 할 수 있는<br class='br-mo'/> 충분한 콘텐츠와 데이터가 나오지 않았어요<br/> 라운드클럽과 함께 성장 플랜을 진행하며<br/> 채널 분석을 위한<br class='br-mo'/> 다양한 콘텐츠를 올려볼까요?🔥"
				font-size="md"
			/>
			<!-- e: 게시물 없을 때 처리 -->
		</div>
		<!-- e: 채널 분석 -->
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

import { storeToRefs } from 'pinia';
import {
	mockSubscChartData,
	mockViewChartData,
	mockShortChartData,
	mockhourChartData,
	mockBestContentList,
	mockChannelData,
} from '~/assets/fakeData/plannerData';
import { useMainStore } from '~/stores/mainStore';
import { usePlannerStore } from '~/stores/plannerStore';
import type { ChartData } from 'chart.js'; // chart.js 타입 활용 추천

const { selectedProfile, userAccountList } = storeToRefs(useMainStore());
const plannerStore = usePlannerStore();

const snsReportData = ref<SnsReportData | null>(null); // 리포트 데이터
const channelRateDto = ref<ChannelRateDto | null>(null); // 계정 참여율 데이터
const bestContents = ref<SnsBestContentData[]>([]); // 최근 7일 BEST 콘텐츠

// 구독자 증감율 차트 데이터
const weekFollowersDto = ref<ChartData<'bar'>>({
	labels: [],
	datasets: [],
});

// 조회수 증감율 차트 데이터
const weekViewDto = ref<ChartData<'bar'>>({
	labels: [],
	datasets: [],
});

// 평균 영상 길이
const avgDuration = ref<string>('0');

// 평균 영상별 길이 데이터
const durationList = ref<ChartData<'doughnut'>>({
	labels: [],
	datasets: [],
});

// 영상 업로드 시간대
const hourList = ref<ChartData<'bar'>>({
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
type EmptyType = 'follower' | 'view' | 'channel' | 'content' | 'analysis';
const isEmptyMap: Ref<Record<EmptyType, boolean>> = ref({
	follower: false,
	view: false,
	channel: false,
	content: false,
	analysis: false,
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

	// 구독자 증감율 데이터
	const weekFollowersDtoData = data?.tikTokDtlDto?.weekFollowersDto || null;
	if (weekFollowersDtoData !== null) {
		weekFollowersDto.value = {
			labels: [
				`저번 주 팔로워 ${weekFollowersDtoData.lastWeekFollowers >= 1000 ? (weekFollowersDtoData.lastWeekFollowers / 1000).toFixed(1) + 'K' : weekFollowersDtoData.lastWeekFollowers.toLocaleString()}`,
				`이번 주 팔로워 ${weekFollowersDtoData.thisWeekFollowers >= 1000 ? (weekFollowersDtoData.thisWeekFollowers / 1000).toFixed(1) + 'K' : weekFollowersDtoData.thisWeekFollowers.toLocaleString()}`,
			],
			datasets: [
				{
					backgroundColor: ['rgba(152, 123, 209, 0.40)', 'rgba(255, 140, 26, 0.40)'],
					borderColor: ['#B197FC', '#F4A261'],
					borderWidth: 2,
					borderRadius: 8, // 모서리 둥글게
					data: [weekFollowersDtoData.lastWeekFollowers, weekFollowersDtoData.thisWeekFollowers],
				},
			],
		};
	} else {
		isEmptyMap.value['follower'] = true;
		weekFollowersDto.value = mockSubscChartData.value;
	}

	// 조회수 증감율 데이터
	const weekViewDtoData = data?.tikTokDtlDto?.weekViewDto || null;
	if (weekViewDtoData !== null) {
		weekViewDto.value = {
			labels: [
				`저번 주 조회수 ${weekViewDtoData.lastWeekView >= 1000 ? (weekViewDtoData.lastWeekView / 1000).toFixed(1) + 'K' : weekViewDtoData.lastWeekView.toLocaleString()}`,
				`이번 주 조회수 ${weekViewDtoData.thisWeekView >= 1000 ? (weekViewDtoData.thisWeekView / 1000).toFixed(1) + 'K' : weekViewDtoData.thisWeekView.toLocaleString()}`,
			],
			datasets: [
				{
					backgroundColor: ['rgba(152, 123, 209, 0.40)', 'rgba(255, 140, 26, 0.40)'],
					borderColor: ['#B197FC', '#F4A261'],
					borderWidth: 2,
					borderRadius: 8, // 모서리 둥글게
					data: [weekViewDtoData.lastWeekView, weekViewDtoData.thisWeekView],
				},
			],
		};
	} else {
		isEmptyMap.value['view'] = true;
		weekViewDto.value = mockViewChartData.value;
	}

	// 채널 참여율
	const channelRateDtoData = data?.tikTokDtlDto?.channelRateDto || null;
	if (channelRateDtoData !== null) {
		channelRateDto.value = data.tikTokDtlDto?.channelRateDto ?? null;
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

	// 채널 분석
	const tikTokReportDtoData = data?.tikTokDtlDto?.tikTokReportDto || null;
	if (tikTokReportDtoData !== null) {
		avgDuration.value = formatDuration(tikTokReportDtoData.avgDuration.toLocaleString() ?? 0); // 평균 영상 길이
		// 영상별 길이
		const durationData = tikTokReportDtoData.durationList;
		const labelMap: Record<string, string> = {
			'30초미만': '30초미만',
			'1분미만': '1분미만',
			'1분이상': '1분이상',
		};
		const colorMap: Record<string, string> = {
			'30초미만': '#987BD1',
			'1분미만': '#FFC770',
			'1분이상': '#89A9FF',
		};
		durationList.value = {
			labels: durationData.map(item => `${labelMap[item.statKey]}`),
			datasets: [
				{
					data: durationData.map(item => item.percentage),
					backgroundColor: durationData.map(item => colorMap[item.statKey]),
					hoverBackgroundColor: durationData.map(item => colorMap[item.statKey]),
					borderWidth: 0,
				},
			],
		};

		// 영상 업로드 시간대
		const hourData = tikTokReportDtoData.hourList;
		const labelMap2: Record<string, string> = {
			오전: '오전',
			오후: '오후',
			저녁: '저녁',
			새벽: '새벽',
		};
		const colorMap2: Record<string, string> = {
			오전: '#987BD166',
			오후: '#FF8C1A66',
			저녁: '#4258FF40',
			새벽: '#20C75966',
		};
		hourList.value = {
			labels: hourData.map(item => `${labelMap2[item.statKey]}`),
			datasets: [
				{
					data: hourData.map(item => item.value),
					backgroundColor: hourData.map(item => colorMap2[item.statKey]),
					borderColor: ['#20C759', '#987BD1', '#FF8C1A', '#4258FF'],
					borderWidth: 2, // 테두리 두께 지정
					borderRadius: 6,
				},
			],
		};
	} else {
		isEmptyMap.value['analysis'] = true;
		durationList.value = mockShortChartData.value;
		hourList.value = mockhourChartData.value;
	}
};

/** 분,초로 변환 */
const formatDuration = (seconds: number): string => {
	const sec = Math.floor(seconds);

	if (sec >= 60) {
		const minutes = Math.floor(sec / 60);
		const remainingSeconds = sec % 60;
		return remainingSeconds === 0 ? `${minutes}분` : `${minutes}분 ${remainingSeconds}초`;
	} else {
		return `${sec}초`;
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
		weekFollowersDto.value = mockSubscChartData.value;
		weekViewDto.value = mockViewChartData.value;
		durationList.value = mockShortChartData.value;
		hourList.value = mockhourChartData.value;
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
			weekFollowersDto.value = mockSubscChartData.value;
			weekViewDto.value = mockViewChartData.value;
			durationList.value = mockShortChartData.value;
			hourList.value = mockhourChartData.value;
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
		.custom-sub-text {
			.point {
				color: var(--color-text-accent, #4258ff);
			}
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
