<template>
	<div ref="root" class="preview-contents-comp">
		<!-- s: 고정 톱바 -->
		<div class="preview-topbar" :class="{ visible: showBar }">
			<div class="bar">
				<div class="title">{{ profileData.name }}</div>
				<div class="btn-box">
					<BaseButton v-if="isMobile" type="icon" size="sm">
						<template #icon><img src="/images/svg/link/icon-share.svg" alt="공유하기" /></template>
					</BaseButton>
					<BaseButton v-if="inquiryBlock?.inquiryBtnPstn.includes('03')" type="icon" size="sm">
						<template #icon
							><img src="/images/svg/link/icon-inquiry.svg" alt="문의하기"
						/></template>
					</BaseButton>
					<BaseButton v-if="!isMobile" type="icon" size="sm">
						<template #icon><img src="/images/svg/link/icon-copy.svg" alt="복사하기" /></template>
					</BaseButton>
				</div>
			</div>
		</div>
		<!-- e: 고정 톱바 -->

		<!-- s: 프로필 영역 -->
		<div
			v-if="profileData?.profileStyle !== '04'"
			class="profile-wrapper"
			:class="{
				profile1: profileData?.profileStyle === '01',
				profile2: profileData?.profileStyle === '02',
				profile3: profileData?.profileStyle === '03',
			}"
		>
			<div
				v-if="profileData?.profileStyle === '01' || profileData?.profileStyle === '03'"
				class="profile-img"
			>
				<!-- 이모지 -->
				<span v-if="profileData?.profileImgType === 'EMTC'" class="emoji">{{
					profileData?.profileEmtc
				}}</span>
				<!-- 이미지 -->
				<img
					v-else-if="profileData?.profileImgType === 'IMG'"
					:src="profileData?.profileImgUrl || '/images/svg/profile-image.svg'"
					alt="프로필 이미지"
					class="image"
					@error="e => (e.target.src = '/images/svg/profile-image.svg')"
				/>
				<!-- 기본 이미지 -->
				<svgo-profile-image v-else filled class="image" />
			</div>
			<div
				v-if="profileData?.profileStyle === '01' || profileData?.profileStyle === '02'"
				:style="customBgTop"
				class="top-area"
			></div>
			<div class="bottom-area" :style="customBgBottom">
				<div class="info-wrapper">
					<div v-if="profileData?.name" class="name" :style="{ color: designData?.wordColor }">
						{{ profileData?.name }}
					</div>
					<div v-if="profileData?.dscr" class="desc" :style="{ color: designData?.wordColor }">
						{{ profileData?.dscr }}
					</div>
					<div class="sns-wrapper">
						<BaseButton v-if="profileData?.instgUrl" type="icon" size="md">
							<template #icon>
								<img src="/images/svg/link/logo-profile-insta.svg" alt="인스타그램 아이콘" />
							</template>
						</BaseButton>
						<BaseButton v-if="profileData?.naverBlogUrl" type="icon" size="md">
							<template #icon>
								<img src="/images/svg/link/logo-profile-blog.svg" alt="네이버 블로그 아이콘" />
							</template>
						</BaseButton>
						<BaseButton v-if="profileData?.ytbUrl" type="icon" size="md">
							<template #icon>
								<img src="/images/svg/link/logo-profile-ytb.svg" alt="유튜브 아이콘" />
							</template>
						</BaseButton>
						<BaseButton v-if="profileData?.tiktokUrl" type="icon" size="md">
							<template #icon>
								<img src="/images/svg/link/logo-profile-tiktok.svg" alt="틱톡 아이콘" />
							</template>
						</BaseButton>
						<BaseButton v-if="profileData?.xurl" type="icon" size="md">
							<template #icon>
								<img src="/images/svg/link/logo-profile-x.svg" alt="x 아이콘" />
							</template>
						</BaseButton>
					</div>
				</div>
			</div>
		</div>
		<!-- e: 프로필 영역 -->

		<!-- s: 링크 블럭이 없을 때 -->
		<div v-if="blockList?.length === 0 && activeTab === 'block'" class="no-data-wrapper">
			<p class="text">
				여기에 사람들에게 보여줄<br />링크와 영상, 이미지들을<br />
				자유롭게 넣을 수 있어요
			</p>
		</div>
		<!-- e: 링크 블럭이 없을 때 -->

		<!-- s: 링크 블럭이 있을 때 -->
		<div v-if="blockList?.length > 0">
			<div
				v-for="block in blockList"
				:key="block.sortOrd"
				ref="previewRowRefs"
				class="data-wrapper"
				:data-sord="block.sortOrd"
				@click="onPreviewBlockClick(block)"
			>
				<LinkPreview v-if="block.blockType === 'LINK'" :block="block" />
				<ImagePreview v-if="block.blockType === 'IMAGE'" :block="block" />
				<VideoPreview v-if="block.blockType === 'VIDEO'" :block="block" />
				<TextPreview v-if="block.blockType === 'TEXT'" :block="block" />
				<MapPreview v-if="block.blockType === 'MAP'" :block="block" />
				<LinePreview v-if="block.blockType === 'LINE'" :block="block" />
				<SearchPreview v-if="block.blockType === 'SEARCH'" :block="block" />
				<InquiryPreview v-if="block.blockType === 'INQUIRY'" :block="block" />
				<FaqPreview v-if="block.blockType === 'FAQ'" :block="block" />
			</div>
		</div>
		<!-- e: 링크 블럭이 있을 때 -->
	</div>
</template>

<script setup lang="ts">
import BaseButton from '~/components/common/BaseButton.vue';
import LinkPreview from './preview/LinkPreview.vue';
import ImagePreview from './preview/ImagePreview.vue';
import VideoPreview from './preview/VideoPreview.vue';
import TextPreview from './preview/TextPreview.vue';
import MapPreview from './preview/MapPreview.vue';
import LinePreview from './preview/LinePreview.vue';
import SearchPreview from './preview/SearchPreview.vue';
import InquiryPreview from './preview/InquiryPreview.vue';
import FaqPreview from './preview/FaqPreview.vue';

import { storeToRefs } from 'pinia';
const linkStore = useLinkStore();
const { profileData, designData, blockList, activeTab, profileRcmBckgImgUrl } =
	storeToRefs(useLinkStore());
const { isMobile } = storeToRefs(useGlobalStore());

const props = defineProps<{
	scrollTarget?: HTMLElement | null;
}>();

// INQUIRY 타입 블록 객체 가져오기
const inquiryBlock = computed(() => blockList.value.find(block => block.blockType === 'INQUIRY'));

// 상단 배경
const customBgTop = computed(() => {
	if (profileData.value.profileBckgType === 'DRCT') {
		if (profileData.value.profileBckgImgUrl) {
			// 지정 배경 이미지
			return {
				background: `url(${profileData.value.profileBckgImgUrl})`,
				backgroundSize: 'cover',
				backgroundPosition: 'center',
			};
		} else {
			return {
				background: '#D6D6D6',
			};
		}
	} else if (profileData.value.profileBckgType === 'RCM') {
		if (profileRcmBckgImgUrl.value) {
			// 추천 배경 이미지
			return {
				background: `url(${profileRcmBckgImgUrl.value})`,
				backgroundSize: 'cover',
				backgroundPosition: 'center',
			};
		} else {
			return {
				background: '#D6D6D6',
			};
		}
	} else {
		// 배경색
		return {
			background: profileData.value.profileBckgColor ?? '#ffffff',
		};
	}
});

// 하단 배경
const customBgBottom = computed(() => {
	const style = profileData.value.profileStyle;
	if (style === '01' || style === '02') {
		// 지정 배경색은 부모 요소에 적용
		return { background: 'transparent' };
	} else if (style === '03') {
		if (
			profileData.value.profileBckgType === 'DRCT' ||
			profileData.value.profileBckgType === 'RCM'
		) {
			if (profileData.value.profileBckgImgUrl) {
				// 지정 배경 등록 이미지 or 추천 배경 이미지
				return {
					background: `url(${profileData.value.profileBckgImgUrl})`,
					backgroundSize: 'cover',
					backgroundPosition: 'center',
				};
			} else {
				return {
					background: '#D6D6D6',
				};
			}
		} else {
			// 배경색
			return {
				background:
					profileData.value.profileBckgColor ??
					'linear-gradient(180deg, #7A7A7A 0%, rgba(250, 250, 250, 0.00) 122.5%)',
			};
		}
	}
	return { background: 'transparent' };
});

const showBar = ref(false); // 상단바 노출 여부
let activeEl: Window | HTMLElement | null = null;

const getScrollTop = (el: Window | HTMLElement) =>
	el instanceof Window ? window.scrollY : (el as HTMLElement).scrollTop;

const onScroll = () => {
	if (!activeEl) return;
	const y = getScrollTop(activeEl);
	showBar.value = y > 4; // 임계값은 취향대로
};

/** 기존 리스너 제거 */
const detach = () => {
	if (!activeEl) return;
	activeEl.removeEventListener('scroll', onScroll as any);
	activeEl = null;
};

/** 새 타겟에 리스너 부착 (없으면 window) */
const attach = (el?: HTMLElement | null) => {
	detach();
	activeEl = el ?? window;
	activeEl.addEventListener('scroll', onScroll, { passive: true });
	// 현재 스크롤 상태 반영
	onScroll();
};

watch(
	() => props.scrollTarget,
	el => {
		if (el) {
			attach(el);
		}
	},
	{ immediate: true },
);

/** 미리보기 블록 클릭 시 설정에서 스크롤 포커싱 */
const previewRowRefs = ref<HTMLElement[]>([]);
const onPreviewBlockClick = (block: any) => {
	linkStore.requestSelect(block.sortOrd, 'preview');
	linkStore.openBlock(block.sortOrd);
};

let observer: IntersectionObserver | null = null;

onMounted(() => {
	const host = document.querySelector('.screen-scrollable'); // 혹은 props로 받은 scrollTarget
	observer = new IntersectionObserver(
		entries => {
			// 가장 가시성이 높은 한 개만 선택
			const visible = entries
				.filter(e => e.isIntersecting)
				.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

			if (!visible) return;
			const sord = Number((visible.target as HTMLElement).dataset.sord);
			if (!sord) return;

			// "보이는 블록"을 설정 쪽에 알림(자기 스크롤이므로 origin='preview')
			useLinkStore().requestSelect(sord, 'preview');
		},
		{
			root: host as Element | null, // 스크롤 컨테이너
			threshold: [0.25, 0.5, 0.75], // 가시성 임계값
			rootMargin: '0px 0px -30% 0px', // 중앙 근처 우선
		},
	);

	// 관찰 시작
	document.querySelectorAll('.data-wrapper[data-sord]').forEach(el => observer!.observe(el));
});

onBeforeUnmount(() => {
	detach();
	observer?.disconnect();
	observer = null;
});
</script>

<style lang="scss" scoped>
.preview-contents-comp {
	display: flex;
	flex-direction: column;
	height: 100%;
	max-width: 460px;
	margin: auto;
	/* 상단 고정 레이어 컨테이너 */
	.preview-topbar {
		position: sticky; /* 부모 스크롤 기준 고정 */
		top: 0;
		z-index: 50;
		height: 0; /* 자기 영역 차지 X (안티 점프) */
		pointer-events: none;

		.bar {
			pointer-events: auto;
			height: 64px;
			padding: 0 12px 0 14px;
			display: flex;
			align-items: center;
			justify-content: space-between;
			background: rgba(0, 0, 0, 0.55);
			backdrop-filter: blur(6px);
			-webkit-backdrop-filter: blur(6px);
			color: #fff;
			box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12);
			transform: translateY(-120%);
			opacity: 0;
			transition:
				transform 0.28s cubic-bezier(0.2, 0.8, 0.2, 1),
				opacity 0.28s ease;
		}

		&.visible .bar {
			transform: translateY(0);
			opacity: 1;
		}

		.title {
			font: var(--typo-title-md-bold);
			overflow: hidden;
			text-overflow: ellipsis;
			display: -webkit-box;
			-webkit-line-clamp: 1;
			-webkit-box-orient: vertical;
		}

		.btn-box {
			display: flex;
			gap: 8px;
			button {
				width: 36px;
				height: 36px;
				display: inline-flex;
				align-items: center;
				justify-content: center;
				border-radius: 9999px;
				background: rgba(0, 0, 0, 0.36);
				box-shadow:
					0 2px 6px rgba(0, 0, 0, 0.14) inset,
					0 1px 2px rgba(255, 255, 255, 0.08);
			}
			img {
				width: 18px;
				height: 18px;
				display: block;
			}
		}
	}
	.profile-wrapper {
		position: relative;
		width: 100%;

		.profile-img {
			display: flex;
			justify-content: center;
			align-items: center;
			position: absolute;
			top: 145px;
			left: 50%;
			transform: translateX(-50%);
			border-radius: 50%;
			width: 110px;
			height: 110px;
			z-index: 10;
			.emoji {
				font-size: 110px;
			}
			.image {
				width: 100%;
				height: 100%;
				border-radius: 50%;
				object-fit: cover;
				object-position: center;
			}
		}
		.top-area {
			position: absolute;
			top: 0;
			display: flex;
			width: 100%;
			height: 200px;
			justify-content: center;
			align-items: flex-start;
			align-self: stretch;
		}
		.bottom-area {
			position: relative;
			width: 100%;
			.info-wrapper {
				display: flex;
				flex-direction: column;
				align-items: center;
				padding-top: 200px;
				.name {
					font: var(--typo-title-lg-bold);
					color: var(--color-text-default, #111);
				}
				.desc {
					font: var(--typo-body-md);
					color: var(--color-text-subtle, #454545);
					margin-bottom: 16px;
				}
				.sns-wrapper {
					display: flex;
					img {
						width: 24px;
						height: 24px;
					}
				}
			}
		}
		&.profile1 {
			.bottom-area {
				.info-wrapper {
					padding-top: 260px;
				}
			}
		}
		&.profile2 {
			.bottom-area {
				.info-wrapper {
					padding-top: 220px;
				}
			}
		}
		&.profile3 {
			.profile-img {
				top: 25%;
			}
			.bottom-area {
				height: 380px;
				.info-wrapper {
					padding-top: 220px;
				}
				mask-image: linear-gradient(rgb(0, 0, 0) 80%, rgba(0, 0, 0, 0));
			}
		}
	}
	// 링크 블록 없을 때

	.no-data-wrapper {
		flex: 1;
		width: 90%;
		margin: 20px auto;
		display: flex;
		justify-content: center;
		align-items: center;
		border-radius: var(--borderRadius-lg, 16px);
		border: 2px dashed var(--color-border-blue, #4258ff);
		background: var(--color-layer-blue-01, #ecf3ff);
		.text {
			color: var(--color-text-accent, #4258ff);
			text-align: center;
			font: var(--typo-title-md-bold);
		}
	}
	.data-wrapper {
		width: 90%;
		margin: 20px auto;
		cursor: pointer;
	}
}
</style>
