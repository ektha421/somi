import { storeToRefs } from 'pinia';
import { setUrl } from '@/utils/url.config';
import { FormattedToday } from '@/utils/date';
import { useMainStore } from '~/stores/mainStore';
import { mockMissionStatusList } from '~/assets/fakeData/plannerData';

export const usePlannerStore = defineStore(
	'plannerStore',
	() => {
		const { $api } = useNuxtApp();
		const { selectedProfile } = storeToRefs(useMainStore());

		/** === 플래너 메인 데이터 === */
		const searchDate = ref<string>(FormattedToday);
		const completionRate = ref<string>(''); // 달성률
		const augYn = ref<string>('N'); // 8월 이전 여부
		const weekOfMonth = ref<string>(''); // 응답 주차 텍스트
		const isPrevWeek = ref<string>(''); // 이전 주차 유무
		const isNextWeek = ref<string>(''); // 다음 주차 유무
		const missionStatusList = ref<typeof mockMissionStatusList>(mockMissionStatusList); // 주차 미션 상태 목록
		const postList = ref<Post[]>([]); // 콘텐츠 리포트
		const popKeywordList = ref<PopKeywordData[]>([]); // 지금 뜨는 콘텐츠 아이디어
		const isEmpty = ref<boolean>(false); // 이번주 콘텐츠 리포트 유무
		const weeklyMissionList = ref<Array<{ mission: string[] }>>([]);
		const userInfo = ref<UserInfo | null>(null); // 유저 정보

		/** === 미션 인증 데이터 === */
		const missionAchvItem = ref<MissionStatus | undefined>(); // 오늘 인증 미션 데이터
		const rcmSnsAcntList = ref<RcmSnsAcnt[] | null>(null); // 계정 선택 후 확인 버튼 클릭 시 선택한 계정 리스트
		const naverPostList = ref<NaverPost[] | null>(null); // 네이버 포스트 리스트(포스팅 분석용)
		const videoType = ref<string>(''); // 롱폼,숏폼 구분
		const analysisData = ref<PostAnalysisData | null>(null); // 포스팅 분석 데이터

		/** === SNS 리포트 데이터 === */

		/** 플래너 조회 */
		const getPlannerData = async () => {
			if (!selectedProfile.value?.snsType || !selectedProfile.value?.snsAcntSeq) {
				console.log('필수 프로필 정보 없음');
				return;
			}

			const params = {
				searchDate: searchDate.value,
				snsType: selectedProfile.value?.snsType,
				snsAcntSeq: selectedProfile.value.snsAcntSeq,
			};

			try {
				const res = await $api<ApiResponse<MissionData>>(setUrl.GET_SNS_PLANNER, {
					method: 'GET',
					params: params,
				});

				if (res.result.code === '200') {
					const result = res.data;

					completionRate.value = result.completionRate || '';
					augYn.value = result.augYn || 'N';
					missionStatusList.value = [...result.missionStatusLists];
					weekOfMonth.value = result.weekOfMonth;
					isPrevWeek.value = result.isPrevWeek;
					isNextWeek.value = result.isNextWeek;
					userInfo.value = result.userInfo;

					convertWeeklyMissionList();
					if (result.postList.length === 0) {
						isEmpty.value = true;
						postList.value = [];
					} else {
						isEmpty.value = false;
						postList.value = result.postList;
					}
				} else {
					console.error('getPlannerData 실패:', res);
				}
			} catch (err) {
				console.error('getPlannerData 오류 발생:', err);
				return null;
			}
		};

		/** 주간 미션 상태 목록 변환 */
		const convertWeeklyMissionList = () => {
			const weeklyMissionItemList: Array<{ mission: string[] }> = Array(7)
				.fill(null)
				.map(() => ({ mission: [] }));

			// `missionStatusList`의 데이터를 요일별로 변환
			missionStatusList.value.forEach(status => {
				status.missions.forEach((mission, dayIndex) => {
					// 요일(dayIndex)에 해당하는 `missionCompleted` 값을 추가
					if (weeklyMissionItemList[dayIndex]) {
						weeklyMissionItemList[dayIndex].mission.push(mission.missionCompleted || '');
					}
				});
			});

			weeklyMissionList.value = weeklyMissionItemList;
		};

		/** 성장 플랜 컴포넌트에서 날짜 변경 시 호출 */
		const handleDateChange = (newDate: string) => {
			searchDate.value = newDate;
			getPlannerData(); // 날짜가 바뀌면 데이터를 다시 조회
		};

		/** 미션 인증 */
		const postMissionAchv = async (
			achvImg?: File | null,
			postUrl?: string | null,
		): Promise<ApiResponse<MissionAchvData> | null> => {
			videoType.value = ''; // 초기화
			try {
				const formData = new FormData();
				formData.append('planSeq', missionAchvItem.value?.planSeq.toString() || '');
				formData.append('snsType', selectedProfile.value?.snsType || 'INSTG');
				formData.append('achvType', missionAchvItem.value?.achvType || '01');
				formData.append('snsAcntSeq', selectedProfile.value?.snsAcntSeq?.toString() || '1');
				if (achvImg) {
					formData.append('achvImg', achvImg);
				}
				if (postUrl) {
					formData.append('postUrl', postUrl);
				}

				// API 호출
				const res = await $api<ApiResponse<MissionAchvData>>(setUrl.POST_MISSION_ACHV, {
					method: 'POST',
					body: formData,
				});

				if (res.result.code === '200' && res.data) {
					// 응답 데이터가 있는 경우
					if (!achvImg) {
						rcmSnsAcntList.value = res.data.rcmSnsAcntLists ?? null; // 계정 리스트
						naverPostList.value = res.data.naverPostList ?? null; // 네이버 포스트 리스트
						if (res.data?.youtubeMissionRes?.multipleContentsAWeekMissionRes !== null) {
							videoType.value =
								res.data?.youtubeMissionRes?.multipleContentsAWeekMissionRes?.videoType; // 1주3콘텐츠
						}
					} else {
						if (res.data?.youtubeMissionRes?.thmbnMissionRes !== null) {
							videoType.value = res.data.youtubeMissionRes?.thmbnMissionRes?.thmbnType; // 유튜브 썸네일만들기
						}
					}
				}
				// 응답 데이터 null(바로 인증)
				return res;
			} catch (err) {
				console.error('인증 중 오류 발생:', err);
				return null;
			}
		};

		/** 미션 추가 인증(계정 선택) */
		const postMissionAchvAdd = async (
			snsAcntId: string | undefined,
		): Promise<ApiResponse<MissionData> | null> => {
			const params = {
				planSeq: missionAchvItem.value?.planSeq,
				snsType: selectedProfile.value?.snsType,
				achvType: missionAchvItem.value?.achvType,
				snsAcntSeq: selectedProfile.value?.snsAcntSeq,
				snsAcntId: snsAcntId,
			};
			try {
				const res = await $api<ApiResponse<MissionData>>(setUrl.POST_MISSION_ACHV_ADD, {
					method: 'POST',
					body: params,
				});
				if (res.result.code === '200') {
					return res;
				} else {
					console.error('postMissionAchvAdd 실패:', res.data);
					return res;
				}
			} catch (err) {
				console.error('postMissionAchvAdd 오류 발생:', err);
				return null;
			}
		};

		/** SNS 리포트 조회 */
		const getSnsReport = async () => {
			const params = {
				snsType: selectedProfile.value?.snsType,
				snsAcntSeq: selectedProfile.value?.snsAcntSeq,
			};

			const res = await $api<ApiResponse<SnsReportData>>(setUrl.GET_SNS_DETAIL, {
				params: params,
			});

			if (res.result.code === '200') {
				return res.data;
			} else {
				console.error('getSnsReport 실패:', res);
				return null;
			}
		};

		/** SNS 리포트 최근 7일 콘텐츠 조회 */
		const getSnsBestContents = async (sortType: string = 'VIEWS') => {
			const params = {
				snsAcntSeq: selectedProfile.value?.snsAcntSeq,
				sortType: sortType,
				snsType: selectedProfile.value?.snsType,
			};

			const res = await $api<ApiResponse<SnsBestContentData[]>>(setUrl.GET_SNS_BEST_CONTENTS, {
				params: params,
			});

			if (res.result.code === '200') {
				return res.data;
			} else {
				// 데이터 없는 경우
				return null;
			}
		};

		/** 지금 뜨는 콘텐츠 아이디어 조회 */
		const getPopKeyword = async () => {
			if (!selectedProfile.value?.snsType || !selectedProfile.value?.snsAcntSeq) {
				console.log('필수 프로필 정보 없음');
				return;
			}

			const params = {
				searchDate: FormattedToday,
				snsType: selectedProfile.value?.snsType,
				snsAcntSeq: selectedProfile.value?.snsAcntSeq,
			};

			try {
				const res = await $api<ApiResponse<PopKeywordData[]>>(setUrl.GET_POP_KEYWORD, {
					method: 'GET',
					params: params,
				});

				if (res.result.code === '200') {
					popKeywordList.value = res.data;
				}
			} catch (err) {
				console.error('getPopKeyword 오류 발생:', err);
				return null;
			}
		};

		/** 플랜 시작하기 */
		const postStartPlan = async (): Promise<ApiResponse<unknown> | null> => {
			try {
				const res = await $api<ApiResponse<unknown>>(setUrl.POST_PLAN_START, {
					method: 'POST',
					body: {
						snsType: selectedProfile.value?.snsType,
					},
				});

				if (res.result.code === '200') {
					return res;
				} else {
					console.error('postStartPlan 실패:', res.data);
					return res;
				}
			} catch (err) {
				console.error('postStartPlan 오류 발생:', err);
				return null;
			}
		};

		/** 포스팅 분석(블로그) */
		const postAnalysis = async (post: NaverPost): Promise<ApiResponse<PostAnalysisData> | null> => {
			try {
				const res = await $api<ApiResponse<PostAnalysisData>>(setUrl.POST_ANALYSIS, {
					method: 'POST',
					body: {
						infoSeq: post.infoSeq,
						blogId: post.blogId,
						postId: post.postId,
						titl: post.titl,
					},
				});

				if (res.result.code === '200') {
					analysisData.value = res.data;
					return res;
				} else {
					console.error('postAnalysis 실패:', res.data);
					return res;
				}
			} catch (err) {
				console.error('postAnalysis 오류 발생:', err);
				return null;
			}
		};

		onMounted(() => {
			searchDate.value = FormattedToday; // 날짜 초기화
		});

		return {
			searchDate,
			completionRate,
			augYn,
			weekOfMonth,
			missionStatusList,
			postList,
			isEmpty,
			missionAchvItem,
			rcmSnsAcntList,
			naverPostList,
			weeklyMissionList,
			popKeywordList,
			isPrevWeek,
			isNextWeek,
			userInfo,
			analysisData,
			videoType,
			getPlannerData,
			postMissionAchv,
			handleDateChange,
			postMissionAchvAdd,
			getSnsReport,
			getSnsBestContents,
			getPopKeyword,
			postStartPlan,
			postAnalysis,
		};
	},
	{
		persist: {
			storage: piniaPluginPersistedstate.sessionStorage(),
		},
	},
);
