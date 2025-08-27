<template>
	<div class="secret-guide-modal">
		<BaseModal ref="modal">
			<template #body>
				<div
					class="secret-guide-wrapper"
					style="user-select: none"
					@contextmenu.prevent
					@selectstart.prevent
					@dragstart.prevent
				>
					<div v-if="tabData.length > 1" class="tabs-wrapper">
						<BaseTabs v-model:active-tab="activeTab" :tab-data="tabData" flat />
					</div>
					<div class="content-wrapper">
						<div class="guide-content">
							<div v-for="(guide, index) in guideData" :key="index" class="guide-item">
								<div class="badge-box">
									<BaseBadge :label="guide.no" type="filled" />
								</div>
								<div v-dompurify-html="guide.title" class="title"></div>
								<div v-dompurify-html="guide.desc" class="desc"></div>
								<div v-if="'isExample' in guide" class="guide-example">
									<div class="title-box">
										<span class="title">서이추 신청 문구 예시</span>
										<BaseButton
											type="action"
											size="xxs"
											label="복사"
											class="copy"
											@click="copyExampleText(exampleText)"
										>
											<template #icon>
												<svgo-icon-copy filled />
											</template>
										</BaseButton>
									</div>
									<div v-dompurify-html="exampleText" class="example"></div>
								</div>
							</div>
						</div>
						<div class="secret-guide-notice">
							<b
								>이 시크릿 비법서는 많은 고민과 정성을 담아<br class="br-mo" />
								준비한 소중한 자료예요.</b
							><br class="br-tb" /><br class="br-pc" />
							무단으로 복사하거나 배포하실 경우<br class="br-mo" />
							예기치 않은 법적 문제가 발생할 수 있어요.
						</div>
					</div>
				</div>
			</template>
			<template #footer>
				<div class="secret-btn-wrapper">
					<BaseButton size="md" type="cta" class="btn-mission" label="확인" @click="closeModal" />
				</div>
			</template>
		</BaseModal>
	</div>
</template>

<script setup lang="ts">
import BaseModal from '~/components/common/BaseModal.vue';
import BaseButton from '~/components/common/BaseButton.vue';
import BaseBadge from '~/components/common/BaseBadge.vue';
import BaseTabs from '~/components/common/BaseTabs.vue';

import {
	SECRET_INSTG_GUIDES,
	SECRET_BLOG_GUIDES,
	SECRET_TIKTOK_GUIDES,
	SECRET_YTB_GUIDES,
} from '~/constants/planner';
import { useMainStore } from '~/stores/mainStore';
const { selectedProfile } = storeToRefs(useMainStore());
const toastStore = useToastStore();

/** 비법서 데이터 타입 */
interface GuideItem {
	no: string;
	title: string;
	desc: string;
}

/** SNS 타입별 가이드 데이터 매핑 */
const SECRET_GUIDES_MAP = {
	INSTG: SECRET_INSTG_GUIDES,
	NAVERBLOG: SECRET_BLOG_GUIDES,
	TIKTOK: SECRET_TIKTOK_GUIDES,
	YTB: SECRET_YTB_GUIDES,
};

const exampleText = computed(() => {
	return `안녕하세요.<br /> 저는 '${selectedProfile.value?.snsNm}' 블로그를 운영하는 ${selectedProfile.value?.blogUserNm}입니다! <br/> 꾸준히 소통하고 지내고 싶어요 :)`;
});
const modal = ref<InstanceType<typeof BaseModal> | null>(null); // 모달
const missionType = ref<string>('');
const activeTab = ref<string>('upload'); // 현재 선택된 탭
const modalTitle = ref<string>('콘텐츠 시크릿 비법서');
const copySuccess = ref(false); // 복사 성공 여부

/** 탭 메뉴 */
const tabData = computed(() => {
	if (!selectedProfile.value?.snsType) return [];
	const snsType = selectedProfile.value.snsType;
	const guideData = SECRET_GUIDES_MAP[snsType];

	if (!guideData) return [];

	return guideData[missionType.value]?.tabs || [];
});

/** 비법서 데이터 */
const guideData = computed<GuideItem[]>(() => {
	if (!selectedProfile.value?.snsType || !activeTab.value) {
		return [] as GuideItem[];
	}

	const snsType = selectedProfile.value.snsType;
	const guideData = SECRET_GUIDES_MAP[snsType];

	if (!guideData) return [] as GuideItem[];

	try {
		const guides = guideData[missionType.value]?.guides as Record<string, GuideItem[]>;
		return guides[activeTab.value] || ([] as GuideItem[]);
	} catch (error) {
		console.error('가이드 데이터를 찾을 수 없습니다:', error);
		return [] as GuideItem[];
	}
});

/** HTML 태그 제거 함수 - <br> 태그는 줄바꿈으로 변환 */
const stripHtml = (html: string): string => {
	// <br> 태그를 줄바꿈 문자로 변환
	const textWithLineBreaks = html.replace(/<br\s*\/?>/gi, '\n');

	// 나머지 HTML 태그 제거
	const tmp = document.createElement('DIV');
	tmp.innerHTML = textWithLineBreaks;
	return tmp.textContent || tmp.innerText || '';
};

/** 예시 문구 복사 함수 개선 */
const copyExampleText = async (htmlText: string) => {
	try {
		// HTML 태그 제거하고 순수 텍스트만 추출
		const plainText = stripHtml(htmlText);

		// 클립보드 API 사용 시도
		if (navigator.clipboard) {
			await navigator.clipboard.writeText(plainText);
			copySuccess.value = true;
			toastStore.addToast(`서이추 신청 문구가 복사되었습니다.`, 'success');

			setTimeout(() => {
				copySuccess.value = false;
			}, 3000);
		} else {
			// 대체 방법: 텍스트 영역 생성 및 복사
			const textarea = document.createElement('textarea');
			textarea.value = plainText;
			textarea.style.position = 'fixed';
			textarea.style.opacity = '0';
			document.body.appendChild(textarea);
			textarea.select();

			const successful = document.execCommand('copy');
			document.body.removeChild(textarea);

			if (successful) {
				copySuccess.value = true;
				toastStore.addToast(`서이추 신청 문구가 복사되었습니다.`, 'success');

				setTimeout(() => {
					copySuccess.value = false;
				}, 3000);
			} else {
				throw new Error('execCommand 복사 실패');
			}
		}
	} catch (error) {
		console.error('복사 중 오류 발생:', error);
		toastStore.addToast(`복사에 실패했습니다. 다시 시도해주세요.`, 'error');
	}
};

/** === 모달 === */
/** 초기 탭 설정 */
const setInitialTab = (snsType: string, mission: string) => {
	const tabMap = {
		INSTG: {
			upload: 'upload',
			networking: 'following',
		},
		NAVERBLOG: {
			upload: 'posting',
			networking: 'following',
		},
		TIKTOK: {
			upload: 'upload',
			networking: 'precomment',
		},
		YTB: {
			upload: 'upload',
			networking: 'precomment',
		},
	};

	return tabMap[snsType]?.[mission] || '';
};

/** 모달 타이틀 설정 */
const setModalTitle = (snsType: string, mission: string) => {
	const titleMap = {
		INSTG: {
			upload: '업로드 시크릿 비법서',
			networking: '소통 시크릿 비법서',
		},
		NAVERBLOG: {
			upload: '업로드 시크릿 비법서',
			networking: '소통 시크릿 비법서',
		},
		TIKTOK: {
			upload: '업로드 시크릿 비법서',
			networking: '소통 시크릿 비법서',
		},
		YTB: {
			upload: '업로드 시크릿 비법서',
			networking: '소통 시크릿 비법서',
		},
	};

	return titleMap[snsType]?.[mission] || '시크릿 비법서';
};

// 모달열기
const openModal = async (mission?: string) => {
	if (mission) {
		missionType.value = mission;

		// SNS 타입에 따라 적절한 탭 값과 모달 제목 설정
		const snsType = selectedProfile.value?.snsType;
		if (snsType) {
			activeTab.value = setInitialTab(snsType, mission);
			modalTitle.value = setModalTitle(snsType, mission);
		}
	}

	await modal.value?.openModal({
		title: modalTitle.value,
		hasIcon: true,
	});
};

await modal.value?.openModal({
	title: modalTitle.value,
	hasIcon: true,
});

const closeModal = () => {
	modal.value?.closeModal(true);
};

defineExpose({ openModal });
</script>

<style lang="scss">
.secret-guide-wrapper {
	.tabs-wrapper {
		padding-bottom: 32px;
	}
	.content-wrapper {
		width: 100%;
		height: 742px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		@media (max-width: 1280px) {
			height: unset;
			display: block;
		}
		.guide-content {
			.guide-item {
				gap: 12px;
				padding: 32px 0;
				background: url('/images/png/bg-rrc-logo.png') no-repeat center center;
				background-size: 200px;
				.guide-example {
					display: flex;
					padding: var(--spacing-20, 20px) var(--spacing-24, 24px);
					margin-top: 16px;
					margin-bottom: 32px;
					flex-direction: column;
					justify-content: center;
					align-items: flex-start;
					gap: var(--spacing-8, 8px);
					align-self: stretch;
					border-radius: var(--borderRadius-md, 12px);
					border: 1px solid var(--color-border-default, #d6d6d6);
					background: var(--color-layer-neutral-02, #fafafa);
					.title-box {
						display: flex;
						justify-content: space-between;
						align-items: center;
						align-self: stretch;
						.title {
							margin: 0;
							font: var(--typo-body-lg-bold);
						}
					}
					.example {
						font: var(--typo-body-md);
						color: var(--color-text-default, #111);
						word-break: keep-all;
					}
				}
				&:first-of-type {
					padding-top: 0;
				}

				&:not(:last-child) {
					border-bottom: 1px solid var(--color-border-default, #d6d6d6);
				}
				.badge-box {
					width: 30px;
				}
				.title {
					font: var(--typo-headline-sm);
					margin-top: 8px;
					margin-bottom: 16px;
					@media (max-width: 768px) {
						font: var(--typo-title-md-bold);
					}
					span {
						color: var(--color-text-accent, #4258ff);
					}
				}
				.desc {
					font: var(--typo-body-lg);
					@media (max-width: 768px) {
						font: var(--typo-body-md);
					}
				}
			}
		}
	}
	.secret-guide-notice {
		padding: var(--spacing-20, 20px) 0px;
		border-radius: var(--borderRadius-md, 12px);
		background: var(--color-layer-neutral-03, #f2f2f2);
		text-align: center;
		font: var(--typo-body-md);
		@media (max-width: 768px) {
			margin-bottom: 24px;
			font: var(--typo-caption-md-default);
		}
	}
}
.secret-btn-wrapper {
	width: 100%;
	padding: 16px 24px 40px;
	box-sizing: border-box;
	.btn-mission {
		width: 100%;
	}
}
</style>
