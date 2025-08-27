<template>
	<div class="sns-planner-detail-page">
		<div class="sns-detail-wrapper">
			<!-- s: 프로필 영역 -->
			<div class="report-profile-wrapper">
				<PageTitle
					title="내 SNS 리포트"
					sub-title="내 SNS의 현주소, 한 눈에 볼 수 있게 완벽 정리했어요"
				/>
			</div>
			<!-- e: 프로필 영역 -->
			<div class="report-content-wrapper">
				<!-- isMobile 변경 시점 이슈 때문에 ClientOnly 사용 -->
				<ClientOnly>
					<ProfileContainer v-if="!isMobile" :disabled-types="['NAVERBLOG']" />
					<MobileProfileContainer v-else @open-profile-popup="openProfilePopup" />
				</ClientOnly>

				<!-- s: 인스타그램 리포트 -->
				<ReportInstagram v-if="selectedProfile?.snsType === 'INSTG'" />
				<!-- e: 인스타그램 리포트 -->

				<!-- s: 유튜브 리포트 -->
				<ReportYoutube v-if="selectedProfile?.snsType === 'YTB'" />
				<!-- e: 유튜브 리포트 -->

				<!-- s: 틱톡 리포트 -->
				<ReportTiktok v-if="selectedProfile?.snsType === 'TIKTOK'" />
				<!-- e: 틱톡 리포트 -->

				<!-- s: 계정 연동X -->
				<BlurContent
					v-if="!checkAccount"
					title="'내 SNS 리포트'는<br/> 인스타그램, 틱톡, 유튜브를<br/> 연동하신 분께만<br class='br-mo'/> 제공되는 기능이에요!"
					font-size="lg"
					button-label="시작하기"
					:is-fixed="isMobile"
					:top-position="!isMobile ? '30%' : '20px'"
					@click-button="connectSns"
				/>
				<!-- e: 계정 연동X -->
			</div>
		</div>
		<!-- s: 모바일 프로필 변경 팝업 -->
		<Transition name="popup-from-bottom">
			<BaseBottomPopup v-if="isPopup" v-on-click-outside="closeProfilePopup">
				<template #content>
					<MobileProfileChangePopup
						:disabled-types="['NAVERBLOG']"
						@close-popup="closeProfilePopup"
					/>
				</template>
			</BaseBottomPopup>
		</Transition>
		<!-- e: 모바일 프로필 변경 팝업 -->

		<!-- 계정 재연동 모달 -->
		<AccountReconnect ref="accountReconnectModal" />
	</div>
</template>

<script setup lang="ts">
import ProfileContainer from './components/ProfileContainer.vue';
import MobileProfileContainer from './components/MobileProfileContainer.vue';
import MobileProfileChangePopup from '~/components/MobileProfileChangePopup.vue';
import BaseBottomPopup from '~/components/common/BaseBottomPopup.vue';
import BlurContent from '~/components/BlurContent.vue';
import AccountReconnect from '~/components/AccountReconnect.vue';
import ReportInstagram from './components/ReportInstagram.vue';
import ReportYoutube from './components/ReportYoutube.vue';
import ReportTiktok from './components/ReportTiktok.vue';

import { storeToRefs } from 'pinia';
import { vOnClickOutside } from '@vueuse/components';
import { useGlobalStore } from '~/stores/globalStore';
import { useMainStore } from '~/stores/mainStore';

const { isMobile, isDimmed, isMobileSub, isWebView } = storeToRefs(useGlobalStore());
const { selectedProfile, userAccountList } = storeToRefs(useMainStore());
const loginStore = useLoginStore();
const mainStore = useMainStore();

const isPopup: Ref<boolean> = ref(false); // 모바일 계정변경 팝업
const accountReconnectModal = ref(); // 계정 재연동 모달

useSeoMeta({
	title: '내 SNS 리포트 | 라운드클럽',
	description: '내 SNS의 현주소, 한 눈에 볼 수 있게 완벽 정리했어요',
	ogTitle: '내 SNS 리포트 | 라운드클럽',
	ogDescription: '내 SNS의 현주소, 한 눈에 볼 수 있게 완벽 정리했어요',
	ogImage: 'https://www.rroundclub.com/images/png/shared-img.png',
});

// 인스타,틱톡,유튜브 계정이 있는지 확인하는 computed 속성
const checkAccount = computed(() => {
	if (!loginStore.userInfo?.snsAcntList || loginStore.userInfo.snsAcntList.length === 0) {
		return false; // 계정이 아예 없는 경우
	}

	// 인스타,틱톡,유튜브 계정이 하나라도 있는지 확인
	return loginStore.userInfo.snsAcntList.some(account => account.snsType !== 'NAVERBLOG');
});

/** 계정 변경 감지  */
watch(
	() => selectedProfile.value,
	async newProfile => {
		if (newProfile) {
			if (newProfile.validYn === 'N') {
				accountReconnectModal.value?.open();
			}
		}
	},
	{ deep: true },
);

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

onMounted(async () => {
	// 네이버블로그인 경우 다른 계정으로 전환
	await mainStore.getSnsAccountList(true);
	if (selectedProfile.value?.snsType === 'NAVERBLOG') {
		const firstValidAccount = userAccountList.value.find(item => item.snsType !== 'NAVERBLOG');
		if (firstValidAccount) {
			const mainStore = useMainStore();
			await mainStore.getSnsAccountInfo(firstValidAccount);
		}
	}

	if (isMobileSub.value) {
		isMobileSub.value = false;
	}
	if (selectedProfile.value?.validYn === 'N') {
		accountReconnectModal.value?.open();
	}
});

definePageMeta({
	middleware: 'auth',
});
</script>

<style lang="scss">
.sns-planner-detail-page {
	width: 100%;
	display: flex;
	flex-direction: column;
	.sns-detail-wrapper {
		position: relative;
		flex: 1; // 남은 공간을 모두 차지
		display: flex;
		flex-direction: column;
		.report-content-wrapper {
			position: relative;
			flex: 1; // 남은 공간을 모두 차지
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
		@media (max-width: 768px) {
			.base-selectbox-comp {
				.select-box {
					.select-option {
						left: -15px !important;
					}
				}
			}
		}
		.img-card-wrapper {
			position: relative;
			width: 100%;
			display: grid;
			grid-template-columns: repeat(5, 1fr);
			&::-webkit-scrollbar {
				display: none;
			}
			@media (max-width: 1280px) {
				width: unset;
				overflow-x: auto;
				align-items: center;
				align-self: stretch;
				padding: 0 0 0 16px;
				box-sizing: border-box;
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
