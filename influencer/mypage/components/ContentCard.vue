<template>
	<div class="content-card-comp" :class="[mode]" @click="onClickCard">
		<div class="top-wrapper">
			<div class="content-image-wrapper">
				<div class="hover-text">
					콘텐츠 보기
					<img src="/images/svg/link-external-outlined.svg" alt="새 창 열기 아이콘" />
				</div>
				<img
					:src="content?.imageUrl || '/images/png/no-data.png'"
					class="content-image"
					alt="콘텐츠 이미지"
					@error="e => (e.target.src = '/images/png/no-data.png')"
				/>
			</div>
			<div class="content-info-wrapper">
				<div class="content-info-top">
					<div class="date">{{ content.date }}</div>
					<div class="title">
						{{ content.title }}
					</div>
				</div>
				<ContentCardCount :list="contentInfo" :content="content" class="content-info-bottom pc" />
				<BaseButton
					size="xs"
					type="outlined"
					label="콘텐츠 보기 "
					class="content-info-bottom mobile"
					@click="onClickButton"
				>
					<template #icon>
						<img
							src="/images/svg/link-external-outlined.svg"
							class="btn-icon"
							alt="새 창 열기 아이콘"
						/>
					</template>
				</BaseButton>
			</div>
		</div>
		<div class="middle-wrapper" v-if="contentInfo.length > 0">
			<ContentCardCount :list="contentInfo" :content="content" class="content-info-middle" />
		</div>
		<div class="bottom-wrapper" :class="[mode]">
			<template v-if="mode === 'edit'">
				<div class="profile-image-wrapper">
					<img
						:src="selectedProfile?.profileImgUrl"
						alt="profile-img"
						class="profile-img"
						@error="e => (e.target.src = '/images/svg/profile-image.svg')"
					/>
				</div>
				<div class="content-text-wrapper">
					<BaseInput
						v-model:input-data="inquiryText"
						type="textarea"
						textarea-rows="3"
						height="100px"
						:max-length="100"
						placeholder="콘텐츠를 소개하는 문구를 입력하세요"
					/>
				</div>
			</template>
			<template v-else>
				<div class="profile-image-wrapper">
					<img
						:src="selectedProfile?.profileImgUrl"
						alt="profile-img"
						class="profile-img"
						@error="e => (e.target.src = '/images/svg/profile-image.svg')"
					/>
				</div>
				<div class="content-text-wrapper">
					<div v-dompurify-html="content.comment" class="text-content"></div>
				</div>
			</template>
		</div>
	</div>
</template>
<script setup lang="ts">
import BaseInput from '~/components/common/BaseInput.vue';
import BaseButton from '~/components/common/BaseButton.vue';

import ContentCardCount from './ContentCardCount.vue';
import { CONTENT_INFO } from '~/constants/collab';

const { selectedProfile } = storeToRefs(useMainStore());
const { isMobile, isWebView } = storeToRefs(useGlobalStore());

const inquiryText: Ref<string> = ref(`가장 반응이 좋았던 자신있는 콘텐츠입니다!`);

const props = defineProps<{
	mode: 'edit' | 'view';
	content: {
		id: number;
		title: string;
		imageUrl: string;
		date: string;
		viewCount: number;
		likeCount: number;
		commentCount: number;
		shareCount: number;
		saveCount: number;
		comment: string;
	};
}>();

const contentInfo = computed(() => {
	const snsType = selectedProfile.value?.snsType;
	return CONTENT_INFO[snsType] || [];
});

const onClickCard = () => {
	const url = ''; // 넣어야함
	if (props.mode === 'view' && !isMobile.value) {
		window.open(url, '_blank');
	}
};

const onClickButton = () => {
	if (props.mode === 'view') {
		const url = ''; // 넣어야함
		if (isWebView.value) {
			const message = {
				ActionCode: 'RRC003',
				url: url,
			};
			sendMessage(message);
		} else {
			window.open(url, '_blank');
		}
	}
};
</script>

<style lang="scss" scoped>
.content-card-comp {
	display: flex;
	padding: var(--spacing-24, 24px);
	flex-direction: column;
	align-items: center;
	gap: var(--spacing-24, 24px);
	border-radius: var(--spacing-16, 16px);
	border: 1px solid var(--color-border-default, #d6d6d6);
	background: var(--color-layer-neutral-01, #fff);
	box-sizing: border-box;
	@media (max-width: 1280px) {
		padding: var(--spacing-16);
	}
	&.view {
		&:hover {
			@media (min-width: 1280px) {
				cursor: pointer;
				border: 1px solid var(--color-border-bold, #5d5d5d);
				/* boxshadow/level2 */
				box-shadow:
					0px 6px 10px 0px rgba(0, 0, 0, 0.08),
					0px 10px 24px 0px rgba(0, 0, 0, 0.1);
				.content-image-wrapper::before,
				.content-image-wrapper .hover-text {
					opacity: 1;
				}
			}
		}
	}

	.top-wrapper {
		display: flex;
		justify-content: center;
		align-items: flex-start;
		gap: var(--spacing-20, 20px);
		align-self: stretch;

		.content-image-wrapper {
			position: relative;
			width: 180px;
			height: 180px;
			border-radius: var(--spacing-12, 12px);
			overflow: hidden;

			@media (max-width: 1280px) {
				width: 100px;
				height: 100px;
			}
			.content-image {
				width: 100%;
				height: 100%;
				border-radius: var(--spacing-12, 12px);
				border: 1px solid var(--color-border-subtle, #ebebeb);
				box-sizing: border-box;
				object-fit: cover;
			}
			.hover-text {
				white-space: nowrap;
				display: flex;
				gap: 4px;
				position: absolute;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
				color: #fff;
				font: var(--typo-title-md-bold);
				opacity: 0;
				transition: opacity 0.2s ease;

				img {
					filter: invert(99%) sepia(23%) saturate(0%) hue-rotate(302deg) brightness(111%)
						contrast(101%);
				}
			}

			/* 호버 시 오버레이 */
			&::before {
				content: '';
				position: absolute;
				top: 0;
				left: 0;
				width: 100%;
				height: 100%;
				background: var(--color-layer-overlay-01, rgba(0, 0, 0, 0.44));
				border-radius: var(--spacing-12, 12px);
				opacity: 0;
				transition: opacity 0.2s ease;
				pointer-events: none;
			}
		}
		.content-info-wrapper {
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			align-items: flex-start;
			flex: 1 0 0;
			height: 100%;
			.content-info-top {
				display: flex;
				flex-direction: column;
				align-items: flex-start;
				gap: var(--spacing-12, 12px);
				align-self: stretch;
				@media (max-width: 1280px) {
					gap: var(--spacing-4);
				}
				.date {
					color: var(--color-text-subtler, #6d6d6d);
					font: var(--typo-body-md);
					@media (max-width: 1280px) {
						font: var(--typo-caption-md-default);
					}
				}
				.title {
					color: var(--color-text-default, #111);
					font: var(--typo-title-lg-bold);
					overflow: hidden;
					text-overflow: ellipsis;
					display: -webkit-box;
					-webkit-box-orient: vertical;
					-webkit-line-clamp: 2;
					@media (max-width: 1280px) {
						font: var(--typo-body-md-bold);
					}
				}
			}
			.content-info-bottom {
				&.pc {
					@media (max-width: 1280px) {
						display: none;
					}
				}

				&.mobile {
					display: none;
					@media (max-width: 1280px) {
						margin-top: 8px;
						display: inline-flex;
					}
				}
			}
		}
	}
	.middle-wrapper {
		display: none;
		@media (max-width: 1280px) {
			display: flex;
			width: 100%;
		}
	}

	.bottom-wrapper {
		display: flex;
		align-items: flex-start;
		gap: var(--spacing-8, 8px);
		flex: 1 0 0;
		align-self: stretch;

		&.view {
			padding: var(--spacing-24, 24px);
			align-items: flex-start;
			gap: var(--spacing-12, 12px);
			border-radius: var(--spacing-12, 12px);
			background: var(--color-layer-neutral-03, #f2f2f2);
		}

		.profile-image-wrapper {
			position: relative;
			width: 40px;
			height: 40px;
			border-radius: var(--borderRadius-circle, 50%);
			background: var(--color-bg-default);
			border: 5px solid white;
			z-index: 2;
			overflow: hidden;
			flex-shrink: 0;
			@media (max-width: 1280px) {
				width: 36px;
				height: 36px;
			}
			.profile-img {
				width: 100%;
				height: 100%;
				object-fit: cover;
				object-position: center;
			}
		}

		.content-text-wrapper {
			flex-grow: 1;
			white-space: pre-wrap;

			.text-content {
				padding-left: 12px;
				border-left: 1px solid var(--color-border-default, #d6d6d6);
			}
		}
	}

	.btn-icon {
		width: 16px;
		height: 16px;
	}
}
</style>
