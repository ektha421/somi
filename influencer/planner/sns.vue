<template>
	<div class="sns-planner-page">
		<!-- s: 프로필 영역 -->
		<PageTitle
			title="내 SNS 플래너"
			sub-title="나의 SNS, 돈이 되는 계정으로 만드는 맞춤 플랜을 따라오세요"
		/>
		<div class="sns-wrapper">
			<!-- isMobile 변경 시점 이슈 때문에 ClientOnly 사용 -->
			<ClientOnly>
				<ProfileContainer v-if="!isMobile" />
				<MobileProfileContainer v-else @open-profile-popup="openProfilePopup" />
			</ClientOnly>
			<!-- e: 프로필 영역 -->

			<div class="sns-content-wrapper">
				<!-- s: 성장 플랜 영역 -->
				<PlannerContainer
					id="planner"
					ref="plannerContainerRef"
					:visible="isModalVisible"
					@mission-achv-item="openAchvModal"
					@open-modal="openModal"
					@close-modal="closeModal"
				/>
				<!-- e: 성장 플랜 영역 -->

				<!-- s: 이 주의 콘텐츠 리포트 -->
				<div class="content-report-wrapper">
					<SectionContainer section-title="이 주의 콘텐츠 리포트">
						<template #content>
							<!-- s: 콘텐츠 없을 때 -->
							<NoContent v-if="isEmpty" />
							<!-- e: 콘텐츠 없을 때 -->
							<div
								v-else
								class="img-card-wrapper"
								:class="{ tiktok: selectedProfile?.snsType === 'TIKTOK' }"
							>
								<ImageCard
									v-for="(content, i) in instagramBlogPosts"
									:key="i"
									class="img-card"
									:info-data="content"
									:sns-type="selectedProfile?.snsType"
									card-type="hotContent"
								/>

								<ImageCardFlexible
									v-for="(content, i) in tiktokYoutubePosts"
									:key="i"
									:info-data="content"
									:sns-type="selectedProfile?.snsType"
									:card-type="selectedProfile?.snsType === 'TIKTOK' ? '9:16' : '16:9'"
								/>
							</div>
						</template>
					</SectionContainer>
				</div>
				<!-- e: 이 주의 콘텐츠 리포트 -->

				<!-- s: 계정 연동O/카테고리 설정X 모달 -->
				<BlurContent
					v-if="
						isDataLoaded &&
						loginStore.userInfo?.snsAcntList &&
						loginStore.userInfo.snsAcntList.length > 0 &&
						userInfo?.ctgStartYn !== 'Y'
					"
					:title="`‘${userInfo?.snsNm || userInfo?.snsUserNm}’ 님!<br/> 카테고리를 설정하고,<br/> 나를 부자로 만들어줄<br/> 맞춤형 플랜을 시작해보세요!`"
					font-size="lg"
					:is-fixed="isMobile"
					button-label="바로 시작하기"
					:top-position="'200px'"
					@click-button="openCategoryModal"
				/>
				<!-- e: 계정 연동O/카테고리 설정X 모달 -->
			</div>

			<Teleport v-if="isModalVisible" to="body">
				<LazyImage
					class="polygon-img"
					src="/images/png/polygon.png"
					alt="polygon"
					:image-style="polygonStyle"
					:show-placeholder="false"
				/>
				<div class="mission-modal-dim"></div>
				<div class="mission-modal" :style="modalStyle">
					<div class="title-wrapper">
						<div class="title">
							3초면 끝나는<br />
							<span>‘벤치마킹’ 미션</span>부터 해볼까요?
						</div>
						<div class="sub-title">지금 인증을 하지 않으면 수당 받을 확률이 줄어요!</div>
					</div>
					<div class="button-wrapper">
						<div class="button" @click="goMission">미션 인증하기</div>
					</div>
				</div>
			</Teleport>

			<!-- s: 계정 연동X 모달 -->
			<BlurContent
				v-if="
					isDataLoaded &&
					loginStore.userInfo?.snsAcntList &&
					loginStore.userInfo.snsAcntList.length === 0
				"
				title="계정을 연동하고<br/> 카테고리를 설정하면,<br/> 나를 부자로 만들어줄<br/> 맞춤형 플랜을 시작할 수 있어요!"
				font-size="lg"
				button-label="바로 시작하기"
				:is-fixed="isMobile"
				:top-position="'350px'"
				@click-button="connectSns"
			/>
			<!-- e: 계정 연동X 모달 -->
		</div>

		<!-- s: 모바일 프로필 변경 팝업 -->
		<Transition name="popup-from-bottom">
			<BaseBottomPopup v-if="isPopup" v-on-click-outside="closeProfilePopup">
				<template #content>
					<MobileProfileChangePopup @close-popup="closeProfilePopup" />
				</template>
			</BaseBottomPopup>
		</Transition>
		<!-- e: 모바일 프로필 변경 팝업 -->

		<!-- s: 미션 인증 모달 -->
		<MissionAchvModal ref="modalMissionAchv" modal-type="summary" @closed="onMissionModalClosed" />
		<!-- @first-mission-achieved="handleFirstMissionAchieved" -->
		<!-- e: 미션 인증 모달 -->

		<!-- s: 카테고리 설정 모달 -->
		<SelectCategoryModal ref="selectCategory" mode="planner" :cb="onClickStart" />
		<!-- e: 카테고리 설정 모달 -->

		<!-- 계정 재연동 모달 -->
		<AccountReconnect ref="accountReconnectModal" />

		<!-- s: 계정 연동O/카테고리 설정O: 최초 1회 모달 -->
		<PlanStartModal ref="planStartModal" @confirm="onClickConfirm" />
		<!-- e: 계정 연동O/카테고리 설정O: 최초 1회 모달 -->

		<!-- s: 미션 최초 1회 완료 모달 -->
		<BaseAlertDialog
			ref="missionComplete"
			message=""
			:buttons="[
				{
					label: '확인',
					type: 'cta',
					onClick: handleConfirm,
				},
			]"
			:close-on-dim-click="false"
			:content-no-margin="true"
			@dim-click="handleConfirm"
		>
			<template #content>
				<div class="alert-content-slot">
					<div class="title-wrapper">
						<div class="title">첫 미션 완료! 🎉</div>
						<div class="content">지금부터 수당 적립이 시작됐어요.</div>
					</div>
					<div class="sub-content">매일 미션으로 계정도 키우고, 수당도 챙겨보세요.</div>
				</div>
			</template>
		</BaseAlertDialog>
		<!-- e: 미션 최초 1회 완료 모달 -->

		<!--  s: 성장 플랜 달성률 기준 변경 공지 모달 -->
		<MissionNoticePopup ref="missionNoticePopup" @close="onMissionNoticeClose" />
	</div>
</template>

<script setup lang="ts">
import ProfileContainer from './components/ProfileContainer.vue';
import PlannerContainer from './components/PlannerContainer.vue';
import MissionAchvModal from '~/components/modal/MissionAchvModal.vue';
import PlanStartModal from './components/PlanStartModal.vue';
import MobileProfileContainer from './components/MobileProfileContainer.vue';
import MobileProfileChangePopup from '~/components/MobileProfileChangePopup.vue';
import BaseBottomPopup from '~/components/common/BaseBottomPopup.vue';
import NoContent from './components/NoContent.vue';
import BlurContent from '~/components/BlurContent.vue';
import AccountReconnect from '~/components/AccountReconnect.vue';
import ImageCardFlexible from '~/components/ImageCardFlexible.vue';
import SelectCategoryModal from '~/components/SelectCategoryModal.vue';
import BaseAlertDialog from '~/components/common/BaseAlertDialog.vue';
import MissionNoticePopup from './components/MissionNoticePopup.vue';
import LazyImage from '~/components/common/LazyImage.vue';

import { storeToRefs } from 'pinia';
import { vOnClickOutside } from '@vueuse/components';
import { useGlobalStore } from '~/stores/globalStore';
import { useMainStore } from '~/stores/mainStore';
import { usePlannerStore } from '~/stores/plannerStore';
import { FormattedToday } from '@/utils/date';

const { preloadPageImages, preloadUpcomingImages } = useImagePreloader();

const { isMobile, isDimmed, isGoMission, isFromSignUp, isMobileSub, isWebView } =
	storeToRefs(useGlobalStore());
const { selectedProfile, userAccountList, forceShowCoachmark } = storeToRefs(useMainStore());
const { postList, isEmpty, searchDate, userInfo } = storeToRefs(usePlannerStore());
const { missionStatusList, missionAchvItem } = storeToRefs(usePlannerStore());
// const { categoryList, finalCategory } = storeToRefs(useCategoryStore());
const loginStore = useLoginStore();
const mainStore = useMainStore();
const plannerStore = usePlannerStore();
const categoryStore = useCategoryStore();
const plannerContainerRef = ref<InstanceType<typeof PlannerContainer> | null>(null);
useSeoMeta({
	title: '내 SNS 플래너 | 라운드클럽',
	description: '나의 SNS, 돈이 되는 계정으로 만드는 맞춤 플랜을 따라오세요',
	ogTitle: '내 SNS 플래너 | 라운드클럽',
	ogDescription: '나의 SNS, 돈이 되는 계정으로 만드는 맞춤 플랜을 따라오세요',
	ogImage: 'https://www.rroundclub.com/images/png/shared-img.png',
});

const accountReconnectModal = ref();
const missionComplete = ref();
const missionNoticePopup = ref();

const pendingFirst = ref(false);

const onMissionModalClosed = () => {
	if (pendingFirst.value) {
		pendingFirst.value = false;
		setTimeout(() => missionComplete.value?.open?.(), 300);
	}
};

// 첫 미션 완료 alert 확인 버튼
const handleConfirm = () => {
	missionComplete.value?.close(); // 최초 1회 미션 알럿 close
};

/** 공지 모달 닫힘 이벤트 핸들러 */
const onMissionNoticeClose = () => {
	// 공지 모달이 닫힌 후 벤치마킹 팝업 조건 체크
	if (
		selectedProfile.value?.firstMissionAchvYn === 'N' &&
		selectedProfile.value?.ctgStartYn === 'Y' &&
		!isModalVisible.value &&
		userInfo.value?.planStartYn === 'Y'
	) {
		// 페이지 이동 중이 아닐 때만 벤치마킹 팝업 표시
		setTimeout(() => {
			// 현재 페이지가 여전히 sns 페이지인지 확인
			if (import.meta.client && window.location.pathname === '/planner/sns') {
				plannerContainerRef.value?.openModal();
			}
		}, 300); // 공지 모달 닫힘 애니메이션 후 벤치마킹 팝업 표시
	}
};
const isPopup: Ref<boolean> = ref(false); // 모바일 계정변경 팝업
const selectCategory = ref<InstanceType<typeof SelectCategoryModal> | null>(null);

const isModalVisible = ref(false);
const modalStyle = ref<Record<string, string>>({});
const polygonStyle = ref<Record<string, string>>({});
const scrollY = ref(0);
const isDataLoaded = ref(false); // 데이터 로딩 완료 상태

const lockScroll = (targetScrollY?: number) => {
	// 이미 body가 fixed 상태라면 (다른 모달이 이미 열려있다면) 기존 스크롤 위치 보존
	if (document.body.style.position === 'fixed') {
		return;
	}

	// 전달된 스크롤 위치가 있으면 사용, 없으면 현재 위치 사용
	const scrollPosition = targetScrollY !== undefined ? targetScrollY : window.scrollY;
	scrollY.value = scrollPosition;
	document.body.style.position = 'fixed';
	document.body.style.top = `-${scrollPosition}px`;
	document.body.style.left = '0';
	document.body.style.right = '0';
	document.body.style.width = '100%';
	document.body.style.overflow = 'hidden';
};

const closeModal = () => {
	isModalVisible.value = false;

	// 스크롤 위치 복원을 위한 값 저장
	const savedScrollY = scrollY.value;

	document.body.style.position = '';
	document.body.style.top = '';
	document.body.style.left = '';
	document.body.style.right = '';
	document.body.style.width = '';
	document.body.style.overflow = '';

	// 다음 프레임에서 스크롤 복원 (DOM 업데이트 후)
	requestAnimationFrame(() => {
		window.scrollTo({
			top: savedScrollY,
			behavior: 'auto', // 즉시 이동
		});
	});
};

let resizeTimeout: ReturnType<typeof setTimeout>;

const updateModalPosition = () => {
	if (!isModalVisible.value) return;

	// 디바운싱: 창 크기 변경이 끝난 후 100ms 후에 실행
	clearTimeout(resizeTimeout);
	resizeTimeout = setTimeout(() => {
		// 스크롤 없이 단순히 모달 위치만 재계산
		plannerContainerRef.value?.openModal();
	}, 100);
};

const openModal = (
	newModalStyle: Record<string, string>,
	newPolygonStyle: Record<string, string>,
) => {
	// ✅ 카테고리 설정이 안 되어 있다면 벤치마킹 모달 띄우지 않음
	if (userInfo.value?.ctgStartYn !== 'Y') return;

	// ✅ 공지 모달이 열려있다면 벤치마킹 모달 띄우지 않음
	if (missionNoticePopup.value?.isOpen) return;
	if (isMobile.value) {
		// 1. 모달을 보여줄 위치로 스크롤 이동
		nextTick(() => {
			const formEl = plannerContainerRef.value?.getTargetElement?.() ?? null;

			if (formEl) {
				const offset = 120; // 원하는 여백
				const targetTop = formEl.getBoundingClientRect().top + window.scrollY - offset;
				const maxScroll = document.body.scrollHeight - window.innerHeight;

				// 너무 위로 안 올라가도록 제한
				const finalScrollY = Math.min(targetTop, maxScroll);

				window.scrollTo({ top: finalScrollY, behavior: 'smooth' });

				let scrollTimer: ReturnType<typeof setTimeout>;

				const onScroll = () => {
					clearTimeout(scrollTimer); // 이전 타이머 무효화
					scrollTimer = setTimeout(() => {
						window.removeEventListener('scroll', onScroll); // 감지 종료
						lockScroll(); // 화면 고정
					}, 100); //
				};

				window.addEventListener('scroll', onScroll);
			}
		});
	} else {
		nextTick(() => {
			const formEl = document.getElementById('planner');
			if (formEl) {
				// 부드러운 스크롤 이동
				formEl.scrollIntoView({ behavior: 'smooth' });

				// 스크롤 완료 후 락 (스크롤 애니메이션 시간 고려)
				setTimeout(() => {
					lockScroll();
				}, 500);
			}
		});
	}

	// 3. 모달 스타일 지정
	modalStyle.value = newModalStyle;
	polygonStyle.value = newPolygonStyle;

	// FIX: 'N'
	isModalVisible.value = true;
};

/** 미션 인증 모달 */
const modalMissionAchv = ref<InstanceType<typeof MissionAchvModal> | null>(null);
const openAchvModal = () => {
	// 벤치마킹 모달 있는 경우
	if (isModalVisible.value) {
		closeModal();
	}
	if (modalMissionAchv.value !== null) {
		modalMissionAchv.value.openModal();
	}
};

const goMission = () => {
	closeModal();

	// 벤치마킹 세팅
	const benchmarkingMission = missionStatusList.value.find(
		item => item.planType === '02' && item.planNm === '벤치마킹',
	);
	if (benchmarkingMission) {
		missionAchvItem.value = benchmarkingMission as MissionStatus;
	}

	openAchvModal();
};

/** 계정 변경 감지  */
watch(
	() => selectedProfile.value,
	async newProfile => {
		if (newProfile) {
			// 미션 인증으로 들어온 경우에는 계정 변경 처리를 하지 않음
			// if (isGoMission.value) {
			// 	console.log('미션 인증 모드 - 계정 변경 처리 스킵');
			// 	return;
			// }

			// 계정 변경 시 로딩 상태 초기화
			isDataLoaded.value = false;

			//주차 초기화
			searchDate.value = FormattedToday;
			await plannerStore.getPlannerData();
			await plannerStore.getPopKeyword();

			// 데이터 로딩 완료
			isDataLoaded.value = true;

			// 콘텐츠 이미지들 프리로딩 (백그라운드에서)
			if (postList.value && postList.value.length > 0) {
				const imageUrls = postList.value
					.slice(0, 8) // 처음 8개만 프리로딩
					.map(post => post.thmbnUrl || post.thumbnailUrl)
					.filter(Boolean);

				preloadUpcomingImages(imageUrls, 500);
			}

			if (newProfile.validYn === 'N') {
				accountReconnectModal.value.open();
			}

			// 벤치마킹 미션 조건 체크 후 openModal 호출
			if (
				newProfile.firstMissionAchvYn === 'N' &&
				newProfile.ctgStartYn === 'Y' &&
				!isModalVisible.value &&
				userInfo.value?.planStartYn === 'Y' &&
				!missionNoticePopup.value?.isOpen
			) {
				await nextTick(); // DOM 업데이트 기다림
				setTimeout(() => {
					plannerContainerRef.value?.openModal();
				}, 200);
			}
		}
	},
	{
		deep: true,
	},
);

watch(
	() => searchDate.value,
	newDate => {
		plannerStore.handleDateChange(newDate);
	},
);

watch(
	() => userInfo.value?.snsType,
	newSnsType => {
		if (newSnsType) {
			checkPlanStatus();
		}
	},
);

// 첫 방문 시 뜨는 모달 해제 후 팝업
watch(
	() => userInfo.value?.planStartYn,
	newPlanStart => {
		if (newPlanStart) {
			// 일시적 모달 띄우기(공지)
			const now = new Date();
			const startDate = new Date('2025-08-11T00:00:00');
			const endDate = new Date('2025-08-12T23:59:59');
			if (now >= startDate && now <= endDate) {
				const missionNoticeCookie = useCookie('missionNoticeDoNotShowAgain');
				if (!missionNoticeCookie.value && userInfo.value?.planStartYn === 'Y') {
					missionNoticePopup.value.open();
				}
			}
		}
	},
);

// 미션 달성 여부 체크 (N -> Y)
watch(
	() => selectedProfile.value?.firstMissionAchvYn,
	(newValue, oldValue) => {
		if (oldValue === 'N' && newValue === 'Y') {
			pendingFirst.value = true;
		}
	},
);

const instagramBlogPosts = computed(() => {
	const snsType = selectedProfile.value?.snsType;
	if (snsType === 'INSTG' || snsType === 'NAVERBLOG') {
		return postList.value;
	}
	return [];
});

const tiktokYoutubePosts = computed(() => {
	const snsType = selectedProfile.value?.snsType;
	if (snsType === 'TIKTOK' || snsType === 'YTB') {
		return postList.value;
	}
	return [];
});

/** 팝업 열기 */
const openProfilePopup = () => {
	isDimmed.value = true;
	isPopup.value = true;
};

/** 팝업 닫기 */
const closeProfilePopup = () => {
	isPopup.value = false;
	isDimmed.value = false;
};

/** 계정 연동O, 카테고리 설정O 플랜 시작 모달(최초 1회) */
const planStartModal = ref<InstanceType<typeof PlanStartModal> | null>(null);
const checkPlanStatus = () => {
	if (userInfo.value && userInfo.value?.ctgStartYn === 'Y' && userInfo.value?.planStartYn !== 'Y') {
		if (planStartModal.value !== null) {
			planStartModal.value.openModal();
		}
	}
};

/** 카테고리 설정 모달 */

const openCategoryModal = () => {
	selectCategory.value?.openCategoryModal();
};
/** 카테고리 선택후 시작하기 */
const onClickStart = async () => {
	if (userInfo.value?.planStartYn !== 'Y') {
		planStartModal.value?.openModal();
	} else {
		isDataLoaded.value = false;
		await plannerStore.getPlannerData();
		await plannerStore.getPopKeyword();
		isDataLoaded.value = true;
	}
};

/** 플랜 시작 모달 확인 버튼 클릭 시 */
const onClickConfirm = async () => {
	const result = await plannerStore.postStartPlan();
	if (result) {
		planStartModal.value?.closeModal();
		isDataLoaded.value = false;
		await plannerStore.getPlannerData();
		await plannerStore.getPopKeyword();
		isDataLoaded.value = true;

		setTimeout(() => {
			if (selectedProfile.value?.firstMissionAchvYn === 'N' && !missionNoticePopup.value?.isOpen) {
				plannerContainerRef.value?.openModal();
			}
		}, 200);
	}
};

const connectSns = () => {
	// SNS 계정 연결 페이지로 이동
	sessionStorage.setItem('preConnectPage', window.location.pathname);
	navigateTo('/sns/connect-sns');
};

// 안드로이드 백버튼 이벤트
if (isWebView.value) {
	useBackHandler(() => {
		if (isPopup.value) {
			closeProfilePopup();
			return true;
		}
		return false;
	});
}

onBeforeRouteLeave(() => {
	if (isModalVisible.value) {
		closeModal();
	}
	missionComplete.value?.close?.();
	planStartModal.value?.closeModal?.();

	// 혹시라도 body 락 남았을 때 대비
	document.body.style.position = '';
	document.body.style.top = '';
	document.body.style.left = '';
	document.body.style.right = '';
	document.body.style.width = '';
	document.body.style.overflow = '';
});

onMounted(async () => {
	// 라우터 변경 감지하여 스크롤 락 해제
	const router = useRouter();
	router.beforeEach(() => {
		// 페이지 이동 시 스크롤 락 해제
		document.body.style.position = '';
		document.body.style.top = '';
		document.body.style.left = '';
		document.body.style.right = '';
		document.body.style.width = '';
		document.body.style.overflow = '';
	});

	// 주차 초기화
	searchDate.value = FormattedToday;
	if (isMobileSub.value) {
		isMobileSub.value = false;
	}

	if (isFromSignUp.value) {
		await mainStore.getSnsAccountList(true);
		await mainStore.getSnsAccountInfo(userAccountList.value[userAccountList.value.length - 1]);
		await plannerStore.getPlannerData();
		await plannerStore.getPopKeyword();
		isFromSignUp.value = false;
	}
	// 미션인증으로 들어온게 아니라면 대표계정으로 변경
	else if (isGoMission.value === false) {
		await mainStore.getSnsAccountList();
		await plannerStore.getPlannerData();
		await plannerStore.getPopKeyword();
	} else {
		await mainStore.getSnsAccountList(true);
		await plannerStore.getPlannerData();
		await plannerStore.getPopKeyword();
	}
	loginStore.getUserInfo(); // 유저정보 업데이트

	// 페이지 중요 이미지 프리로딩
	await preloadPageImages('planner');

	await loginStore.getUserInfo(); // 유저정보 업데이트
	categoryStore.getRrcCategory();

	// 모든 데이터 로딩 완료 후 BlurContent 표시 허용
	isDataLoaded.value = true;

	checkPlanStatus();

	// // 미션 인증으로 들어온 경우 처리
	// if (isGoMission.value) {
	// 	// 미션 인증 모달을 열거나 특정 미션으로 스크롤하는 등의 처리
	// 	// 현재 계정 정보는 유지된 상태
	// 	console.log('미션 인증으로 페이지 진입 - 계정 정보 유지됨');

	// 	// 데이터 로딩 완료 후 미션 인증 관련 처리
	// 	await nextTick();

	// 	// 플래너 컨테이너로 스크롤 이동
	// 	setTimeout(() => {
	// 		const plannerElement = document.getElementById('planner');
	// 		if (plannerElement) {
	// 			plannerElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
	// 		}

	// 		// 벤치마킹 미션이 있고 아직 완료하지 않은 경우 모달 열기
	// 		if (
	// 			selectedProfile.value?.firstMissionAchvYn === 'N' &&
	// 			selectedProfile.value?.ctgStartYn === 'Y' &&
	// 			userInfo.value?.planStartYn === 'Y'
	// 		) {
	// 			setTimeout(() => {
	// 				plannerContainerRef.value?.openModal();
	// 			}, 800); // 스크롤 완료 후 모달 열기
	// 		}
	// 	}, 300);
	// }

	// 미션 인증 상태 초기화는 모든 처리가 완료된 후에 수행
	// setTimeout(() => {
	isGoMission.value = false; // 미션인증으로 들어온 상태 변경
	// }, 1000);

	if (selectedProfile.value?.validYn === 'N') {
		accountReconnectModal.value?.open();
	}

	if (forceShowCoachmark.value) {
		// 벤치마킹 미션 조건 체크 후 openModal 호출
		forceShowCoachmark.value = false;
		if (
			selectedProfile.value?.firstMissionAchvYn === 'N' &&
			selectedProfile.value?.ctgStartYn === 'Y' &&
			!isModalVisible.value &&
			userInfo.value?.planStartYn === 'Y' &&
			!missionNoticePopup.value?.isOpen
		) {
			await nextTick(); // DOM 업데이트 기다림
			setTimeout(() => {
				plannerContainerRef.value?.openModal();
			}, 200);
		} else {
			forceShowCoachmark.value = false;
		}
	}

	// 일시적 모달 띄우기(공지)
	const now = new Date();
	const startDate = new Date('2025-08-11T00:00:00');
	const endDate = new Date('2025-08-12T23:59:59');

	if (now >= startDate && now <= endDate) {
		const missionNoticeCookie = useCookie('missionNoticeDoNotShowAgain');
		if (!missionNoticeCookie.value && userInfo.value?.planStartYn === 'Y') {
			missionNoticePopup.value.open();
		}
	}
	// 창 크기 변경 시 모달 위치 재계산
	window.addEventListener('resize', updateModalPosition);
});

onUnmounted(() => {
	searchDate.value = FormattedToday;
	// 이벤트 리스너 제거
	window.removeEventListener('resize', updateModalPosition);
	// 타이머 정리
	clearTimeout(resizeTimeout);

	// 컴포넌트 언마운트 시 스크롤 락 해제 보장
	document.body.style.position = '';
	document.body.style.top = '';
	document.body.style.left = '';
	document.body.style.right = '';
	document.body.style.width = '';
	document.body.style.overflow = '';
});
defineExpose({ openModal });
definePageMeta({
	middleware: 'auth',
});
</script>

<style lang="scss" scoped>
.sns-planner-page {
	width: 100%;
	.sns-wrapper {
		position: relative;
	}
	.sns-content-wrapper {
		position: relative;
	}
	.content-report-wrapper {
		@media (max-width: 1280px) {
			width: 100% !important; // calc 제거
			margin: 0 !important;
		}
		.img-card-wrapper {
			width: 100%;
			display: grid;
			grid-template-columns: repeat(4, 1fr);
			// grid-auto-rows: 1fr;
			gap: 16px;
			&::-webkit-scrollbar {
				display: none;
			}
			&.tiktok {
				grid-template-columns: repeat(5, 1fr);
			}
			@media (max-width: 1280px) {
				display: flex;
				box-sizing: border-box;
				overflow: auto hidden;
				padding: 0 var(--spacing-16);
				scroll-snap-type: x mandatory;
				scrollbar-width: none;
				padding: 0 16px;
				gap: 16px;

				// 스크롤바 숨기기
				&::-webkit-scrollbar {
					display: none;
				}
				-ms-overflow-style: none;
				scrollbar-width: none;
				.img-card {
					flex: 0 0 auto;
					width: 208px;
				}
			}
		}
	}
}
.mission-modal-dim {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background: var(--color-bk-opacity-52, rgba(0, 0, 0, 0.52)); // 어두운 투명 배경
	z-index: 98;
}
.mission-modal {
	display: flex;
	width: 360px;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	background: var(--color-layer-neutral-01, #fff);
	box-sizing: border-box;
	border-radius: var(--borderRadius-x-lg, 24px);
	@media (max-width: 1280px) {
		width: 304px;
		align-items: flex-start;
	}

	.title-wrapper {
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		box-sizing: border-box;
		padding: var(--spacing-32, 32px) var(--spacing-32, 32px) var(--spacing-8, 8px)
			var(--spacing-32, 32px);
		gap: var(--spacing-12, 12px);
		@media (max-width: 1280px) {
			max-width: 304px;
			display: flex;
			padding: var(--spacing-24, 24px) var(--spacing-32, 32px) var(--spacing-4, 4px)
				var(--spacing-32, 32px);
			flex-direction: column;
			justify-content: center;
			align-items: center;
			gap: var(--spacing-12, 12px);
			align-self: stretch;
		}

		.title {
			color: var(--color-text-default, #111);
			text-align: center;
			font: var(--typo-headline-sm);
			@media (max-width: 1280px) {
				color: var(--color-text-default, #111);
				text-align: center;
				font: var(--typo-title-lg-bold);
			}
			span {
				color: var(--color-text-accent, #4258ff);
				font: var(--typo-headline-sm);
				@media (max-width: 1280px) {
					color: var(--color-text-accent, #4258ff);
					font: var(--typo-title-lg-bold);
				}
			}
		}
		.sub-title {
			color: var(--color-text-default, #111);
			text-align: center;
			font: var(--typo-body-md);
			@media (max-width: 1280px) {
				font: var(--typo-caption-sm);
			}
		}
	}
	.button-wrapper {
		width: 100%;
		box-sizing: border-box;
		display: flex;
		padding: var(--spacing-16, 16px) var(--spacing-32, 32px) var(--spacing-24, 24px)
			var(--spacing-32, 32px);
		justify-content: center;
		align-items: center;
		gap: var(--spacing-12, 12px);
		align-self: stretch;
		@media (max-width: 1280px) {
			align-self: stretch;
		}
		.button {
			display: flex;
			height: 50px;
			min-width: 110px;
			padding: 0 var(--spacing-24, 24px);
			justify-content: center;
			align-items: center;
			flex: 1 0 0;
			cursor: pointer;
			width: 100%;
			border-radius: var(--borderRadius-lg, 16px);
			background: var(--color-btn-filled-bg-normal, #262626);
			color: var(--color-text-brand, #e6ff82);
			text-align: center;
			font: var(--typo-btn-lg);
			@media (max-width: 1280px) {
				min-width: 110px;
			}
		}
	}
}

.alert-content-slot {
	display: flex;
	padding-top: var(--spacing-32, 32px);
	flex-direction: column;
	align-items: center;
	gap: var(--spacing-12, 12px);
	align-self: stretch;
	@media (max-width: 1280px) {
		justify-content: center;
		align-items: center;
		gap: var(--spacing-12, 12px);
	}
	.title-wrapper {
		gap: var(--spacing-4, 4px);
		@media (max-width: 1280px) {
			gap: var(--spacing-2, 2px);
		}

		.title {
			color: var(--color-text-accent, #4258ff);
			text-align: center;
			font: var(--typo-headline-sm);
			@media (max-width: 1280px) {
				font: var(--typo-title-lg-bold);
			}
		}
		.content {
			color: var(--color-text-default, #111);
			text-align: center;
			font: var(--typo-title-lg-bold);
			@media (max-width: 1280px) {
				font: var(--typo-body-lg-bold);
			}
		}
	}
	.sub-content {
		color: var(--color-text-default, #111);
		text-align: center;
		font: var(--typo-body-md);
		@media (max-width: 1280px) {
			font: var(--typo-caption-sm);
		}
	}
}
</style>
