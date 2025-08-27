// ~/types/planner.ts
declare global {
	// 성장 플랜
	interface UserInfo {
		snsAcntSeq: number;
		profileImgUrl: string;
		snsUserNm: string;
		snsNm: string;
		blogUserNm?: string | null;
		snsType: string;
		followersCnt: number;
		postCnt: number;
		likeCnt: number;
		viewCnt: number;
		todayVisitCnt: number | null;
		neighborCnt: number | null;
		planStartYn: string;
		planStartDate: string;
		ctgStartYn: string;
		ctgStartDate: string;
		userRefreshDate: string;
		phone: string | null;
	}

	interface Mission {
		planSeq: number;
		dayOfWeek: string; // '월', '화' 등의 요일
		date: string; // 날짜 (ISO 8601 형식 'YYYY-MM-DD')
		missionCompleted: 'Y' | 'N' | ''; // 'Y': 완료, 'N': 미완료, null: 미진행
	}

	interface MissionStatus {
		planSeq: number;
		planNm: string;
		planType: string; // '01', '02' 등
		planPeriod: 'EVERY' | 'W1' | 'W3'; // 주기
		planImg?: number;
		planImgPath?: string;
		content?: string;
		achvType?: string;
		firstAchvYn?: string;
		missions: Mission[];
	}

	interface Post {
		thmbnUrl: string;
		postType: string;
		likeCnt: number;
		commentsCnt: number;
		viewsCnt: number | null;
		savedCnt: number | null;
		sharesCnt: number | null;
	}

	interface MissionData {
		userInfo: UserInfo;
		weekOfMonth: string; // "3월 2주차"
		isNextWeek: string; // "Y" | "N"
		isPrevWeek: string; // "Y" | "N"
		completionRate: string; // "0.0%"
		augYn: string; // "Y" | "N"
		missionStatusLists: MissionStatus[];
		postList: Post[];
	}

	// 추천 SNS 계정 정보
	interface RcmSnsAcnt {
		snsAcntId: string; // SNS 계정 ID (@test)
		snsNm: string; // SNS 계정명 (김코기)
		profileImgUrl: string; // 프로필 이미지 URL
		postCnt: number; // 게시물 수
		followersCnt: number; // 팔로워 수
		deepLinkUrl: string; // 딥링크 URL (https://www.instagram.com/corgi_bowl)
	}

	// 네이버 포스팅 정보
	interface NaverPost {
		infoSeq: number; // 포스팅 정보 시퀀스
		blogId: string; // 블로그 ID (예: "test")
		postId: string; // 블로그 게시물 ID (예: "223765283321")
		missYn: string; // 누락 여부 (예: "N")
		titl: string; // 게시물 제목 (예: "오징어게임2 떡밥 회수")
		postDate: string; // 게시일 (예: "2025-01-01 12:00:00")
		snsLink: string; // SNS 딥링크 (예: "https://www.instagram.com/corgi_bowl")
	}

	// 유튜브 정보
	interface YoutubeMissionRes {
		// 썸네일 미션 응답부
		thmbnMissionRes: {
			thmbnType: '숏폼' | '롱폼' | string;
		} | null;
		// 제목 최적화 미션 응답
		optimizingSubjectsMissionRes: {
			success: boolean;
			reasons: string[];
		} | null;
		// 게시물 올리기 미션 응답부
		postingMissionRes: {
			success: boolean;
		} | null;
		// 1주3콘텐츠
		multipleContentsAWeekMissionRes: {
			videoType: '숏폼' | '롱폼' | string;
		} | null;
	}

	export interface NaverKeyword {
		seq: number;
		postId: string;
		keyword: string;
		ranking: number;
	}

	export interface Feedback {
		feedbackWords: string;
	}

	// 포스팅 분석 데이터
	export interface PostAnalysisData {
		imgCnt: number;
		textCnt: number;
		likeCnt: number;
		commentsCnt: number;
		naverKeywordList: NaverKeyword[];
		positiveWordList: Feedback[];
		negativeWordList: Feedback[];
	}

	// 인스타그램 포스트 리스트
	export interface InstgPostList {
		postId: string;
		infoSeq: number;
		caption: string;
		thmbnUrl: string;
		postDate: string;
		instgCommentList: null;
		postType: string;
		link: string;
	}

	// 미션 인증 응답 데이터 타입
	interface MissionAchvData {
		rcmSnsAcntLists: RcmSnsAcnt[] | null;
		naverPostList: NaverPost[] | null;
		youtubeMissionRes: YoutubeMission | null;
		instgPostList: InstgPostList[] | null;
	}

	/** === sns 리포트 응답 데이터 === */
	// 팔로워/팔로잉, 게시물 참여율(인스타그램)
	export interface ReportUserInfo {
		profileImgUrl: string;
		snsUserNm: string;
		snsNm: string;
		fcbAcntYn: 'Y' | 'N';
		followersCnt: number;
		followsCnt: number;
		postCnt: number;
		likeCnt: number;
		viewCnt: number;
		engagementRate: number;
		shareCnt: number;
		commentsCnt: number;
	}

	// 채널 참여율(유튜브)
	export interface ChannelRateDto {
		postCnt: number;
		viewCnt: number;
		watchedTime: string;
		watchedMinute: number;
		postAvgCnt: number;
		likeCnt: number;
		commentsCnt: number;
		postAvgRate: string;
		shareCnt?: number;
	}

	export interface FollowAnalysisItem {
		statType: 'gender' | 'city' | 'age';
		statKey: string;
		value: number;
		percentage: number | null;
	}

	export interface FollowAnalysisGroup {
		type: 'gender' | 'city' | 'age';
		followAnalysisList: FollowAnalysisItem[];
	}

	// 유튜브 좋아요 비율 정보
	export interface YtbLikePctDto {
		totalLikeCnt: number;
		totalDislikeCnt: number;
		likePct: number;
	}

	// 유튜브 채널 비율 정보
	export interface YtbChannelRateDto {
		postCnt: number;
		viewCnt: number;
		watchedTime: string; // "08:06" 형식
		watchedMinute: number;
		postAvgCnt: number;
		likeCnt: number;
		commentsCnt: number;
		postAvgRate: string;
	}

	// 유튜브 콘텐츠 분석 항목
	export interface YtbContentAnalysisItem {
		statKey: string; // "30초 미만", "30초~1분" 등
		value: number;
		percentage: number; // -1인 경우 데이터 없음
	}

	// 유튜브 리포트 정보
	export interface YtbReportDto {
		shortFormCnt: number;
		longFormCnt: number;
		shortFormList: YtbContentAnalysisItem[] | null;
		longFormList: YtbContentAnalysisItem[] | null;
	}

	// 유튜브 구독률 정보
	export interface YtbSubscRateDto {
		thisWeekCnt: number; // 이번주 구독자 증가 수
		lastWeekCnt: number; // 저번주 구독자 증가 수
		subscDiff: number; // 이번주 - 저번주 대비 비교 숫자
		subscRate: number; // 증감률 (예: 30.3)
	}

	// 유튜브 주간 조회수 정보
	export interface YtbWeekViewItem {
		weekRange: 'lastWeek' | 'thisWeek'; // 주 범위
		weekNum: number; // 요일 숫자 (0: 월요일 ~ 6: 일요일)
		insightsDate: string; // 날짜 (예: "2025-05-30")
		weekNm: string; // 요일명 (예: "월요일")
		viewCnt: number; // 조회수
	}

	// 유튜브 상세 정보
	export interface YtbDtlDto {
		weekViewList: YtbWeekViewItem[] | null;
		subscRateDto: YtbSubscRateDto | null;
		likePctDto: YtbLikePctDto | null;
		channelRateDto: YtbChannelRateDto | null;
		ytbReportDto: YtbReportDto | null;
	}

	// 틱톡 상세 정보 (현재 null이지만 향후 확장 가능)
	export interface TikTokDtlDto {
		// 향후 필요시 추가
		[key: string]: any;
	}

	// 유튜브 좋아요 비율 정보
	export interface YtbLikePctDto {
		totalLikeCnt: number;
		totalDislikeCnt: number;
		likePct: number;
	}

	// 유튜브 채널 비율 정보
	export interface YtbChannelRateDto {
		postCnt: number;
		viewCnt: number;
		watchedTime: string; // "08:06" 형식
		watchedMinute: number;
		postAvgCnt: number;
		likeCnt: number;
		commentsCnt: number;
		postAvgRate: string;
	}

	// 유튜브 콘텐츠 분석 항목
	export interface YtbContentAnalysisItem {
		statKey: string; // "30초 미만", "30초~1분" 등
		value: number;
		percentage: number; // -1인 경우 데이터 없음
	}

	// 유튜브 리포트 정보
	export interface YtbReportDto {
		shortFormCnt: number;
		longFormCnt: number;
		shortFormList: YtbContentAnalysisItem[] | null;
		longFormList: YtbContentAnalysisItem[] | null;
	}

	// 유튜브 구독률 정보
	export interface YtbSubscRateDto {
		thisWeekSubscCnt: number; // 이번주 구독자 증가 수
		lastWeekSubscCnt: number; // 저번주 구독자 증가 수
		subscDiff: number; // 이번주 - 저번주 대비 비교 숫자
		subscRate: number; // 증감률 (예: 30.3)
	}

	// 유튜브 주간 조회수 정보
	export interface YtbWeekViewItem {
		weekRange: 'lastWeek' | 'thisWeek'; // 주 범위
		weekNum: number; // 요일 숫자 (0: 월요일 ~ 6: 일요일)
		insightsDate: string; // 날짜 (예: "2025-05-30")
		weekNm: string; // 요일명 (예: "월요일")
		viewCnt: number; // 조회수
	}

	// 유튜브 상세 정보
	export interface YtbDtlDto {
		weekViewList: YtbWeekViewItem[] | null;
		subscRateDto: YtbSubscRateDto | null;
		likePctDto: YtbLikePctDto | null;
		channelRateDto: YtbChannelRateDto | null;
		ytbReportDto: YtbReportDto | null;
	}

	// 틱톡 상세 정보 (현재 null이지만 향후 확장 가능)
	export interface TikTokDtlDto {
		// 향후 필요시 추가
		[key: string]: any;
	}

	// sns 리포트 응답 데이터
	export interface SnsReportData {
		userInfo: ReportUserInfo;
		ytbDtlDto: YtbDtlDto | null;
		tikTokDtlDto: TikTokDtlDto | null;
		followAnalysisList: FollowAnalysisGroup[] | null;
	}

	// sns 최근 7일 콘텐츠 응답 데이터
	export interface SnsBestContentData {
		thmbnUrl: string; // 썸네일 URL
		postType: string; // 게시물 유형
		viewsCnt: number; // 조회수
		likeCnt: number; // 좋아요 수
		commentsCnt: number; // 댓글 수
		sharesCnt: number; // 공유 수
	}

	// 지역 분포도 차트 데이터
	export interface CityChartData {
		label: string;
		value: number;
		percent: string;
	}

	// 지금 뜨는 콘텐츠 아이디어
	export interface PopKeywordData {
		searchWord: string;
		ranking: number;
		rankChange: string;
	}
}

export {};
