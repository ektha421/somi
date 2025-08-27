import { setUrl } from '@/utils/url.config';

export const useLinkStore = defineStore(
	'linkStore',
	() => {
		const { $api } = useNuxtApp();

		const activeTab = ref('profile'); // 현재 탭: 프로필, 링크블록, 디자인
		const isDirty = ref(false); // 저장 여부
		const linkId = ref<string>(''); // 링크 아이디

		/** === 프로필 데이터 === */
		const profileData: Ref<LinkProfile> = ref({
			mltlnSeq: 0, // 멀티링크 순번
			link: '', // 멀티링크
			profileStyle: '01', // 프로필 스타일
			profileImgType: 'IMG', // 프로필 이미지 타입(EMTC, IMG)
			profileImgUrl: null, // 프로필 이미지 주소
			profileImgNm: null, // 프로필 이미지 이름
			profileImgSize: '', // 프로필 이미지 사이즈
			profileEmtc: '😀', // 프로필 이모티콘
			profileBckgType: 'DRCT', // 프로필 배경 이미지 타입(DRCT, RCM, COLOR)
			profileBckgImgUrl: null, // 프로필 배경 이미지 주소
			profileBckgImgNm: null, // 프로필 배경 이미지 이름
			profileBckgColor: null, // 프로필 배경색(기본 흰색)
			profileBckgImgSeq: 0, // 선택 배경
			profileBckgImgSize: '', // 프로필 배경 사이즈
			name: '', // 프로필 이름
			dscr: '', //프로필 설명
			instgUrl: null, // 인스타 주소
			naverBlogUrl: null, // 네이버 주소
			ytbUrl: null, // 유튜브 주소
			tiktokUrl: null, // 틱톡 주소
			xurl: null,
		});
		const profileImg = ref<File | []>([]); // 프로필 직접 등록 이미지
		const profileBckgImg = ref<File | []>([]); // 프로필 배경 이미지
		const profileRcmBckgImgUrl = ref<string | null>(null); // 프로필 추천 배경 이미지 URL
		const profileBckgList = ref<ProfileBckg[]>([]); // 프로필 추천 배경 이미지 목록
		const profileBckgImgSeq = ref<number>(0); // 프로필 추천 배경 이미지

		/** === 디자인 데이터 === */
		const designData: Ref<LinkDesign> = ref({
			designSeq: 0,
			pageBckgType: 'COLOR',
			pageBckgImgUrl: null,
			pageBckgImgNm: null,
			pageBckgImgSize: '',
			pageBckgColor: '#F2F2F2',
			pageBckgImgSeq: 0,
			wordColor: '#000000',
			blockBtnStyle: '01',
			blockColor: '#FFFFFF',
			blockWordColor: '#000000',
			lineColor: '#000000',
			btnColor: '#000000',
			btnWordColor: '#FFFFFF',
		});

		const pageBckgImg = ref<File | []>([]); // 페이지 배경 직접 등록 이미지
		const pageRcmBckgImgUrl = ref<string | null>(null); // 페이지 추천 배경 이미지 URL
		const pageBckgList = ref<PageBckgList[]>([]); // 페이지 추천 배경 이미지 목록
		const pageBckgImgSeq = ref<number>(0); // 페이지 배경 추천 이미지

		/** === 링크 블록 데이터 === */
		const blockTypeList: Ref<BlockType[]> = ref([]); // 블록 타입 목록
		const deleteList = ref<{ type: string; seq: number }[]>([]); // 삭제 블록 목록
		const blockList: Ref<BlockItemRes[]> = ref([]); // 블록 리스트
		const blockImageList = ref<BlockImage[]>([]); // 블록 이미지들 모음

		/** 멀티링크 추천 배경 목록 조회 */
		const getMultiBgList = async () => {
			try {
				const res = await $api<ApiResponse<ProfileBckg[]>>(setUrl.GET_MULTI_RECOMMEND_LIST);
				if (res.result.code === '200') {
					profileBckgList.value = res.data.profileBckgList;
					pageBckgList.value = res.data.pageBckgList;
				}
			} catch (error) {
				console.error('getMultiBgList 실패:', error);
			}
		};

		/** 블록 타입 목록 조회 */
		const getBlockTypeList = async () => {
			try {
				const res = await $api<ApiResponse<BlockType[]>>(setUrl.GET_MULTI_TYPE_LIST);
				if (res.result.code === '200') {
					blockTypeList.value = res.data;
				}
			} catch (error) {
				console.error('getBlockTypeList 실패:', error);
			}
		};

		/** 수정사항 발생시 변동사항 여부 체크 */
		let stopWatch: (() => void) | null = null;

		// watch를 등록하고 stopWatch에 저장
		const startWatch = () => {
			if (stopWatch) stopWatch();
			stopWatch = watch(
				[profileData, designData, blockList, blockImageList, profileBckgImgSeq, pageBckgImgSeq],
				() => {
					isDirty.value = true;
				},
				{ deep: true },
			);
		};

		/** 프로필, 디자인 데이터 조회 */
		const getProfileDesign = async () => {
			isDirty.value = false; // 저장 변경 사항 없음으로 초기화
			if (stopWatch) stopWatch(); // 일시 정지
			try {
				const res = await $api<ApiResponse<MultiLinkProfileDesign>>(setUrl.GET_PROFILE_DESIGN_DATA);
				if (res.result.code === '200') {
					const data = res.data;

					profileData.value = { ...data };
					designData.value = { ...data.design };
					pageBckgImgSeq.value = data.design.pageBckgImgSeq || 0;
					profileBckgImgSeq.value = data.profileBckgImgSeq || 0;
				}
			} catch (error) {
				console.error('getProfileDesign 실패:', error);
			} finally {
				startWatch(); // 다시 watch 시작
			}
		};

		/** 링크 블록 데이터 조회 */
		const getBlockList = async () => {
			isDirty.value = false; // 저장 변경 사항 없음으로 초기화
			blockImageList.value = [];
			if (stopWatch) stopWatch(); // 일시 정지
			try {
				const res = await $api<ApiResponse<MultiLinkDataRes>>(setUrl.GET_MULTI_BLOCK_LIST);
				if (res.result.code === '200') {
					const data = res.data;
					blockList.value = [...data.blockList];
				}
			} catch (error) {
				console.error('getBlockList 실패:', error);
			} finally {
				startWatch(); // 다시 watch 시작
			}
		};

		/** ====== 수정 ====== */
		type UpdateResult<T = unknown> = {
			ok: boolean;
			message: string;
			data?: T;
		};

		/** 프로필 수정 */
		const updateMultiProfile = async () => {
			try {
				const formData = new FormData();

				// 기본 필수값
				formData.append('mltlnSeq', String(profileData.value.mltlnSeq));
				formData.append('profileStyle', profileData.value.profileStyle);
				formData.append('profileBckgType', String(profileData.value.profileBckgType));

				// 이미지 타입과 이모티콘
				formData.append('profileImgType', profileData.value.profileImgType);
				if (profileData.value.profileEmtc)
					formData.append('profileEmtc', profileData.value.profileEmtc);

				// 프로필 이미지
				if (Array.isArray(profileImg.value) && profileImg.value.length > 0) {
					formData.append('profileImg', profileImg.value[0]);
				}

				// 배경 이미지
				if (Array.isArray(profileBckgImg.value) && profileBckgImg.value.length > 0) {
					formData.append('profileBckgImg', profileBckgImg.value[0]);
				}
				if (profileData.value.profileBckgImgSeq) {
					formData.append('profileBckgImgSeq', String(profileData.value.profileBckgImgSeq));
				}
				if (profileData.value.profileBckgColor) {
					formData.append('profileBckgColor', profileData.value.profileBckgColor);
				}

				// 이름/설명 및 SNS 주소
				if (profileData.value.name) formData.append('profileNm', profileData.value.name);
				if (profileData.value.dscr) formData.append('profileDscr', profileData.value.dscr);
				if (profileData.value.instgUrl) formData.append('instgUrl', profileData.value.instgUrl);
				if (profileData.value.naverBlogUrl)
					formData.append('naverBlogUrl', profileData.value.naverBlogUrl);
				if (profileData.value.ytbUrl) formData.append('ytbUrl', profileData.value.ytbUrl);
				if (profileData.value.tiktokUrl) formData.append('tiktokUrl', profileData.value.tiktokUrl);
				if (profileData.value.xurl) formData.append('xurl', profileData.value.xurl);

				// API 호출
				const res = await $api(setUrl.PATCH_MULTI_PROFILE, {
					method: 'PATCH',
					body: formData,
				});

				const code = res?.result?.code;

				if (code === '200') {
					isDirty.value = false;
					// 필요 시 최신 데이터 재조회
					// - 프로필 자체를 다시 가져오는 함수가 있으면 그걸 호출하세요.
					// - 현재는 디자인 재조회만 있길래 그대로 유지합니다.
					await getProfileDesign();
					return { ok: true, message: '프로필이 저장되었습니다.', data: res };
				} else {
					return {
						ok: false,
						message: '일시적인 오류로 저장이 되지 않았어요.<br/>잠시후 다시 시도해주세요.',
					};
				}
			} catch (error) {
				console.error('updateMultiProfile 실패:', error);
				return {
					ok: false,
					message: '일시적인 오류로 저장이 되지 않았어요.<br/>잠시후 다시 시도해주세요.',
				};
			}
		};

		/** 디자인 수정 */
		const updateMultiDesign = async (): Promise<UpdateResult> => {
			try {
				const formData = new FormData();

				// 필수값들
				formData.append('designSeq', String(designData.value.designSeq));
				formData.append('pageBckgType', designData.value.pageBckgType);
				formData.append('wordColor', designData.value.wordColor);
				formData.append('blockBtnStyle', designData.value.blockBtnStyle);
				formData.append('blockColor', designData.value.blockColor);
				formData.append('blockWordColor', designData.value.blockWordColor);
				formData.append('btnColor', designData.value.btnColor);
				formData.append('btnWordColor', designData.value.btnWordColor);
				formData.append('lineColor', designData.value.lineColor);

				// 배경 이미지 타입이 직접등록일 경우만 이미지 첨부
				if (designData.value.pageBckgType === 'DRCT') {
					if (Array.isArray(pageBckgImg.value) && pageBckgImg.value.length > 0) {
						formData.append('pageBckgImg', pageBckgImg.value[0]);
					}
				}

				// 추천 이미지 선택 시
				if (designData.value.pageBckgImgSeq) {
					formData.append('pageBckgImgSeq', String(designData.value.pageBckgImgSeq));
				}

				// 배경색이 있을 경우
				if (designData.value.pageBckgColor) {
					formData.append('pageBckgColor', designData.value.pageBckgColor);
				}

				// API 호출
				const res = await $api(setUrl.PATCH_MULTI_DESIGN, {
					method: 'PATCH',
					body: formData,
				});

				const code = res?.result?.code;

				if (code === '200') {
					isDirty.value = false;
					await getProfileDesign();
					return { ok: true, message: '디자인이 저장되었습니다.', data: res };
				} else {
					return {
						ok: false,
						message: '일시적인 오류로 저장이 되지 않았어요.<br/>잠시후 다시 시도해주세요.',
					};
				}
			} catch (error) {
				console.error('updateMultiDesign 실패:', error);
				return {
					ok: false,
					message: '일시적인 오류로 저장이 되지 않았어요.<br/>잠시후 다시 시도해주세요.',
				};
			}
		};

		/** 링크 블록 등록, 수정 */
		/**
		 * 조회 응답을 수정 파라미터 + 파일 FormData 형식으로 변환
		 * @param resData 조회 응답 data
		 * @param files 업로드할 파일 모음 { fileKey: File }
		 */
		const updateMultiLinkBlocks = async () => {
			try {
				const linkBlockList = blockList.value?.map(block => mapBlockForUpdate(block));

				const blockDto = {
					mltlnSeq: profileData.value.mltlnSeq,
					blockList: linkBlockList,
					deleteList: deleteList.value,
				};
				console.log('updateMultiLinkBlocks:', JSON.stringify(blockDto, null, 2));
				const formData = new FormData();

				const jsonObject = JSON.stringify(blockDto);
				const blob = new Blob([jsonObject], { type: 'application/json' });
				formData.append('blockDto', blob);

				blockImageList.value.forEach(v => {
					formData.append(String(v.fileKey), v.file);
				});

				// API 호출
				const res = await $api(setUrl.POST_MULTI_BLOCK_LIST, {
					method: 'POST',
					body: formData,
				});

				const code = res?.result?.code;

				if (code === '200') {
					isDirty.value = false;
					await getBlockList();
					return { ok: true, message: '링크 블록이 저장되었습니다.', data: res };
				} else if (code === '207') {
					// 동영상 3번 저장 안 됐을 때
					return {
						ok: false,
						message: res?.result?.extraMessage,
					};
				} else {
					return {
						ok: false,
						message: '일시적인 오류로 저장이 되지 않았어요.<br/>잠시후 다시 시도해주세요.',
					};
				}
			} catch (error) {
				console.error('updateMultiLinkBlocks 실패:', error);
				return {
					ok: false,
					message: '일시적인 오류로 저장이 되지 않았어요.<br/>잠시후 다시 시도해주세요.',
				};
			}
		};

		/**
		 * 조회 데이터를 수정용 포맷으로 변환
		 */
		const mapBlockForUpdate = (block: BlockItemRes): Partial<BlockItem> => {
			switch (block.blockType) {
				case 'LINK':
					return {
						type: 'LINK',
						sortOrd: block.sortOrd,
						visibleYn: block.visibleYn,
						seq: block.blockSeq ?? null,
						moveUrl: block.moveUrl,
						fileKey: block.sortOrd,
						linkStyle: block.linkStyle,
						titl: block.titl,
					} as BlockItem;

				case 'TEXT':
					return {
						type: 'TEXT',
						sortOrd: block.sortOrd,
						visibleYn: block.visibleYn,
						seq: block.blockSeq ?? null,
						text: block.text,
						textAlign: block.textAlign,
					} as BlockItem;

				case 'IMAGE':
					return {
						type: 'IMAGE',
						sortOrd: block.sortOrd,
						visibleYn: block.visibleYn,
						seq: block.blockSeq ?? null,
						moveUrl: block.moveUrl ?? '',
						fileKey: block.sortOrd,
					} as BlockItem;

				case 'VIDEO':
					return {
						type: 'VIDEO',
						sortOrd: block.sortOrd,
						visibleYn: block.visibleYn,
						seq: block.blockSeq ?? null,
						videoUrl: block.videoUrl,
					} as BlockItem;

				case 'MAP':
					return {
						type: 'MAP',
						sortOrd: block.sortOrd,
						visibleYn: block.visibleYn,
						seq: block.blockSeq ?? null,
						dscr: block.dscr,
						addr: block.addr,
						dtlAddr: block.dtlAddr,
						mapLinkUrl: block.mapLinkUrl,
					} as BlockItem;

				case 'LINE':
					return {
						type: 'LINE',
						sortOrd: block.sortOrd,
						visibleYn: block.visibleYn,
						seq: block.blockSeq ?? null,
						mltlnLineStyle: block.lineStyle,
					} as BlockItem;

				case 'INQUIRY':
					return {
						type: 'INQUIRY',
						sortOrd: block.sortOrd,
						visibleYn: block.visibleYn,
						seq: block.blockSeq ?? null,
						inquiryBtnPstn: block.inquiryBtnPstn,
						btnWord: block.btnWord,
						inquiryChannel: block.inquiryChannel,
						inquiryChannelUrl: block.inquiryChannelUrl,
					} as BlockItem;

				case 'FAQ':
					return {
						type: 'FAQ',
						sortOrd: block.sortOrd,
						visibleYn: block.visibleYn,
						seq: block.blockSeq ?? null,
						dscr: block.dscr,
						faqDtlList: block.faqDtlList,
					} as BlockItem;

				case 'SEARCH':
					return {
						type: 'SEARCH',
						sortOrd: block.sortOrd,
						visibleYn: block.visibleYn,
					} as BlockItem;

				default:
					return block as unknown as BlockItem;
			}
		};

		/** 타입별 블록 기본값 가져오기 (조회용 구조) */
		const getDefaultBlock = (blockType: BaseBlockRes['blockType']): BlockItemRes => {
			const base: BaseBlockRes = {
				blockType,
				visibleYn: 'Y',
				sortOrd: blockList.value.length + 1,
				blockSeq: null, // 신규라서 시퀀스 없음
			};

			switch (blockType) {
				case 'FAQ':
					return {
						...base,
						dscr: '',
						faqDtlList: [
							{
								seq: null,
								faqSeq: base.blockSeq,
								sortOrd: 1,
								qstn: '',
								answ: '',
							},
						],
					} as FaqBlockRes;

				case 'IMAGE':
					return {
						...base,
						mediaImg: 0,
						imgUrl: '',
						imgNm: '',
						imgSize: '',
						moveUrl: '',
					} as ImageBlockRes;

				case 'INQUIRY':
					return {
						...base,
						inquiryBtnPstn: ['01'],
						btnWord: '',
						inquiryChannel: 'MAIL',
						inquiryChannelUrl: '',
					} as InquiryBlockRes;

				case 'LINE':
					return {
						...base,
						lineStyle: '01',
					} as LineBlockRes;

				case 'LINK':
					return {
						...base,
						linkImg: null,
						linkStyle: '01',
						imgUrl: '',
						imgNm: '',
						imgSize: '',
						titl: '',
						moveUrl: '',
					} as LinkBlockRes;

				case 'MAP':
					return {
						...base,
						dscr: '',
						addr: '',
						dtlAddr: '',
						mapLinkUrl: '',
					} as MapBlockRes;

				case 'SEARCH':
					return {
						...base,
					} as SearchBlockRes;

				case 'TEXT':
					return {
						...base,
						text: '',
						textAlign: 'L',
					} as TextBlockRes;

				case 'VIDEO':
					return {
						...base,
						videoUrl: '',
						videoTitl: '',
					} as VideoBlockRes;

				default:
					throw new Error(`Unsupported block type: ${blockType}`);
			}
		};

		const addBlock = (type: string) => {
			if (type === 'SEARCH') {
				const exists = blockList.value?.some(block => block.blockType === 'SEARCH');
				if (exists) return; // 이미 있으면 추가 X

				const newBlock = getDefaultBlock(type);
				blockList.value.unshift(newBlock); // 무조건 맨 위에 추가

				// sortOrd 재정렬
				blockList.value.forEach((b, i) => {
					b.sortOrd = i + 1;
				});
				return;
			}

			// 일반 블록 추가 (맨 아래)
			const newBlock = getDefaultBlock(type);
			blockList.value.push(newBlock);
		};

		/** 이미지 블럭,링크 블럭에서 이미지 추가 */
		const addBlockImage = (file: File, fileKey: number) => {
			// 기존에 같은 fileKey 있으면 교체
			const idx = blockImageList.value.findIndex(img => img.fileKey === fileKey);
			if (idx > -1) {
				blockImageList.value[idx] = { file, fileKey };
			} else {
				blockImageList.value.push({ file, fileKey });
			}
			console.log(blockImageList.value);
		};

		/** 이미지 블럭,링크 블럭에서 이미지 제거 */
		const removeBlockImage = (fileKey: number) => {
			const idx = blockImageList.value.findIndex(img => img.fileKey === fileKey);
			if (idx > -1) {
				blockImageList.value.splice(idx, 1);
			}
			console.log(blockImageList.value);
		};

		/**======= 에러 관리 =========*/
		const errors = ref<Record<string, string>>({});

		/** 에러 세팅 */
		const setError = (field: string, message: string) => {
			errors.value[field] = message;
		};

		/** 에러 제거 */
		const clearError = (field: string) => {
			delete errors.value[field];
		};

		/** 모든 에러 초기화 */
		const clearAllErrors = () => {
			errors.value = {};
		};

		/** 필드별 에러 메시지 가져오기 */
		const getError = (field: string) => {
			return errors.value[field] || '';
		};

		/** 프로필 유효성 체크 */
		const validateProfile = () => {
			if (profileData.value.profileStyle === '01' || profileData.value.profileStyle === '03') {
				if (profileData.value.profileImgType === 'IMG' && !profileData.value.profileImgUrl) {
					setError('profileImg', '이미지를 등록해주세요');
				}
			}
			if (profileData.value.profileStyle !== '04') {
				if (profileData.value.profileBckgType === 'DRCT' && !profileData.value.profileBckgImgUrl) {
					setError('profileBckgImg', '이미지를 등록해주세요');
				}
			}

			// SNS URL 패턴
			const patterns = {
				instgUrl: /^https?:\/\/(www\.)?instagram\.com\/[A-Za-z0-9._%-]+\/?$/,
				naverBlogUrl: /^https?:\/\/(blog\.naver\.com|m\.blog\.naver\.com)\/[A-Za-z0-9._%-]+\/?$/,
				ytbUrl: /^https?:\/\/(www\.)?youtube\.com\/(@[A-Za-z0-9._%-]+|channel\/[A-Za-z0-9_-]+)\/?$/,
				tiktokUrl: /^https?:\/\/(www\.)?tiktok\.com\/@[A-Za-z0-9._%-]+\/?$/,
				xurl: /^https?:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9._%-]+\/?$/,
			};

			// SNS URL 유효성 체크
			Object.entries(patterns).forEach(([key, pattern]) => {
				const val = profileData.value[key as keyof typeof profileData.value] as string | null;
				if (val && !pattern.test(val)) {
					setError(key, 'SNS 주소가 정확한 지 확인해주세요');
				}
			});
			return Object.keys(errors.value).length !== 0;
		};

		/** 링크 전체 블록 체크 */
		const validateBlock = () => {
			clearAllErrors();

			blockList.value.forEach(block => {
				console.log(block);
				const fieldPrefix = `${block.blockType}-${block.sortOrd}`;

				switch (block.blockType) {
					case 'LINK': {
						const hasImage =
							!!block.imgUrl || blockImageList.value.some(img => img.fileKey === block.sortOrd);
						if (!hasImage) {
							setError(`${fieldPrefix}-image`, '이미지를 등록해주세요');
						}
						if (!block.titl?.trim()) {
							setError(`${fieldPrefix}-titl`, '링크 제목을 입력해주세요');
						}
						if (!block.moveUrl?.trim() || !validateHomepageUrl(block.moveUrl)) {
							setError(`${fieldPrefix}-moveUrl`, '주소를 정확하게 입력해주세요');
						}
						break;
					}

					case 'TEXT': {
						if (!block.text?.trim()) {
							console.log(block.text);
							setError(`${fieldPrefix}-text`, '텍스트 내용을 입력해주세요');
						}
						break;
					}

					case 'IMAGE': {
						const hasImage = blockImageList.value.some(img => img.fileKey === block.sortOrd);
						if (!hasImage && !block.imgUrl) {
							setError(`${fieldPrefix}-image`, '이미지를 등록해주세요');
						}
						if (!block.moveUrl?.trim() || !validateHomepageUrl(block.moveUrl)) {
							console.log(block.moveUrl);
							setError(`${fieldPrefix}-moveUrl`, '주소가 정확한 지 확인해주세요');
						}
						break;
					}

					case 'VIDEO': {
						const videoUrl = block.videoUrl?.trim() || '';
						if (!isYouTubeVideoUrl(videoUrl) && !isTiktokUrl(videoUrl)) {
							setError(`${fieldPrefix}-videoUrl`, '유튜브 또는 틱톡 URL을 입력해주세요');
						}
						break;
					}

					case 'MAP': {
						if (!block.dscr?.trim()) {
							setError(`${fieldPrefix}-dscr`, '지도에 대해 설명해주세요');
						}
						if (!block.addr?.trim()) {
							setError(`${fieldPrefix}-addr`, '주소를 검색 한 후 선택해주세요');
						}
						break;
					}

					case 'INQUIRY': {
						if (block.inquiryChannel === 'MAIL' && !validateEmail(block.inquiryChannelUrl)) {
							setError(`${fieldPrefix}-inquiryChannelUrl`, '메일 주소를 확인해주세요');
						}

						if (block.inquiryChannel === 'LINK' && !validateHomepageUrl(block.inquiryChannelUrl)) {
							setError(`${fieldPrefix}-inquiryChannelUrl`, '주소가 정확한 지 확인해주세요');
						}
						if (!block.btnWord?.trim()) {
							setError(`${fieldPrefix}-btnWord`, '버튼 문구를 입력해주세요');
						}
						break;
					}

					case 'FAQ': {
						// 안내 문구
						if (!block.dscr?.trim()) {
							setError(`${fieldPrefix}-dscr`, '안내문구를 입력해주세요');
						}
						const list = Array.isArray(block.faqDtlList) ? block.faqDtlList : [];

						list.forEach((item, idx) => {
							// 정렬번호가 있으면 그걸 쓰고, 없으면 1-based index
							const row = item?.sortOrd ?? idx + 1;
							const rowPrefix = `${fieldPrefix}-${row}`;
							if (!item?.qstn?.trim()) {
								setError(`${rowPrefix}-qstn`, `질문을 입력해주세요`);
							}
							if (!item?.answ?.trim()) {
								setError(`${rowPrefix}-answ`, `답변을 입력해주세요`);
							}
						});

						break;
					}

					// 다른 블록 타입 생략 가능
				}
			});

			return Object.keys(errors.value).length !== 0;
		};

		/** 디자인 블록 체크 */
		const validateDesign = () => {
			if (designData.value.pageBckgType === 'DRCT' && !designData.value.pageBckgImgUrl) {
				setError('pageBckgImg', '이미지를 등록해주세요');
			}
			return Object.keys(errors.value).length !== 0;
		};

		/** 공용 유효성 함수 */
		const validateTab = (tab: string) => {
			clearAllErrors();
			switch (tab) {
				case 'profile':
					return validateProfile();
				case 'block':
					return validateBlock();
				case 'design':
					return validateDesign();
				default:
					return { valid: true };
			}
		};

		/** ======= blur 인풋 유효성 체크 ======= */
		const blurValidation = (block: any, field: string, sortOrd?: number) => {
			switch (block.blockType) {
				case 'LINK':
					validateLinkField(block, field);
					break;
				case 'IMAGE':
					validateImageField(block, field);
					break;
				case 'VIDEO':
					if (field === 'videoUrl') validateVideoField(block);
					break;
				case 'MAP':
					validateMapField(block, field);
					break;
				case 'INQUIRY':
					validateInquiryField(block, field);
					break;
				case 'TEXT':
					if (field === 'text') validateTextField(block);
					break;
				case 'FAQ':
					validateFaqField(block, field, sortOrd);
					break;
				default:
			}
		};

		const prefixOf = (b: any) => `${b.blockType}-${b.sortOrd}`;

		const validateLinkField = (block: any, field: string) => {
			const prefix = prefixOf(block);

			if (field === 'titl') {
				if (!block.titl?.trim()) setError(`${prefix}-titl`, '링크 제목을 입력해주세요');
				else clearError(`${prefix}-titl`);
			}

			if (field === 'moveUrl') {
				if (!block.moveUrl?.trim() || !validateHomepageUrl(block.moveUrl)) {
					setError(`${prefix}-moveUrl`, '주소를 정확하게 입력해주세요');
				} else {
					clearError(`${prefix}-moveUrl`);
				}
			}
		};

		const validateImageField = (block: any, field: string) => {
			const prefix = prefixOf(block);

			if (field === 'moveUrl') {
				if (!block.moveUrl?.trim() || !validateHomepageUrl(block.moveUrl)) {
					setError(`${prefix}-moveUrl`, '주소가 정확한 지 확인해주세요');
				} else {
					clearError(`${prefix}-moveUrl`);
				}
			}
		};

		const validateVideoField = (block: any) => {
			const prefix = prefixOf(block);
			const url = block.videoUrl?.trim() || '';
			if (!isYouTubeVideoUrl(url) && !isTiktokUrl(url)) {
				setError(`${prefix}-videoUrl`, '유튜브 또는 틱톡 URL을 입력해주세요');
			} else {
				clearError(`${prefix}-videoUrl`);
			}
		};

		const validateMapField = (block: any, field: string) => {
			const prefix = prefixOf(block);
			if (field === 'dscr') {
				if (!block.dscr?.trim()) setError(`${prefix}-dscr`, '지도에 대해 설명해주세요');
				else clearError(`${prefix}-dscr`);
			}
		};

		const validateInquiryField = (block: any, field: string) => {
			const prefix = prefixOf(block);

			if (field === 'inquiryChannelUrl') {
				if (block.inquiryChannel === 'MAIL') {
					if (!validateEmail(block.inquiryChannelUrl)) {
						setError(`${prefix}-inquiryChannelUrl`, '메일 주소를 확인해주세요');
					} else clearError(`${prefix}-inquiryChannelUrl`);
				} else if (block.inquiryChannel === 'LINK') {
					if (!validateHomepageUrl(block.inquiryChannelUrl)) {
						setError(`${prefix}-inquiryChannelUrl`, '주소가 정확한 지 확인해주세요');
					} else clearError(`${prefix}-inquiryChannelUrl`);
				}
			}

			if (field === 'btnWord') {
				if (!block.btnWord?.trim()) setError(`${prefix}-btnWord`, '버튼 문구를 입력해주세요');
				else clearError(`${prefix}-btnWord`);
			}
		};

		const validateTextField = (block: any) => {
			const prefix = prefixOf(block);
			if (!block.text?.trim()) setError(`${prefix}-text`, '텍스트를 입력해주세요');
			else clearError(`${prefix}-text`);
		};

		const validateFaqField = (block: any, field: 'dscr' | 'qstn' | 'answ', row?: number) => {
			const prefix = prefixOf(block);

			if (field === 'dscr') {
				if (!block.dscr?.trim()) setError(`${prefix}-dscr`, '안내문구를 입력해주세요');
				else clearError(`${prefix}-dscr`);
				return;
			}

			// qstn/answ 는 행 필요
			const list = Array.isArray(block.faqDtlList) ? block.faqDtlList : [];
			const idx = row != null ? list.findIndex((it: any) => it.sortOrd === row) : -1;
			const item = idx >= 0 ? list[idx] : null;
			const rowNum = item?.sortOrd ?? (idx >= 0 ? idx + 1 : 1); // 폴백

			if (!item) return; // 해당 행 없으면 스킵

			const rowPrefix = `${prefix}-${rowNum}`;

			if (field === 'qstn') {
				if (!item.qstn?.trim()) setError(`${rowPrefix}-qstn`, '질문을 입력해주세요');
				else clearError(`${rowPrefix}-qstn`);
			}

			if (field === 'answ') {
				if (!item.answ?.trim()) setError(`${rowPrefix}-answ`, '답변을 입력해주세요');
				else clearError(`${rowPrefix}-answ`);
			}
		};

		/** 스크롤 이벤트 관련 */
		// 동기화용 상태
		const selectedSortOrd = ref<number | null>(null);
		const selectionOrigin = ref<'settings' | 'preview' | null>(null);
		const selectionTS = ref<number>(0); // 최근 선택 타임스탬프(루프/순서 보호)

		const requestSelect = (sortOrd: number, origin: 'settings' | 'preview') => {
			selectedSortOrd.value = sortOrd;
			selectionOrigin.value = origin;
			selectionTS.value = Date.now();
		};

		// 설정 패널에서 특정 블록 펼치기
		const openedSortOrd = ref<number | null>(null);
		const openBlock = (sortOrd: number) => {
			openedSortOrd.value = sortOrd;
		};

		const clearOpenedBlock = () => {
			openedSortOrd.value = null;
		};

		/** 멀티링크 ID 수정 */
		const updateLinkId = async (id: string) => {
			try {
				const res = await $api(setUrl.PATCH_MULTI_ID, {
					method: 'PATCH',
					params: { id: id, mltlnSeq: profileData.value.mltlnSeq },
				});

				if (res.result.code === '200') {
					await getProfileDesign();
				} else {
					console.warn('링크 아이디 수정 실패:', res.result.message);
				}
			} catch (error) {
				console.error('updateLinkId 실패:', error);
			}
		};

		return {
			linkId,
			activeTab,
			profileData,
			profileImg,
			profileBckgImg,
			designData,
			profileBckgList,
			pageBckgList,
			pageBckgImg,
			blockList,
			deleteList,
			blockTypeList,
			profileBckgImgSeq,
			pageBckgImgSeq,
			isDirty,
			blockImageList,
			profileRcmBckgImgUrl,
			pageRcmBckgImgUrl,
			selectedSortOrd,
			selectionOrigin,
			selectionTS,
			openedSortOrd,
			getBlockTypeList,
			getDefaultBlock,
			addBlock,
			getMultiBgList,
			getProfileDesign,
			getBlockList,
			updateMultiProfile,
			updateMultiDesign,
			updateMultiLinkBlocks,
			updateLinkId,
			addBlockImage,
			removeBlockImage,
			validateTab,
			setError,
			getError,
			blurValidation,
			requestSelect,
			openBlock,
			clearOpenedBlock,
		};
	},

	{
		// persist: {
		// 	storage: piniaPluginPersistedstate.sessionStorage(),
		// },
		persist: false,
	},
);
