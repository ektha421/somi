<template>
	<!-- s: 인스타그램 리포트 -->
	<div class="report-content-wrapper">
		<div class="chart-wrapper">
			<!-- s: 팔로워/팔로잉 차트 -->
			<BaseCard title="팔로워/팔로잉">
				<template #content>
					<BarChart v-if="followChartData?.labels?.length" :chart-data="followChartData" />
					<!-- 팔로워/팔로잉 없을 때 처리 -->
					<BlurContent
						v-if="isEmptyMap['follow']"
						title="팔로워/팔로잉이 없어요 🥲<br/> 팔로우를 추가하면 통계데이터를 보여드려요!"
						font-size="md"
					/>
				</template>
			</BaseCard>
			<!-- e: 팔로워/팔로잉 차트 -->

			<!-- s: 게시물 참여율 -->
			<BaseCard title="게시물 참여율" sub-text="최근 7일 기준">
				<template #content>
					<div class="engagement-wrapper">
						<div class="rate">{{ engagementRate }}%</div>
						<div class="engagement-box">
							<dl class="engagement-list">
								<dt>게시물 평균 조회</dt>
								<dd>{{ reportUserInfo?.viewCnt.toLocaleString() }}</dd>
							</dl>
							<dl class="engagement-list">
								<dt>게시물 평균 참여</dt>
								<dd>{{ reportUserInfo?.engagementRate.toLocaleString() }}</dd>
							</dl>
							<div class="detail-list-box">
								<dl class="detail-list">
									<dt>평균 좋아요</dt>
									<dd>{{ reportUserInfo?.likeCnt.toLocaleString() }}</dd>
								</dl>
								<dl class="detail-list">
									<dt>평균 댓글</dt>
									<dd>{{ reportUserInfo?.commentsCnt.toLocaleString() }}</dd>
								</dl>
								<dl class="detail-list">
									<dt>평균 공유</dt>
									<dd>{{ reportUserInfo?.shareCnt?.toLocaleString() }}</dd>
								</dl>
							</div>
						</div>
					</div>
					<!-- 게시물 없을 때 처리 -->
					<BlurContent
						v-if="isEmptyMap['content']"
						title="최근 7일 내 올린 게시물의<br/> 정보를 확인할 수 없어요 🥲"
						font-size="md"
					/>
				</template>
			</BaseCard>
			<!-- e: 게시물 참여율 -->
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
				<ImageCard
					v-for="(content, i) in bestContents"
					:key="i"
					:info-data="content"
					:sns-type="selectedProfile?.snsType"
					card-type="hotContent"
				/>
				<!-- 게시물 없을 때 처리 -->
				<BlurContent
					v-if="isEmptyMap['content']"
					title="최근 7일 내 올린 게시물의<br/> 정보를 확인할 수 없어요 🥲"
					font-size="md"
				/>
			</div>
		</div>
		<!-- s: 최근 7일 BEST 콘텐츠 -->

		<!-- s: 팔로워 분석 -->
		<div class="title-wrapper">
			<span class="section-title">팔로워 분석</span>
		</div>
		<div class="chart-wrapper">
			<!-- s: 성별 비율 -->
			<BaseCard title="성별 비율">
				<template #content>
					<DoughnutChart v-if="genderChartData?.labels?.length" :chart-data="genderChartData" />
				</template>
			</BaseCard>
			<!-- e: 성별 비율 -->

			<!-- s: 연령별 분포도 -->
			<BaseCard title="연령별 분포도">
				<template #content>
					<HorizontalBarChart v-if="ageChartData?.labels?.length" :chart-data="ageChartData" />
				</template>
			</BaseCard>
			<!-- e: 연령별 성별 분포도 -->

			<!-- s: 지역 분포도 -->
			<BaseCard title="지역 분포도">
				<template #content>
					<ProgressChart v-if="cityChartData?.length" :chart-data="cityChartData" />
				</template>
			</BaseCard>
			<!-- e: 지역 분포도 -->

			<!-- s: 팔로워 없을 때 처리 -->
			<BlurContent
				v-if="isEmptyMap['follow']"
				title="팔로워가 없어요 🥲<br/> 팔로워가 모이면 통계데이터를 보여드려요!"
				font-size="md"
			/>
			<!-- e: 팔로워 없을 때 처리 -->

			<!-- s: 팔로워 분석 없을 때 처리 -->
			<BlurContent
				v-if="isEmptyMap['followAnalysis']"
				title="팔로워가 부족해요 🥲<br/> 팔로워가 모이면 통계데이터를 보여드려요!"
				font-size="md"
			/>
			<!-- e: 팔로워 분석 없을 때 처리 -->
		</div>
		<!-- e: 팔로워 분석 -->
	</div>
	<!-- e: 인스타그램 리포트 -->
</template>

<script setup lang="ts">
import BaseCard from '~/components/common/BaseCard.vue';
import BaseSelectbox from '~/components/common/BaseSelectbox.vue';
import BarChart from '~/components/chart/BarChart.vue';
import DoughnutChart from '@/components/chart/DoughnutChart.vue';
import HorizontalBarChart from '~/components/chart/HorizontalBarChart.vue';
import ProgressChart from '@/components/chart/ProgressChart.vue';
import BlurContent from '~/components/BlurContent.vue';

import { storeToRefs } from 'pinia';
import {
	mockAgeChartData,
	mockCityChartData,
	mockFollowChartData,
	mockGenderChartData,
	mockReportUserInfo,
	mockBestContentList,
} from '~/assets/fakeData/plannerData';
import { useMainStore } from '~/stores/mainStore';
import { usePlannerStore } from '~/stores/plannerStore';
import type { ChartData } from 'chart.js'; // chart.js 타입 활용 추천

const { selectedProfile, userAccountList } = storeToRefs(useMainStore());
const plannerStore = usePlannerStore();

const snsReportData = ref<SnsReportData | null>(null); // 리포트 데이터
const reportUserInfo = ref<ReportUserInfo | null>(null); // 팔로워/팔로잉 및 게시물 참여율 데이터
const engagementRate = ref<number | null>(null); // 게시물 참여수
const bestContents = ref<SnsBestContentData[]>([]); // 최근 7일 BEST 콘텐츠

// 팔로워/팔로잉 차트 데이터
const followChartData = ref<ChartData<'bar'>>({
	labels: [],
	datasets: [],
});

// 성별 비율 차트 데이터
const genderChartData = ref<ChartData<'doughnut'>>({
	labels: [],
	datasets: [],
});

// 연령별 성별 분포도 데이터
const ageChartData = ref<ChartData<'bar'>>({
	labels: [],
	datasets: [],
});

// 지역 분포도 데이터
const cityChartData = ref<CityChartData[]>(); // 지역 분포도 데이터

// 최근 7일 BEST 콘텐츠 정렬
const sortBestContent = ref('VIEWS');
const sortOptions = ref([
	{ label: '조회순', value: 'VIEWS' },
	{ label: '좋아요순', value: 'LIKE' },
]);

// 데이터가 없는지 확인
type EmptyType = 'follow' | 'content' | 'followAnalysis';
const isEmptyMap = ref<Record<EmptyType, boolean>>({
	follow: false,
	content: false,
	followAnalysis: false,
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

/** 최근 7일 BEST 콘텐츠 정렬 변경 */
const handleChangeSort = async (value: string) => {
	const resContents = await plannerStore.getSnsBestContents(value);
	if (resContents) {
		// 데이터 있을 때
		bestContents.value = resContents;
	}
};

/** 분석 데이터 생성 */
const makeAnalysisData = (data: SnsReportData, follower: number, following: number) => {
	// 팔로워/팔로잉 차트 데이터
	followChartData.value = {
		labels: [
			`팔로워 ${follower >= 1000 ? (follower / 1000).toFixed(1) + 'K' : follower.toLocaleString()}`,
			`팔로잉 ${following >= 1000 ? (following / 1000).toFixed(1) + 'K' : following.toLocaleString()}`,
		],
		datasets: [
			{
				backgroundColor: ['rgba(152, 123, 209, 0.40)', 'rgba(255, 140, 26, 0.40)'],
				borderColor: ['#B197FC', '#F4A261'],
				borderWidth: 2,
				borderRadius: 8, // 모서리 둥글게
				data: [follower, following],
			},
		],
	};

	if (data.followAnalysisList !== null) {
		// 성별 비율 차트 데이터
		const genderDataList =
			data.followAnalysisList.find(item => item.type === 'gender')?.followAnalysisList ?? [];
		const malePercentage = genderDataList?.find(item => item.statKey === 'M');
		const femalePercentage = genderDataList?.find(item => item.statKey === 'F');
		genderChartData.value = {
			labels: [`남자 ${malePercentage?.percentage}%`, `여자 ${femalePercentage?.percentage}%`], // 범례에 % 포함
			datasets: [
				{
					data: [malePercentage?.percentage ?? 0, femalePercentage?.percentage ?? 0],
					backgroundColor: ['#89A9FF', '#FF7070'], // 남자(파랑) / 여자(빨강)
					hoverBackgroundColor: ['#719AF4', '#F47174'], // 호버 시 색상 변경
					borderWidth: 0, // 테두리 제거
				},
			],
		};

		// 연령별 성별 분포도
		const ageDataList = sortAgeList(
			data.followAnalysisList.find(item => item.type === 'age')?.followAnalysisList ?? [],
		);
		const ageGroups = ageDataList.map(item => `${item.statKey}세`);
		const ageValues = ageDataList.map(item => item.value);
		ageChartData.value = {
			labels: ageGroups,
			datasets: [
				{
					data: ageValues,
					backgroundColor: '#FFC770', // 연한 빨강
					borderColor: '#F47174',
				},
			],
		};

		// 지역 분포도
		const cityDataList =
			data.followAnalysisList.find(item => item.type === 'city')?.followAnalysisList ?? [];
		cityChartData.value = cityDataList.map(item => ({
			label: formatCityName(item.statKey),
			value: item.value,
			percent: `${item.percentage}%`,
		}));
	}
};

/** SNS 리포트 데이터 변환 */
const convertReportData = (data: SnsReportData) => {
	// 게시물 참여율
	reportUserInfo.value = data.userInfo;
	if (bestContents.value.length === 0) {
		// 베스트 콘텐츠 없을 때
		isEmptyMap.value['content'] = true;
		reportUserInfo.value = mockReportUserInfo.value;
		engagementRate.value = mockReportUserInfo.value.engagementRate;
		bestContents.value = mockBestContentList.value as SnsBestContentData[];
	} else {
		// 베스트 콘텐츠 있을 때
		isEmptyMap.value['content'] = false;
		if (data.userInfo.engagementRate > 0) {
			engagementRate.value = Number(
				((data.userInfo.engagementRate / data.userInfo.viewCnt) * 100).toFixed(1),
			);
		} else {
			engagementRate.value = 0;
		}
	}

	// 팔로우, 팔로워 관련
	const follower = data.userInfo.followersCnt;
	const following = data.userInfo.followsCnt;
	if (follower === 0) {
		// 팔로워 & 팔로잉 없는 경우
		if (following === 0) {
			isEmptyMap.value['follow'] = true;
			isEmptyMap.value['followAnalysis'] = false;
			followChartData.value = mockFollowChartData.value;
		} else {
			// 팔로잉만 있는 경우
			isEmptyMap.value['follow'] = false;
			isEmptyMap.value['followAnalysis'] = true;
			followChartData.value = mockFollowChartData.value;
			makeAnalysisData(data, follower, following);
		}
		genderChartData.value = mockGenderChartData.value;
		ageChartData.value = mockAgeChartData.value;
		cityChartData.value = mockCityChartData.value;
	} else {
		// 팔로워가 적어서 분석 데이터 없는 경우
		if (data.followAnalysisList === null) {
			isEmptyMap.value['follow'] = false;
			isEmptyMap.value['followAnalysis'] = true;
			genderChartData.value = mockGenderChartData.value;
			ageChartData.value = mockAgeChartData.value;
			cityChartData.value = mockCityChartData.value;
			makeAnalysisData(data, follower, following);
		} else {
			// 분석 데이터 있는 경우
			isEmptyMap.value['follow'] = false;
			isEmptyMap.value['followAnalysis'] = false;
			makeAnalysisData(data, follower, following);
		}
	}
};

/** 지역명 중복 제거 함수 */
const formatCityName = (cityName: string): string => {
	const parts = cityName.split(',').map(part => part.trim());

	if (parts.length <= 1) {
		return cityName;
	}

	// 중복 있는지 확인
	const isAllSame = parts.every(part => part === parts[0]);

	// 모두 같으면 첫 번째 부분만 반환, 다르면 원래 문자열 반환
	return isAllSame ? parts[0] : cityName;
};

/** 연령 순서 정렬 */
const sortAgeList = (ageList: FollowAnalysisItem[]): FollowAnalysisItem[] => {
	return ageList.sort((a, b) => {
		const getAgePrefix = (key: string): number => {
			const match = key.match(/^\d{1,2}/);
			return match ? parseInt(match[0], 10) : 0;
		};

		return getAgePrefix(a.statKey) - getAgePrefix(b.statKey);
	});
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
		convertReportData(snsReportData.value);
	} else {
		// 데이터 없을 때
		isEmptyMap.value['follow'] = true;
		followChartData.value = mockFollowChartData.value;
		genderChartData.value = mockGenderChartData.value;
		ageChartData.value = mockAgeChartData.value;
		cityChartData.value = mockCityChartData.value;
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
			// 인스타 연동 안 했을 때
			followChartData.value = mockFollowChartData.value;
			genderChartData.value = mockGenderChartData.value;
			ageChartData.value = mockAgeChartData.value;
			cityChartData.value = mockCityChartData.value;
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
			font: var(--typo-title-lg-bold);
		}
	}
	.chart-wrapper {
		position: relative;
		display: flex;
		padding: var(--spacing-24, 24px);
		gap: var(--spacing-16, 16px);
		border-radius: var(--borderRadius-lg, 16px);
		background: var(--color-layer-neutral-02, #fafafa);
		@media (max-width: 1280px) {
			flex-direction: column;
			background: transparent;
			padding: 0 16px 0;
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
				padding: 0 16px;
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
