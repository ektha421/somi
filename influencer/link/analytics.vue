<template>
	<!-- 라운드클럽 링크 통계 페이지 -->
	<div class="analytics-page">
		<!-- 페이지 제목 및 설명 -->
		<PageTitle
			title="라운드클럽 링크 통계"
			sub-title="나의 링크에 몇 명이 들어오고, 어떤 블록에 관심을 보였는 지 확인해보세요"
		>
		</PageTitle>

		<!-- 날짜 선택기 (일별/주별/월별 통계 조회) -->
		<Datepicker
			@change-date="changeDate"
			:calendar-type="linkAnayticsStore.searchOptions.searchType"
		/>

		<!-- 통계 요약 정보 (총 방문자, 클릭 수 등) -->
		<AnalyticsCountBox :summary="summaryData?.summary!" />

		<!-- 통계 트렌드 차트 (시간별 변화 추이) -->
		<AnalyticsTrend :detail-list="summaryData?.detailList!" />

		<!-- 블록별 통계 리스트 (개별 링크 성과 분석) -->
		<AnalyticsBlockList
			:items="blockData ?? []"
			:del-items="delBlockData ?? []"
			@refresh-data="fetchAnalyticsData"
		/>

		<!-- 스타터 팝업 (링크가 없는 사용자에게 표시) -->
		<StarterPopup v-if="isStarter" button-text="링크 만들기" @button-click="createLink">
			<template #text>
				라운드클럽 링크를 만들면<br />
				어떤 링크가 얼마나 클릭되는지<br />
				분석해드려요
			</template>
		</StarterPopup>
	</div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';

// 컴포넌트 임포트
import PageTitle from '~/components/PageTitle.vue';
import AnalyticsCountBox from './components/analytics/AnalyticsCountBox.vue';
import AnalyticsTrend from './components/analytics/AnalyticsTrend.vue';
import AnalyticsBlockList from './components/analytics/AnalyticsBlockList.vue';
import Datepicker from '~/components/Datepicker.vue';
import StarterPopup from '~/components/StarterPopup.vue';

import { SUMMARY_DATA, BLOCK_DATA } from '~/constants/analyticsLink';

// 링크 통계 스토어 사용
const linkAnayticsStore = useLinkAnalyticsStore();

// 반응형 데이터 정의
/** 통계 요약 데이터 (방문자 수, 클릭 수 등) */
const summaryData = ref<MltlnSticsSummaryDto | null>(null);

/** 활성 블록 통계 데이터 */
const blockData = ref<MltlnSticsBlockDto[] | null>(null);

/** 삭제된 블록 통계 데이터 */
const delBlockData = ref<MltlnDelBlockDto[] | null>(null);

/** 스타터 팝업 표시 여부 (링크가 없는 신규 사용자) */
const isStarter = ref(false);

/**
 * 통계 데이터 조회 함수
 * 요약, 블록, 삭제된 블록 데이터를 병렬로 조회
 */
const fetchAnalyticsData = async () => {
	try {
		// 병렬 처리로 성능 최적화
		const [summaryRes, blockRes, delBlockRes] = await Promise.all([
			linkAnayticsStore.getSticsSummary(),
			linkAnayticsStore.getSticsBlock(),
			linkAnayticsStore.getSticsBlockDeleted(),
		]);

		// 요약 데이터 처리
		if (summaryRes?.result.code === '200') {
			summaryData.value = summaryRes.data;
		}

		// 블록 데이터 처리
		if (blockRes?.result.code === '200') {
			blockData.value = blockRes.data;
		}

		// 삭제된 블록 데이터 처리
		if (delBlockRes?.result.code === '200') {
			delBlockData.value = delBlockRes.data;
		}

		// 블록 데이터가 없으면 스타터 팝업과 샘플 데이터 표시
		if (summaryData.value === null) {
			isStarter.value = true; // 링크가 없는 사용자에게 스타터 팝업 표시
			linkAnayticsStore.searchOptions.searchType = 'WEEK';
			summaryData.value = SUMMARY_DATA; // 예시 데이터로 초기화
			blockData.value = BLOCK_DATA;
		}
	} catch (error) {
		console.error('Analytics data fetch error:', error);
	}
};

/**
 * 날짜 변경 핸들러
 * Datepicker에서 선택한 날짜와 타입(일/주/월)을 스토어에 저장하고 데이터 재조회
 * @param value - 선택된 날짜와 캘린더 타입
 */
const changeDate = (value: { selectedDate: Date; calendarType: string }) => {
	const y = value.selectedDate.getFullYear();
	const m = String(value.selectedDate.getMonth() + 1).padStart(2, '0');
	const d = String(value.selectedDate.getDate()).padStart(2, '0');

	// 스토어에 검색 옵션 저장
	linkAnayticsStore.searchOptions.searchType = value.calendarType;
	linkAnayticsStore.searchOptions.date = `${y}-${m}-${d}`;

	// 새로운 날짜 기준으로 데이터 재조회
	fetchAnalyticsData();
};

/**
 * 링크 생성 페이지로 이동
 * 스타터 팝업에서 "링크 만들기" 버튼 클릭 시 호출
 */
const createLink = () => {
	navigateTo('/link/settings');
};

// 컴포넌트 마운트 시 초기 데이터 조회
onMounted(() => {
	fetchAnalyticsData();
});
</script>

<style lang="scss" scoped>
.analytics-page {
	/* 기본 레이아웃 설정 */
	width: 100%;
	max-width: 100%; /* 최대 너비 제한 */
	display: flex;
	flex-direction: column;
	gap: 40px;
	box-sizing: border-box;
	overflow-x: hidden; /* 가로 스크롤 방지 */

	/* 모바일 반응형 (1280px 이하) */
	@media (max-width: 1280px) {
		margin-top: -20px; /* 상단 여백 조정 */
		width: 100%;
		gap: var(--spacing-32); /* 요소 간 간격 축소 */
		padding: 0 16px; /* 좌우 패딩 추가 */
	}

	/* 모든 직계 자식 요소들이 부모 크기를 넘지 않도록 제한 */
	> * {
		max-width: 100%;
		box-sizing: border-box;
	}
}
</style>
