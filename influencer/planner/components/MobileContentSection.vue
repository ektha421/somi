<template>
	<div class="mobile-content-section">
		<BaseMobileMultiSnsUpload />
		<div class="intro-wrapper" @click="openChannelPopup">
			<div class="id-box">
				<span v-if="!checkedList.length" class="placeholder">SNS 채널 선택</span>
				<svgo-instagram
					v-if="checkedList.length && checkedList[0].snsType === 'INSTG'"
					filled
					class="sns-icon"
				/>
				<svgo-youtube
					v-if="checkedList.length && checkedList[0].snsType === 'YTB'"
					filled
					class="sns-icon"
				/>
				<span v-if="checkedList.length" class="sns-id">@{{ checkedList[0].snsAcntId }}</span>
				<div class="count-badge">{{ checkedList.length }}</div>
				<svgo-arrow-updown filled class="icon" />
			</div>
			<div class="intro-item">
				<span class="item-text">같은 내용으로 한 번에 업로드하기</span>
				<BaseToggleSwitch v-model="allSameToggle" />
			</div>
		</div>
		<div class="divider"></div>
		<div class="content-wrapper">
			<BaseInput
				type="textarea"
				textarea-rows="5"
				is-auto-resize
				:max-length="2000"
				placeholder="업로드 할 계정의 콘텐츠에 들어갈 내용을 작성해주세요"
			/>
			<!-- 해시태그 영역 -->
			<div class="hashtag-wrapper">
				<div class="content-item" @click="openHashTagModal">
					<span class="item-text">해시태그 넣기</span>
					<div class="right-wrapper">
						<svgo-arrow-right filled class="item-icon" />
					</div>
				</div>
				<div class="hashtag-group">
					<BaseTag
						v-for="tagItem in hashTagList"
						:key="tagItem"
						color="light"
						:label="`${tagItem}`"
					>
					</BaseTag>
				</div>
			</div>
			<!-- 시청자층 선택 -->
			<div class="content-item">
				<span class="item-text">시청자층 선택</span>
				<div class="right-wrapper">
					<span class="status-text">{{
						isKidsVideo === ''
							? '미선택'
							: isKidsVideo === 'Y'
								? '아동용 영상입니다'
								: '아동용 영상이 아닙니다'
					}}</span>
					<svgo-arrow-right filled class="item-icon" />
				</div>
			</div>
			<!-- 공개 상태 -->
			<div class="content-item">
				<span class="item-text">공개 상태</span>
				<div class="right-wrapper">
					<span class="status-text">{{
						isVisible === ''
							? '미선택'
							: isVisible === 'UNLISTED'
								? '비공개 (나와 내가 설정한 사람만)'
								: isVisible === 'PRIVATE'
									? '일부 공개 (링크로 공유 가능)'
									: '전체공개(누구나)'
					}}</span>
					<svgo-arrow-right filled class="item-icon" />
				</div>
			</div>
			<!-- 카테고리 -->
			<div class="content-item">
				<span class="item-text">카테고리</span>
				<div class="right-wrapper">
					<span class="status-text">{{ selectedCategory === '' ? '미선택' : '아직 몰라' }}</span>
					<svgo-arrow-right filled class="item-icon" />
				</div>
			</div>
		</div>

		<div class="btn-wrapper">
			<BaseButton
				type="cta"
				size="md"
				label="지금 업로드하기"
				:disabled="!checkedList.length"
				width="100%"
			/>
		</div>

		<BaseModal ref="contentModal" size="lg" @close="closeContentModal">
			<template #body>
				<HashTagModalBody />
			</template>
		</BaseModal>

		<Transition name="popup-from-bottom">
			<BaseBottomPopup v-if="showChannelPopup" v-on-click-outside="closeChannelPopup">
				<template #content>
					<MobileChannelPopup @confirm="onClickConfirm" />
				</template>
			</BaseBottomPopup>
		</Transition>
	</div>
</template>

<script setup lang="ts">
import BaseMobileMultiSnsUpload from '~/components/common/BaseMobileMultiSnsUpload.vue';
import MobileChannelPopup from './MobileChannelPopup.vue';
import BaseToggleSwitch from '~/components/common/BaseToggleSwitch.vue';
import BaseInput from '~/components/common/BaseInput.vue';
import BaseTag from '~/components/common/BaseTag.vue';
import BaseButton from '~/components/common/BaseButton.vue';
import BaseModal from '~/components/common/BaseModal.vue';
import HashTagModalBody from './HashTagModalBody.vue';

import BaseBottomPopup from '~/components/common/BaseBottomPopup.vue';
import { vOnClickOutside } from '@vueuse/components';

const { isDimmed } = storeToRefs(useGlobalStore());
const { checkedList } = storeToRefs(useMultiSnsStore());
const allSameToggle = ref(false);

/** 해시태그 관련 */
const { hashTagList, tempHashTagList } = storeToRefs(useMultiSnsStore());

/** 시청자층 선택 관련 */
const isKidsVideo: Ref<string> = ref('');
const audience = [
	{
		value: 'Y',
		label: '아동용 영상입니다',
	},
	{
		value: 'N',
		label: '아동용 영상이 아닙니다',
	},
];
const audienceTooltipText: string =
	'크리에이터는 위치와 관계없이 COPPA 등 법률을 따라야 하며, 영상이 아동용인지 직접 지정해야해요';

/** 공개 상태 관련 */
const visibleTooltipText: string = '동영상을 볼 수 있는 사람을 선택하세요.';
const isVisible: Ref<string> = ref('');
const visibleStatus = [
	{
		value: 'UNLISTED',
		label: '비공개 (나와 내가 설정한 사람만)',
	},
	{
		value: 'PRIVATE',
		label: '일부 공개 (링크로 공유 가능)',
	},
	{
		value: 'PUBLIC',
		label: '전체공개(누구나)',
	},
];

/** 카테고리 관련 */
const selectedCategory: Ref<string> = ref('');

/**
 * 바텀 팝업 관련
 */
const showChannelPopup: Ref<boolean> = ref(false);

const openChannelPopup = (): void => {
	showChannelPopup.value = true;
	isDimmed.value = true;
};

const closeChannelPopup = (): void => {
	showChannelPopup.value = false;
	isDimmed.value = false;
};

const onClickConfirm = (channelList: MySnsListData[]): void => {
	checkedList.value = channelList;
	closeChannelPopup();
};

/**
 * 모달 관련
 */
const contentModal = ref();
const modalType: Ref<string> = ref('');
const closeContentModal = (result: boolean) => {
	if (result) {
		if (modalType.value === 'hash') {
			hashTagList.value = [...tempHashTagList.value];
		}
	}
};
/** 해시태그 모달 오픈 */
const openHashTagModal = async () => {
	modalType.value = 'hash';
	await contentModal.value?.openModal({
		title: '해시태그 넣기',
		confirmText: '확인',
		back: true,
		close: false,
	});
};
</script>

<style lang="scss" scoped>
.mobile-content-section {
	width: 100%;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: var(--spacing-20, 20px);
	.intro-wrapper {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--spacing-8, 8px);
		align-self: stretch;
		width: 100%;
		.id-box {
			display: flex;
			height: 44px;
			padding: 0 var(--spacing-12, 12px);
			align-items: center;
			gap: var(--spacing-4, 4px);
			align-self: stretch;
			border-radius: var(--borderRadius-md, 12px);
			border: 1px solid var(--color-border-subtle, #ebebeb);
			background: var(--color-layer-neutral-02, #fafafa);
			.sns-id {
				width: 90%;
				overflow: hidden;
				color: var(--color-text-default, #111);
				text-overflow: ellipsis;
				font: var(--typo-body-lg-bold);
			}
			.count-badge {
				display: flex;
				height: 24px;
				min-width: 9px;
				padding: 0 var(--spacing-8, 8px);
				justify-content: center;
				align-items: center;
				border-radius: 1000px;
				background: var(--color-layer-overlay-02, rgba(0, 0, 0, 0.68));
				color: var(--color-text-white, #fff);
				font: var(--typo-caption-md-bold);
			}
			.placeholder {
				display: -webkit-box;
				-webkit-box-orient: vertical;
				-webkit-line-clamp: 1;
				flex: 1 0 0;
				overflow: hidden;
				color: var(--color-text-default, #111);
				text-overflow: ellipsis;
				font: var(--typo-body-lg);
			}
			.icon {
				width: 20px;
				height: 20px;
			}
			.sns-icon {
				width: 24px;
				height: 24px;
			}
		}
		.intro-item {
			display: flex;
			height: 34px;
			justify-content: space-between;
			align-items: center;
			align-self: stretch;
			border-radius: var(--spacing-12, 12px);
		}
	}
	.divider {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		align-self: stretch;
		width: 100%;
		height: 1px;
		background: var(--color-border-subtle, #ebebeb);
	}
	.content-wrapper {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		align-self: stretch;
		.content-item {
			display: flex;
			height: 50px;
			justify-content: space-between;
			align-items: center;
			align-self: stretch;
			border-radius: var(--spacing-12, 12px);
			.item-text {
				color: var(--color-text-default, #111);
				font: var(--typo-body-lg);
			}
			.right-wrapper {
				display: flex;
				align-items: center;
				gap: var(--spacing-4, 4px);
				.status-text {
					color: var(--color-text-subtler, #6d6d6d);
					font: var(--typo-caption-md-default);
				}
				.item-icon {
					width: 26px;
					height: 26px;
				}
			}
		}
		.hashtag-wrapper {
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			align-self: stretch;

			.hashtag-group {
				display: flex;
				align-items: flex-start;
				align-content: flex-start;
				gap: 8px var(--spacing-8, 8px);
				flex-wrap: wrap;
			}
		}
	}
	.btn-wrapper {
		display: flex;
		padding: var(--spacing-16, 16px) 0 0 0;
		flex-direction: column;
		align-items: flex-start;
		align-self: stretch;
	}

	.popup-content-wrapper {
		display: flex;
		flex-direction: column;
		max-height: 400px;
		padding: var(--spacing-20, 20px) var(--spacing-12, 12px);
		gap: var(--spacing-8, 8px);
		align-self: stretch;
		.channel-list-wrapper {
			width: 100%;
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			align-self: stretch;
			overflow-y: auto;
			.list-item {
				display: flex;
				height: 48px;
				padding: 0 var(--spacing-12, 12px);
				align-items: center;
				gap: var(--spacing-12, 12px);
				flex-shrink: 0;
				align-self: stretch;
				border-radius: 8px;
				.channel-id {
					color: var(--color-text-default, #111);
					font: var(--typo-body-lg);
					width: 90%;
				}
				.sns-icon {
					width: 24px;
					height: 24px;
				}

				.checkbox-wrapper {
					display: flex;
					height: 24px;
					padding: 0 var(--spacing-8, 8px);
					justify-content: center;
					align-items: center;
				}
			}
		}
		.account-add-action-wrapper {
			display: flex;
			height: 48px;
			padding: 0 var(--spacing-12, 12px);
			align-items: center;
			gap: var(--spacing-12, 12px);
			align-self: stretch;
			display: flex;
			height: 48px;
			padding: 0 var(--spacing-12, 12px);
			align-items: center;
			gap: var(--spacing-12, 12px);
			align-self: stretch;
			.action-title {
				color: var(--color-text-default, #111);
				font: var(--typo-label-md-bold);
			}
		}
	}
}
</style>
