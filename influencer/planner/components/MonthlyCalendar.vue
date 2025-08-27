<template>
	<div class="monthly-calendar-warpper">
		<!-- s: 상단 네비게이션 (연/월 선택) -->
		<div class="calendar-header">
			<BaseSelectbox
				id="selectbox"
				v-model="selectedMonth"
				:list="monthOptions"
				:size="isMobile ? 'xs' : 'sm'"
				:scroll-size="288"
				@select-handler="handleChangeMonth"
			>
				<template #option="{ item }">
					{{ item }}
				</template></BaseSelectbox
			>
			<span class="rate">{{ achvCnt }}개 달성!</span>
		</div>
		<!-- e: 상단 네비게이션 (연/월 선택) -->
		<div class="calendar-grid">
			<!-- s: 요일 헤더 -->
			<div v-for="(day, i) in weekDays" :key="i" :class="['calendar-day-header', { red: i === 6 }]">
				{{ day }}
			</div>
			<!-- e: 요일 헤더 -->

			<!-- s: 빈 칸 (1일이 시작하는 요일까지) -->
			<div v-for="n in firstDayOfWeek" :key="'empty' + n" class="calendar-day empty"></div>
			<!-- e: 빈 칸 (1일이 시작하는 요일까지) -->

			<!-- s: 날짜 셀 -->
			<div
				v-for="day in daysInMonth"
				:key="day"
				:class="['calendar-day', { red: isSunday(day) }]"
				@click="openMissionDetail(day)"
			>
				<span class="date-number" :class="{ 'm-today': isToday(day) && isMobile }"
					>{{ day }} <span v-if="isToday(day) && !isMobile" class="today">Today</span></span
				>
				<!-- s: 미션 달성 정보 -->
				<div v-if="formattedMonthAchvList[day]" class="mission-list">
					<span
						v-for="(mission, i) in formattedMonthAchvList[day]"
						:key="i"
						class="mission-item"
						:class="checkMission(mission.planType)"
					>
						{{ mission.planNm }}
					</span>
				</div>
				<!-- e: 미션 달성 정보 -->
			</div>
			<!-- e: 날짜 셀 -->

			<!-- s: Mobile 미션 달성 현황 모달 -->
			<MissionDetailPopup ref="modalCalendarDetail" :selected-mission-list="selectedMissionList" />
			<!-- e: Mobile 미션 달성 현황 모달 -->

			<!-- s: 빈 칸 (마지막 날짜 이후) -->
			<div v-for="n in lastDayOfWeek" :key="'lastEmpty' + n" class="calendar-day empty"></div>
			<!-- e: 빈 칸 (마지막 날짜 이후) -->
		</div>
	</div>
</template>

<script setup lang="ts">
import BaseSelectbox from '~/components/common/BaseSelectbox.vue';
import MissionDetailPopup from './MissionDetailPopup.vue';

import { ref, computed } from 'vue';
import { useGlobalStore } from '~/stores/globalStore';
import { useMainStore } from '~/stores/mainStore';
import dayjs from 'dayjs';

const { isMobile } = storeToRefs(useGlobalStore());
const { $api } = useNuxtApp();
const { selectedProfile } = storeToRefs(useMainStore());
const { userInfo } = storeToRefs(usePlannerStore());

interface MonthPlan {
	planNm: string;
	planType: string;
}

interface MonthAchv {
	achvDate: string; // 날짜 (YYYY-MM-DD)
	monthPlanList: MonthPlan[]; // 해당 날짜의 계획 리스트
}

const currentDate = ref(dayjs()); // 현재 날짜
const ctgStartDate = ref<string>(''); // 플랜 시작 날짜
const achvCnt = ref<string>(''); // 달성 갯수
const monthAchvList = ref<MonthAchv[] | []>([]); // 미션 리스트
const selectedMissionList = ref<MonthPlan[] | []>([]);

/** 플랜 시작일부터 현재 월까지의 리스트 생성 */
const monthOptions = computed(() => {
	if (!ctgStartDate.value) return [];

	const startDate = dayjs(ctgStartDate.value);
	const currentMonth = dayjs();
	const months = [];

	let currentDate = startDate.startOf('month');
	while (currentDate.isSame(currentMonth, 'month') || currentDate.isBefore(currentMonth, 'month')) {
		months.push({
			label: `${currentDate.year()}년 ${String(currentDate.month() + 1).padStart(2, '0')}월`,
			value: `${currentDate.year()}-${String(currentDate.month() + 1).padStart(2, '0')}`,
		});
		currentDate = currentDate.add(1, 'month');
	}

	return months;
});

/** 월간 미션 데이터 변환
 * { day: [{planNm:'',planType:''}] }
 */
const formattedMonthAchvList = computed(() => {
	if (!monthAchvList.value) return {};

	const result: Record<number, MonthPlan[]> = {};

	// 현재 월의 모든 날짜에 대해 빈 배열로 초기화
	const daysInMonth = currentDate.value.daysInMonth();
	for (let day = 1; day <= daysInMonth; day++) {
		result[day] = [];
	}

	monthAchvList.value.forEach(item => {
		const day = Number(item.achvDate.split('-')[2]); // "YYYY-MM-DD"에서 날짜만 추출
		result[day] = item.monthPlanList.map(plan => ({
			planNm: plan.planNm,
			planType: plan.planType,
		}));
	});

	return result;
});

const weekDays = ['월', '화', '수', '목', '금', '토', '일'];

/** 현재 날짜 기준으로 YYYY-MM 형식의 문자열 반환 */
const getCurrentYearMonth = () => {
	const now = dayjs();
	return `${now.year()}-${String(now.month() + 1).padStart(2, '0')}`;
};
const selectedMonth = ref<string>(getCurrentYearMonth());

/** 월간 달성 현황 조회 */
const getMonthPlanner = async () => {
	try {
		const params = {
			searchDate: selectedMonth.value,
			snsType: selectedProfile.value?.snsType,
			snsAcntSeq: selectedProfile.value?.snsAcntSeq,
		};

		const response = await $api(setUrl.GET_MONTH_PLANNER, { params });

		if (response?.result.code === '200') {
			const result = response?.data;
			monthAchvList.value = result.monthAchvList;
			achvCnt.value = result.achvCnt;
		}
	} catch (error) {
		console.error('월간 플래너 조회 오류:', error);
	}
};

/** 셀렉트 박스에서 월 변경 시 실행 */
const handleChangeMonth = (value: string) => {
	selectedMonth.value = value; // 선택된 월 반영

	// '2025-03-01' → '2025', '03' 으로 분리
	const [year, month] = value.split('-');
	currentDate.value = dayjs(`${year}-${month}-01`);

	getMonthPlanner();
};

/** 현재 월의 총 일 수 */
const daysInMonth = computed(() => currentDate.value.daysInMonth());

/** 현재 월의 1일이 시작하는 요일 (0: 일요일 ~ 6: 토요일) */
const firstDayOfWeek = computed(() => {
	const firstDay = currentDate.value.startOf('month').day();
	return firstDay === 0 ? 6 : firstDay - 1; // 일요일이면 마지막에 배치
});

/** 마지막 날짜 이후에 추가할 빈 칸 개수 */
const lastDayOfWeek = computed(() => {
	const totalCells = firstDayOfWeek.value + daysInMonth.value; // 총 표시되는 셀 개수
	const remainingCells = totalCells % 7; // 남은 셀 개수
	return remainingCells === 0 ? 0 : 7 - remainingCells; // 7의 배수가 되도록 빈 칸 추가
});

/** 오늘인지 확인 */
const isToday = (day: number) => {
	return dayjs().isSame(currentDate.value.date(day), 'day');
};

/** 일요일인지 확인 */
const isSunday = (day: number) => {
	return currentDate.value.date(day).day() === 0; // 0 = 일요일
};

/** 미션에 따라 배경색 변경 */
const checkMission = (type: string) => {
	// pink: 업로드, blue: 소통
	switch (type) {
		case '01':
			return 'pink';
		case '02':
			return 'blue';
	}
};

/** Mobile: 날짜 클릭시 미션 상세보기 팝업 노출 */
const modalCalendarDetail = ref<InstanceType<typeof MissionDetailPopup> | null>(null);

const openMissionDetail = async (day: number) => {
	if (!isMobile.value) {
		return;
	}
	selectedMissionList.value = formattedMonthAchvList.value[day] || [];

	const selectedDate = currentDate.value.date(day);
	const weekDayIndex = selectedDate.day();
	// 요일 인덱스 조정 (0: 일요일 -> 6: 일요일)
	const adjustedWeekDayIndex = weekDayIndex === 0 ? 6 : weekDayIndex - 1;
	const title = `${selectedDate.format('YYYY.MM.DD')}(${weekDays[adjustedWeekDayIndex]}) 달성 현황`;

	if (modalCalendarDetail.value && selectedMissionList.value.length > 0) {
		await modalCalendarDetail.value.openModal({
			title,
		});
	} else {
		console.error('모달 참조가 없습니다');
	}
};

onMounted(() => {
	getMonthPlanner();
	if (userInfo.value?.ctgStartDate) {
		ctgStartDate.value = userInfo.value?.ctgStartDate;
	}
});
</script>

<style lang="scss">
.monthly-calendar-warpper {
	width: 100%;
	margin: auto;
	background: white;
	border-radius: 8px;
	.calendar-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 12px;
		font-size: 18px;
		font-weight: bold;
		.rate {
			color: var(--color-text-accent, #4258ff);
			font: var(--typo-body-lg-bold);
		}
	}
	.calendar-grid {
		display: grid;
		grid-template-columns: repeat(7, 1fr);
		border: 1px solid var(--color-border-subtle, #ebebeb);
		border-right: 0;
		.calendar-day-header {
			font-weight: bold;
			text-align: center;
			padding: 8px;
			border-right: 1px solid var(--color-border-subtle, #ebebeb);
			background: var(--color-layer-neutral-02, #fafafa);
			font: var(--typo-caption-md-bold);
			&.red {
				color: var(--color-red-60, #e51d1d);
			}
			@media (max-width: 768px) {
				padding: 4px;
			}
		}
		.calendar-day {
			position: relative;
			display: flex;
			flex-direction: column;
			padding: 4px;
			min-height: 146px;
			border-top: 1px solid var(--color-border-subtle, #ebebeb);
			border-right: 1px solid var(--color-border-subtle, #ebebeb);
			.date-number {
				position: relative;
				display: block;
				padding: 4px 8px;
				text-align: left;
				font: var(--typo-caption-md-default);
				.today {
					position: absolute;
					right: 0;
					top: 0;
				}
				&.m-today {
					border-radius: var(--borderRadius-x-sm, 4px);
					background: var(--color-layer-neutral-04, #ebebeb);
				}
			}

			&.red {
				color: var(--color-red-60, #e51d1d);
			}

			.mission-list {
				display: flex;
				flex-direction: column;
				align-items: center;
				margin-top: 4px;
				.mission-item {
					display: flex;
					padding: var(--spacing-2, 2px) var(--spacing-8, 8px);
					align-items: center;
					gap: var(--spacing-4, 4px);
					align-self: stretch;
					border-radius: var(--borderRadius-x-sm, 4px);
					font: var(--typo-caption-sm);
					overflow: hidden;
					text-overflow: ellipsis;
					display: -webkit-box;
					-webkit-line-clamp: 1;
					-webkit-box-orient: vertical;
					color: var(--color-text-default, #111);
					&:not(:last-of-type) {
						margin-bottom: 4px;
					}
					@media (max-width: 768px) {
						padding: var(--spacing-2, 2px);
					}
				}
			}
			@media (max-width: 1280px) {
				cursor: pointer;
			}
		}
	}

	// 업로드 미션
	.pink {
		background: var(--color-layer-red-02, #ffe1e1);
	}
	// 소통 미션
	.blue {
		background: var(--color-layer-blue-02, #dde8ff);
	}
}
.mission-detail {
	.mission-list {
		li {
			display: flex;
			padding: var(--spacing-8, 8px) var(--spacing-12, 12px);
			align-items: center;
			gap: var(--spacing-8, 8px);
			align-self: stretch;
			border-radius: var(--spacing-8, 8px);
			color: var(--color-text-default, #111);
			font: var(--typo-body-md);
		}
	}
}
</style>
