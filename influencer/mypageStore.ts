import { setUrl } from '@/utils/url.config';

export const useMypageStore = defineStore(
	'mypageStore',
	() => {
		interface AlarmBooleanData {
			noticeYn: boolean; // 서비스 알림
			plannerYn: boolean; // 성장 플랜 알림
			mntzYn: boolean; // 돈 되는 SNS 정보
			cmpYn: boolean; // 돈 버는 체험단
			eventYn: boolean; // 돈 받는 이벤트
			emailAlarmYn: boolean; // 이메일 알림
			smsAlarmYn: boolean; // SMS 알림
			kakaoAlarmYn: boolean; // 카카오 알림
			appAlarmYn: boolean; // 앱 알림
			mrktYn: boolean; // 이벤트 및 혜택 안내
		}

		const defaultAlarmState: AlarmBooleanData = {
			noticeYn: false,
			plannerYn: false,
			mntzYn: false,
			cmpYn: false,
			eventYn: false,
			emailAlarmYn: false,
			smsAlarmYn: false,
			kakaoAlarmYn: false,
			appAlarmYn: false,
			mrktYn: false,
		}; // 스위치 기본값

		const { $api } = useNuxtApp();
		const { isMobile, publicKey } = storeToRefs(useGlobalStore());
		const { loginData, isLoggedIn } = storeToRefs(useLoginStore());

		const { encryptPayload, encryptPlainText } = useEncrypt();
		const globalStore = useGlobalStore();
		const loginStore = useLoginStore();
		const mypageData = ref<MypageData>(); // 내정보 데이터
		const mySnsList = ref<MySnsListData[]>([]); // SNS 연결 리스트 데이터
		const alarmData = ref<SettingsData | null>(null); // 알림 데이터
		const convertAlarmData = ref<AlarmBooleanData>({ ...defaultAlarmState }); // true/false 변환된 스위치 값
		const nickName = ref<string>(''); // 닉네임

		/** 마이페이지 내정보 조회 */
		const getMypageInfo = async () => {
			try {
				const res: ApiResponse<MypageData> = await $api(setUrl.GET_MY_INFO);
				if (res.result.code === '200') {
					mypageData.value = res.data;
					nickName.value = res.data.ncknm;
				} else {
					console.error('getMypageInfo 실패:', res);
				}
			} catch (error) {
				console.error('getMypageInfo 예외 발생:', error);
			}
		};

		/** 마이페이지 내정보 수정 */
		const updateMypageInfo = async (
			infoData: MypageData,
			profileImg: File | null,
		): Promise<unknown> => {
			try {
				await globalStore.getPublicKey(); // 퍼블릭 키 가져오기
				const encryptTool = encryptPayload(publicKey.value);
				const aesKey = encryptTool.aes;
				const iv = encryptTool.iv;

				const formData = new FormData();
				formData.append('ncknm', infoData?.ncknm || '');
				formData.append('phone', encryptPlainText(infoData?.phone || '', aesKey, iv));
				formData.append('encKey', encryptTool.encryptedKey);
				formData.append('iv', encryptTool.encryptedIv);

				if (profileImg || infoData.profileImg) {
					if (profileImg) {
						formData.append('profileImg', profileImg);
					}
					formData.append('profileImgDelYn', 'N');
				} else {
					formData.append('profileImgDelYn', 'Y');
				}

				const res: ApiResponse<MypageData> = await $api(setUrl.POST_MY_INFO, {
					method: 'POST',
					body: formData,
				});
				if (res.result.code === '200') {
					loginStore.getUserInfo();
					return { success: true };
				} else {
					console.error('updateMypageInfo 실패:', res);
					const errorMessage = res.result.extraMessage || '정보 수정에 실패했습니다.';
					return { success: false, message: errorMessage };
				}
			} catch (error) {
				console.error('updateMypageInfo 예외 발생:', error);
				return { success: false, message: '서버 통신 중 오류가 발생했습니다.' };
			}
		};

		/** 마이페이지 SNS 연결 조회 */
		const getSnsConnectList = async () => {
			try {
				const res: ApiResponse<MySnsListData[]> = await $api(setUrl.GET_MY_SNS_LIST);
				if (res.result.code === '200') {
					mySnsList.value = res.data;
				} else {
					console.error('getSnsConnectList 실패:', res);
				}
			} catch (error) {
				console.error('getSnsConnectList 예외 발생:', error);
				return false;
			}
		};

		/** 마이페이지 SNS 연결 해제 */
		const postDisconnectSns = async (snsData: MySnsListData): Promise<boolean> => {
			const params = {
				snsType: snsData.snsType,
				snsAcntSeq: snsData.snsAcntSeq,
			};

			try {
				const res: ApiResponse<unknown> = await $api(setUrl.POST_MY_SNS_LIST, {
					method: 'POST',
					body: params,
				});
				if (res.result.code === '200') {
					await getSnsConnectList();
					return true; // 컴포넌트에서 토스트 띄우기용
				} else {
					console.error('postDisconnectSns 실패:', res);
					return false;
				}
			} catch (error) {
				console.error('postDisconnectSns 예외 발생:', error);
				return false;
			}
		};

		/** INSTG 재연동 reConnectSns reConnectInstg*/
		const reConnectInstg = async () => {
			try {
				const token = loginData.value.token;
				const config = useRuntimeConfig();
				const baseURL = config.public.apiBaseUrl; //  API 서버 URL

				const { data } = await useFetch<string>(setUrl.GET_INSTG_RE_AUTH, {
					method: 'GET',
					baseURL,
					headers: {
						Authorization: `Bearer ${token}`,
						'Content-Type': 'application/json',
					},
					params: {
						isApp: checkIsWebView() ? 'Y' : 'N',
					},
				});

				return data.value; // 인스타그램 url
			} catch (error) {
				console.error('reConnectSns 예외 발생:', error);
				return false;
			}
		};
		/** YTB 재연동  reConnectYtb*/
		const reConnectYtb = async () => {
			try {
				const token = loginData.value.token;
				const config = useRuntimeConfig();
				const baseURL = config.public.apiBaseUrl; //  API 서버 URL

				const { data } = await useFetch<string>(setUrl.GET_YOUTUBE_AUTH_RE, {
					method: 'GET',
					baseURL,
					headers: {
						Authorization: `Bearer ${token}`,
						'Content-Type': 'application/json',
					},
					params: {
						isApp: checkIsWebView() ? 'Y' : 'N',
					},
				});

				return data.value; // 인스타그램 url
			} catch (error) {
				console.error('reConnectSns 예외 발생:', error);
				return false;
			}
		};
		/** TIKTOK 재연동  reConnectTiktok*/
		const reConnectTiktok = async () => {
			try {
				const token = loginData.value.token;
				const config = useRuntimeConfig();
				const baseURL = config.public.apiBaseUrl; //  API 서버 URL

				const { data } = await useFetch<string>(setUrl.GET_TIKTOK_AUTH_RE, {
					method: 'GET',
					baseURL,
					headers: {
						Authorization: `Bearer ${token}`,
						'Content-Type': 'application/json',
					},
					params: {
						isApp: checkIsWebView() ? 'Y' : 'N',
					},
				});

				return data.value; // 인스타그램 url
			} catch (error) {
				console.error('reConnectSns 예외 발생:', error);
				return false;
			}
		};

		/** 회원탈퇴 */
		const postWithdrawUser = async (quitResnList: string[], rmk: string): Promise<boolean> => {
			try {
				const params = {
					quitResnList: quitResnList,
					rmk: rmk,
				};
				const res: ApiResponse<unknown> = await $api(setUrl.POST_QUIT_USER, {
					method: 'POST',
					body: params,
				});
				if (res.result.code === '200') {
					// await getSnsConnectList(); // 이게 왜 들어가있지
					// loginStore.logout(); // 로그아웃
					return true; // 컴포넌트에서 토스트 띄우기용
				} else {
					console.error('postWithdrawUser 실패:', res);
					return false;
				}
			} catch (error) {
				console.error('postDisconnectSns 예외 발생:', error);
				return false;
			}
		};

		/** 알림설정 */
		const toBoolean = (val?: string) => val === 'Y';
		const getAlarmData = async () => {
			if (isLoggedIn.value) {
				try {
					const res: ApiResponse<AlarmData> = await $api(setUrl.MYPAGE_ALARM);

					if (res.result.code === '200') {
						if (res.data) {
							alarmData.value = res.data;
						} else {
							alarmData.value = {
								noticeYn: 'N',
								mrktYn: 'N',
								plannerYn: 'N',
								mntzYn: 'N',
								cmpYn: 'N',
								eventYn: 'N',
								emailAlarmYn: 'N',
								smsAlarmYn: 'N',
								kakaoAlarmYn: 'N',
								appAlarmYn: 'N',
							};
						}
						if (alarmData.value !== null) {
							// 서버 데이터를 불리언 값으로 변환
							Object.keys(defaultAlarmState).forEach(key => {
								if (key in alarmData.value) {
									convertAlarmData.value[key as keyof AlarmBooleanData] = toBoolean(
										alarmData.value[key],
									);
								}
							});
						}
					} else {
						console.error('getAlarmData 실패:', res);
					}
				} catch (error) {
					console.error('getAlarmData 예외 발생:', error);
					return false;
				}
			}
		};

		/** 알림설정 변경 */
		const postAlarmData = async (params: Partial<AlarmData>): Promise<boolean> => {
			try {
				await globalStore.getPublicKey(); // 퍼블릭 키 가져오기
				const encryptTool = encryptPayload(publicKey.value);

				const payload: Partial<AlarmData & { iv: string; encKey: string }> = {
					noticeYn: params.noticeYn,
					plannerYn: params.plannerYn,
					mntzYn: params.mntzYn,
					cmpYn: params.cmpYn,
					eventYn: params.eventYn,
					emailAlarmYn: params.emailAlarmYn,
					smsAlarmYn: params.smsAlarmYn,
					kakaoAlarmYn: params.kakaoAlarmYn,
					mrktYn: params.mrktYn,
					iv: encryptTool.encryptedIv,
					encKey: encryptTool.encryptedKey,
				};
				// 모바일 알림 설정 추가
				if (isMobile.value) {
					payload.appAlarmYn = params.appAlarmYn;
				}

				const res: ApiResponse<AlarmData> = await $api(setUrl.MYPAGE_ALARM, {
					method: 'POST',
					body: payload,
				});
				if (res.result.code === '200') {
					loginStore.getUserInfo(); // 로그인 정보 재조회
					return true;
				} else {
					console.error('postAlarmData 실패:', res);
					return false;
				}
			} catch (error) {
				console.error('postAlarmData 예외 발생:', error);
				return false;
			}
		};
		onMounted(() => {});

		return {
			mypageData,
			mySnsList,
			alarmData,
			convertAlarmData,
			nickName,
			getMypageInfo,
			updateMypageInfo,
			getSnsConnectList,
			postDisconnectSns,
			// reConnectSns,
			reConnectInstg,
			reConnectYtb,
			reConnectTiktok,
			postWithdrawUser,
			getAlarmData,
			postAlarmData,
		};
	},
	{
		persist: {
			storage: piniaPluginPersistedstate.sessionStorage(),
		},
	},
);
