declare global {
	// ===== 검색 옵션 타입 =====
	interface LinkAnalyticsSearchOptions {
		searchType: string;
		date: string;
		sortType?: string; // 어떤 곳에서는 안 쓸 수 있으니 optional로 지정
	}

	// ===== 기본 데이터 타입 =====

	/** 블록 클릭 수 데이터 */
	interface MltlnBlockClickCntDto {
		date: string; // 날짜 (예: 2025-07-01)
		clickCnt: number; // 클릭 수 (예: 50)
	}

	/** 기간별 통계 데이터 */
	interface MltlnPeriodStatDto {
		date: string; // 날짜
		pv: number; // 방문 수
		clickCnt: number; // 클릭 수
	}

	// ===== 요약/통계 타입 =====

	/** 멀티링크 통계 요약 데이터 */
	interface MltlnSummaryDto {
		dateType?: string; // 날짜 타입 (예: 'DAY', 'WEEK', 'MONTH')
		date?: string; // 선택한 날짜 (예: '2025-07-01')
		totalPv: number; // 총 방문 수
		totalClickCnt: number; // 총 클릭 수
		rate: string; // 클릭률
	}

	/** 멀티링크 통계 전체 요약 데이터 */
	interface MltlnSticsSummaryDto {
		summary: MltlnSummaryDto; // 통계 요약 정보
		detailList: MltlnPeriodStatDto[]; // 기간별 통계 데이터
	}

	// ===== 블록 관련 타입 =====

	/** 멀티링크 블록 통계 데이터 */
	interface MltlnSticsBlockDto {
		sortOrd: number; // 순서
		visibleYn: string; // 노출 여부
		blockType: string; // 블록 타입
		blockInfo: string; // 블록 정보
		clickCnt: number; // 클릭 수
		rate: string; // 클릭률
		detailList: MltlnBlockClickCntDto[]; // 상세 추이 데이터
	}

	/** 멀티링크 삭제 예정 블록 데이터 */
	interface MltlnDelBlockDto {
		deleteScheduledDate: string; // 삭제 예정일
		blockType: string; // 블록 타입
		blockInfo: string; // 블록 정보
		clickCnt: number; // 클릭 수
		operationPeriod: string; // 운영 기간(예: '2025-07-01 ~ 2025-07-15')
		detailList: MltlnBlockClickCntDto[]; // 상세 추이 데이터
	}
}
export {};
