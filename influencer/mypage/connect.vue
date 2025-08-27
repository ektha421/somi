<template>
	<div class="sns-connect-page" :class="{ mobile: isMobile }">
		<PageTitle title="SNS 연결관리" />

		<div class="content-wrapper">
			<!-- s: 인스타그램 연결 -->
			<div class="sns-connect-box">
				<div class="top-area">
					<div class="title-box">
						<span class="title">
							<img src="/images/svg/insta-logo.svg" class="icon-link" />
							인스타그램 연결</span
						>
						<BaseButton
							size="xs"
							type="action"
							label="연결하기"
							style="background-color: #fff"
							@click="connectSns"
						>
							<template #left-icon>
								<svgo-link-outlined filled class="icon" />
							</template>
						</BaseButton>
					</div>
				</div>
				<div v-if="instaList.length > 0" class="bottom-area">
					<SnsListItem
						:sns-data="instaList"
						@disconnect="openDisconnectModal"
						@reconnect="reconnectSns"
					/>
				</div>
			</div>
			<!-- e: 인스타그램 SNS 연결 -->

			<!-- s: 네이버 블로그 연결 -->
			<div class="sns-connect-box">
				<div class="top-area">
					<div class="title-box">
						<span class="title"
							><img src="/images/svg/blog-logo.svg" class="icon-link" />블로그 연결</span
						>
						<BaseButton
							size="xs"
							type="action"
							label="연결하기"
							style="background-color: #fff"
							@click="connectSns"
						>
							<template #left-icon>
								<svgo-link-outlined filled class="icon" />
							</template>
						</BaseButton>
					</div>
				</div>
				<div v-if="blogList.length > 0" class="bottom-area">
					<SnsListItem :sns-data="blogList" @disconnect="openDisconnectModal" />
				</div>
			</div>
			<!-- e: 네이버 블로그 연결 -->
			<!-- s: 유튜브 연결 -->
			<div class="sns-connect-box">
				<!-- <div class="sns-connect-box"> -->
				<div class="top-area">
					<div class="title-box">
						<span class="title"
							><img src="/images/svg/ytb-logo.svg" class="icon-link" />유튜브 연결</span
						>
						<BaseButton
							size="xs"
							type="action"
							label="연결하기"
							style="background-color: #fff"
							@click="connectSns"
						>
							<template #left-icon>
								<svgo-link-outlined filled class="icon" />
							</template>
						</BaseButton>
					</div>
				</div>
				<div v-if="ytbList.length > 0" class="bottom-area">
					<SnsListItem
						:sns-data="ytbList"
						@disconnect="openDisconnectModal"
						@reconnect="reconnectSns"
					/>
				</div>
			</div>
			<!-- e: 유튜브 연결 -->
			<!-- s: 틱톡 연결 -->
			<div class="sns-connect-box">
				<!-- <div class="sns-connect-box"> -->
				<div class="top-area">
					<div class="title-box">
						<span class="title"
							><img src="/images/svg/tiktok-logo.svg" class="icon-link" />틱톡 연결</span
						>
						<BaseButton
							size="xs"
							type="action"
							label="연결하기"
							style="background-color: #fff"
							@click="connectSns"
						>
							<template #left-icon>
								<svgo-link-outlined filled class="icon" />
							</template>
						</BaseButton>
					</div>
				</div>
				<div v-if="tiktokList.length > 0" class="bottom-area">
					<SnsListItem
						:sns-data="tiktokList"
						@disconnect="openDisconnectModal"
						@reconnect="reconnectSns"
					/>
				</div>
			</div>
			<!-- e: 틱톡 연결 -->

			<!-- s: 가이드 -->
			<div class="guide-wrapper">
				<div class="guide-title">
					연결이 어려우신가요?<br class="br-mo" />
					아래 가이드를 확인해주세요
				</div>
				<AccordionComponent :faq-data="faqData" :has-ctg="false" />
			</div>
			<!-- e: 가이드 -->
		</div>

		<!-- s: 연결 해제 얼럿 -->
		<BaseAlertDialog
			ref="disconnectAlert"
			message="계정 연결을 해제 하면<br/> 지금까지 달성한 모든 미션이 사라지고,<br/> 맞춤형 플랜과 혜택도 중단돼요.<br/> 성장과 수익의 기회를 놓치지 마세요!"
			:buttons="[
				{
					label: '해제할게요',
					type: 'outlined',
					onClick: handleDisconnect,
				},
				{
					label: '유지할게요',
					type: 'cta',
					onClick: handleCancel,
				},
			]"
		/>
		<!-- e: 연결 해제 얼럿 -->

		<!-- s: 재연결 완료 얼럿 -->
		<BaseAlertDialog
			ref="reconnectAlert"
			message="계정 연결이 완료 되었어요.<br/> 지금부터 다시 성공 플랜을 시작해보세요!"
			:buttons="[
				{
					label: '확인',
					type: 'cta',
					onClick: reconnectComplete,
				},
			]"
		/>
		<!-- e: 재연결 완료 얼럿 -->

		<!-- s: 재연결 오류 얼럿 -->
		<BaseAlertDialog
			ref="alertErrorDialog"
			message="계정 연결 중 오류가 발생했습니다.<br>다시 시도해 주세요."
			:buttons="[
				{
					label: '확인',
					type: 'cta',
					onClick: () => alertErrorDialog?.close(),
				},
			]"
		/>
		<!-- e: 재연결 오류 얼럿 -->
		<!-- s: 상태코드 409 얼럿 -->
		<BaseAlertDialog
			ref="alertDialog"
			message="이미 연결된 계정이에요.<br>다른 계정으로 다시 시도해주세요."
			:buttons="[
				{
					label: '확인',
					type: 'cta',
					onClick: () => alertDialog?.close(),
				},
			]"
		/>
		<!-- e: 상태코드 409 얼럿 -->
		<!-- s: 상태코드 452 얼럿 -->
		<BaseAlertDialog
			ref="alert452ErrorDialog"
			message="해당 계정은 아직 유튜브 채널이<br>만들어지지 않았습니다<br>채널을 먼저 생성한 후 다시 시도해 주세요."
			position="center"
			button-direction="column"
			:buttons="[
				{
					label: '유튜브 채널 생성하기',
					type: 'link',
					onClick: goToYoutubeHelp,
				},
				{
					label: '확인',
					type: 'cta',
					onClick: () => alert452ErrorDialog?.close(),
				},
			]"
		/>
		<!-- e: 상태코드 452 얼럿 -->
		<!-- s: 상태코드 453 얼럿 -->
		<BaseAlertDialog
			ref="alert453ErrorDialog"
			message="모든 필수 권한을 허용하지 않으면<br>계정 연결이 완료되지 않습니다.<br>정상적인 이용을 위해<br>모든 권한을 허용해 주세요."
			:buttons="[
				{
					label: '확인',
					type: 'cta',
					onClick: () => alert453ErrorDialog?.close(),
				},
			]"
		/>
		<!-- e: 상태코드 453 얼럿 -->
	</div>
</template>

<script setup lang="ts">
import BaseButton from '~/components/common/BaseButton.vue';
import BaseAlertDialog from '~/components/common/BaseAlertDialog.vue';
import SnsListItem from './components/SnsListItem.vue';
import AccordionComponent from '~/components/AccordionComponent.vue';

import { useGlobalStore } from '~/stores/globalStore';
import { useMypageStore } from '~/stores/mypageStore';

useSeoMeta({
	title: 'SNS 연결관리 | 라운드클럽',
	description: '내 SNS 계정을 연결하고 맞춤 플랜을 받아보세요',
	ogTitle: 'SNS 연결관리 | 라운드클럽',
	ogDescription: '내 SNS 계정을 연결하고 맞춤 플랜을 받아보세요',
	ogImage: 'https://www.rroundclub.com/images/png/shared-img.png',
});

// const isDev = import.meta.env.VITE_MODE === 'development';

const loginStore = useLoginStore();
const toastStore = useToastStore();
const mypageStore = useMypageStore();
const { isMobile, isWebView } = storeToRefs(useGlobalStore());
const { mySnsList } = storeToRefs(useMypageStore());

const disconnectAlert = ref<InstanceType<typeof BaseAlertDialog> | null>(null); // 연결 해제 얼럿
const reconnectAlert = ref<InstanceType<typeof BaseAlertDialog> | null>(null); // 재연결 성공 얼럿
const alertErrorDialog = ref<InstanceType<typeof BaseAlertDialog> | null>(null); // 재연결 실패 얼럿
const alert452ErrorDialog = ref<InstanceType<typeof BaseAlertDialog> | null>(null); // 452 재연결 실패 얼럿
const alert453ErrorDialog = ref<InstanceType<typeof BaseAlertDialog> | null>(null); // 453 재연결 실패 얼럿
const alertDialog = ref<InstanceType<typeof BaseAlertDialog> | null>(null); // 실패 예외 처리: 재연결 실패 얼럿(동일 계정)
const disconnectItem = ref<MySnsListData | null>(null); // 연결 해제 항목
const instaList = computed<MySnsListData[]>(() =>
	mySnsList.value.filter((item: MySnsListData) => item.snsType === 'INSTG'),
); // 인스타그램 계정
const blogList = computed<MySnsListData[]>(() =>
	mySnsList.value.filter((item: MySnsListData) => item.snsType === 'NAVERBLOG'),
); // 블로그 계정
const ytbList = computed<MySnsListData[]>(() =>
	mySnsList.value.filter((item: MySnsListData) => item.snsType === 'YTB'),
); // 틱톡 계정
const tiktokList = computed<MySnsListData[]>(() =>
	mySnsList.value.filter((item: MySnsListData) => item.snsType === 'TIKTOK'),
); // 틱톡 계정
const { $api } = useNuxtApp();
const faqData: Ref<Array<FaqType>> = ref([]);

/** 연결 해제 팝업 오픈*/
const openDisconnectModal = (item: MySnsListData) => {
	disconnectItem.value = item;
	disconnectAlert.value?.open();
};

/** 연결 해제 */
const handleDisconnect = async () => {
	if (!disconnectItem.value) return;
	disconnectAlert.value?.close();
	const success = await mypageStore.postDisconnectSns(disconnectItem.value);
	if (success) {
		loginStore.getUserInfo(); // 로그인 정보 가져오기
		toastStore.addToast('연결이 해제되었습니다', 'success');
	} else {
		toastStore.addToast('연결 해제에 실패했어요', 'error');
	}
};

/** 연결 해제 취소 */
const handleCancel = () => {
	disconnectItem.value = null;
	disconnectAlert.value?.close();
};

const connectSns = () => {
	sessionStorage.setItem('preConnectPage', window.location.pathname);
	navigateTo('/sns/connect-sns');
};

/** SNS 재연결 */
// const reconnectSns = async () => {
// 	const instgUrl = await mypageStore.reConnectSns();
// 	try {
// 		// 현재 창 리다이렉트 (기본 동작)
// 		window.location.href = instgUrl;
// 	} catch (error) {
// 		const popup = window.open('', '_blank');
// 		if (popup) {
// 			popup.location.href = instgUrl;
// 		} else {
// 			alert('팝업이 차단되어 Instagram 연결에 실패했습니다.');
// 		}
// 	}
// };
/** SNS 재연결 */
const reconnectSns = async (snsType: 'INSTG' | 'TIKTOK' | 'YTB') => {
	if (snsType === 'INSTG') {
		const instgUrl = await mypageStore.reConnectInstg();
		if (instgUrl) {
			// if (isWebView.value && import.meta.env.VITE_MODE === 'development') {
			// 	const message = {
			// 		ActionCode: 'RRC010',
			// 		url: instgUrl,
			// 	};
			// 	sendMessage(message);
			// } else {
			window.location.replace(instgUrl);
			// }
		} else {
			alert('Instagram 재연동에 실패했습니다.');
		}
	} else if (snsType === 'TIKTOK') {
		const tiktokUrl = await mypageStore.reConnectTiktok();
		if (tiktokUrl) {
			if (isWebView.value) {
				const message = {
					ActionCode: 'RRC010',
					url: tiktokUrl,
				};
				sendMessage(message);
			} else {
				window.location.href = tiktokUrl;
			}
		} else {
			alert('titkok 재연동에 실패했습니다.');
		}
	} else if (snsType === 'YTB') {
		const ytbUrl = await mypageStore.reConnectYtb();
		if (ytbUrl) {
			if (isWebView.value) {
				const message = {
					ActionCode: 'RRC010',
					url: ytbUrl,
				};
				sendMessage(message);
			} else {
				window.location.href = ytbUrl;
			}
		} else {
			alert('youtube 재연동에 실패했습니다.');
		}
	} else {
		alert('재연동에 실패했습니다.');
	}
};

const reconnectComplete = async () => {
	await mypageStore.getSnsConnectList();
	reconnectAlert.value?.close();
};

/**
 * FAQ 리스트 조회
 * @param pageNum
 * @param searchStr
 * @param faqCtgSeq
 */
const getFaqList = async () => {
	const res = await $api<ApiResponse<FaqListData>>(setUrl.GET_FAQ_LIST, {
		params: {
			faqCtgSeq: 1,
			pageNum: 1,
			pageSize: 10,
		},
	});

	if (res.result.code === '200') {
		// 데이터 세팅
		faqData.value = res.data?.content;
	} else {
		faqData.value = [];
	}
};

const goToYoutubeHelp = () => {
	alert452ErrorDialog.value?.close();

	const url = 'https://support.google.com/youtube/answer/1646861?hl=ko';

	if (isWebView.value) {
		const message = {
			ActionCode: 'RRC003',
			url: url,
		};
		sendMessage(message);
	} else {
		window.open(url, '_blank');
	}
};

onMounted(() => {
	mypageStore.getSnsConnectList();
	getFaqList();

	// 현재 URL을 가져오기
	const currentUrl = window.location.href;
	// URL 객체 생성
	const url = new URL(currentUrl);
	// 파라미터 추출
	const status = url.searchParams.get('status') || '';

	// 에러 처리
	if (status) {
		if (status === '200') {
			reconnectAlert.value?.open(); // 연결 성공
		} else if (status === '409') {
			alertDialog.value?.open();
			console.log('상태 코드 409 감지');
		} else if (status === '452') {
			alert452ErrorDialog.value?.open();
			console.log('상태 코드 452 감지, 유튜브 채널 개설 안 한 경우');
		} else if (status === '453') {
			alert453ErrorDialog.value?.open();
			console.log('상태 코드 453 감지, 유튜브, 틱톡 권한 부족한 경우');
		} else {
			alertErrorDialog.value?.open();
			console.log('상태 코드 에러 감지');
		}
	}
});

definePageMeta({
	middleware: 'auth',
});
</script>

<style scoped lang="scss">
.sns-connect-page {
	.content-wrapper {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--spacing-8, 8px);
		align-self: stretch;
		.sns-connect-box {
			display: flex;
			padding: var(--spacing-24, 24px);
			flex-direction: column;
			align-items: flex-start;
			gap: var(--spacing-16, 16px);
			align-self: stretch;
			border-radius: var(--borderRadius-lg, 16px);
			background: var(--color-layer-neutral-03, #f2f2f2);

			.top-area {
				width: 100%;
				.title-box {
					display: flex;
					align-items: center;
					justify-content: space-between;
					gap: var(--spacing-8, 8px);
					flex: 1 0 0;
					width: 100%;
					.title {
						font: var(--typo-title-lg-bold);
						display: flex;
						align-items: center;
						.icon-link {
							margin-right: 8px;
							width: 24px;
							height: 24px;
						}
					}
					.icon {
						width: 16px;
						height: 16px;
					}
				}
			}
			.bottom-area {
				display: flex;
				width: 100%;
			}
		}
		.guide-wrapper {
			margin-top: 40px;
			padding-top: 64px;
			.guide-title {
				font: var(--typo-title-lg-bold);
				margin-bottom: 12px;
			}
		}
	}
	// 모바일 화면
	&.mobile {
		padding: 0 16px 24px 16px;
		gap: var(--spacing-32, 32px);
		align-self: stretch;

		.content-wrapper {
			margin-top: 0 !important;
			.sns-connect-box {
				.bottom-area {
					flex-direction: column;
				}
				.guide-wrapper {
					padding-top: 40px;
				}
				.top-area {
					.title-box {
						.title {
							font: var(--typo-body-lg-bold) !important;
						}
					}
				}
			}
		}
	}
}
</style>
