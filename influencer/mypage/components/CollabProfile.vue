<template>
	<div class="collab-profile-comp">
		<div class="collab-profile-top">
			<div class="profile-left-wrapper">
				<div class="profile-image-wrapper">
					<img
						:src="selectedProfile?.profileImgUrl || alterImage"
						alt="profile-img"
						class="profile-img"
						@error="e => (e.target.src = '/images/svg/profile-image.svg')"
					/>
				</div>
				<div class="profile-info-wrapper">
					<div class="id-wrapper">
						<BaseChip label="#맛집" size="sm" class="active chip" chip-style="mono" />
						<span class="tag-mobile">#맛집</span>
						<span class="id">@{{ selectedProfile?.snsUserNm }}</span>
					</div>
					<div class="title">{{ selectedProfile?.snsNm }}</div>
					<div class="basic-info-wrapper">
						<template v-for="item in basicInfo" :key="item">
							<div class="info">
								{{ item }}
							</div>
							<div class="separator" v-if="item !== basicInfo[basicInfo.length - 1]"></div>
						</template>
					</div>
				</div>
			</div>
			<div class="profile-right-wrapper">
				<div v-for="(data, idx) in infoItem" :key="idx" class="data-item">
					<div class="data-count">{{ formatNumberUnit(data.count) }}</div>
					<div class="data-name">
						{{ data.label }}
						<svgo-icon-tooltip
							v-if="data?.tooltip"
							filled
							class="tooltip"
							:class="'profile-' + idx"
						/>
						<BaseTooltip
							v-if="data?.tooltip"
							:text="data.tooltip"
							:position="infoItem.length - 1 === idx ? 'left' : 'top'"
							:target-selector="'.profile-' + idx"
							width="200px"
							:gap="4"
						/>
					</div>
				</div>
			</div>
		</div>
		<div class="collab-profile-bottom" v-dompurify-html="text"></div>
	</div>
</template>

<script lang="ts" setup>
import BaseChip from '~/components/common/BaseChip.vue';
import BaseTooltip from '~/components/common/BaseTooltip.vue';

import { formatNumberUnit } from '~/composables/inputFilter';
import { PROFILE_INFO } from '~/constants/collab';

const { selectedProfile } = storeToRefs(useMainStore());
const { isAccountConnected } = storeToRefs(useGlobalStore());

const basicInfo = ['50대 이상', '여성', '기혼', '자녀 없음', '아이폰16Pro 촬영 가능가능가능가능'];

const alterImage = computed(() => {
	const isConnected = isAccountConnected.value;
	if (!isConnected) {
		return '/images/png/collab/collab-sample7.jpeg';
	}

	return '/images/svg/profile-image.svg';
});

const infoItem = computed(() => {
	const snsType = selectedProfile.value?.snsType;
	return PROFILE_INFO[snsType] || [];
});

const text = `안녕하세요!\n 서울의 맛집을 소개하는 인스타그래머 ‘홍길동' 입니다🍛
제가 운영중인 ‘홍길동의 맛집여행'은 팔로워들과 적극적으로 소통하는 인게이지먼트 높은 계정입니다 :)
퀄리티 높은 게시물, 릴스 약속드립니다!`;
</script>

<style lang="scss" scoped>
.collab-profile-comp {
	display: flex;
	padding: 0px var(--spacing-12, 12px);
	flex-direction: column;
	align-items: flex-start;
	gap: var(--spacing-16, 16px);
	align-self: stretch;
	@media (max-width: 1280px) {
		padding: 0px var(--spacing-16, 16px);
	}
	.collab-profile-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		align-self: stretch;

		@media (max-width: 1500px) {
			// 화면 크기가 작아지면 전체 너비를 사용하고, 세로 방향으로 정렬
			width: 100%;
			flex-direction: column;
			align-items: flex-start;
			gap: var(--spacing-12);
		}
	}
	.profile-left-wrapper {
		display: flex;
		align-items: center;
		gap: var(--spacing-20, 20px);
		flex: 1 0 0;
		@media (max-width: 1280px) {
			width: 100%;
			align-items: flex-start;
			gap: var(--spacing-12);
		}
		.profile-image-wrapper {
			position: relative;
			width: 114px;
			height: 114px;
			border-radius: var(--borderRadius-circle, 50%);
			background: var(--color-bg-default);
			border: 5px solid white;
			z-index: 2;
			overflow: hidden;
			flex-shrink: 0;
			@media (max-width: 1280px) {
				width: 62px;
				height: 62px;
			}
			.profile-img {
				width: 100%;
				height: 100%;
				object-fit: cover;
				object-position: center;
			}
		}
		.profile-info-wrapper {
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			gap: var(--spacing-8, 8px);
			.id-wrapper {
				display: flex;
				align-items: center;
				gap: var(--spacing-12, 12px);
				align-self: stretch;
				@media (max-width: 1280px) {
					gap: var(--spacing-4);
				}
				.chip {
					@media (max-width: 1280px) {
						display: none;
					}
				}
				.tag-mobile {
					display: none;
					@media (max-width: 1280px) {
						color: var(--color-text-accent, #4258ff);
						font: var(--typo-body-md-bold);
						display: inline-block;
					}
				}
				.id {
					color: var(--color-text-default, #111);
					font: var(--typo-headline-sm);
					@media (max-width: 1280px) {
						font: var(--typo-body-md);
					}
				}
			}
			.title {
				color: var(--color-text-default, #111);
				font: var(--typo-title-md);
				@media (max-width: 1280px) {
					font: var(--typo-title-md-bold);
				}
			}
			.basic-info-wrapper {
				display: flex;
				justify-content: center;
				align-items: center;
				gap: var(--spacing-12, 12px);
				overflow: hidden;
				color: var(--color-text-subtler, #6d6d6d);
				text-overflow: ellipsis;
				font: var(--typo-body-lg);
				@media (max-width: 1280px) {
					gap: var(--spacing-4);
					flex-wrap: wrap;
					justify-content: flex-start;
				}

				.info {
					@media (max-width: 1280px) {
						display: flex;
						height: 24px;
						padding: 0 var(--spacing-8, 8px);
						justify-content: center;
						align-items: center;
						border-radius: var(--borderRadius-full, 1000px);
						background: var(--color-layer-neutral-03, #f2f2f2);
						font: var(--typo-caption-md-default);
						white-space: nowrap;
					}
				}

				.separator {
					width: 1px;
					height: 10px;
					background: var(--color-border-default, #d6d6d6);
					@media (max-width: 1280px) {
						display: none;
					}
				}
			}
		}
	}
	.profile-right-wrapper {
		display: flex;
		align-items: center;
		gap: var(--spacing-8, 8px);
		@media (max-width: 1280px) {
			width: 100%;
		}
		.data-item {
			width: 110px;
			text-align: center;
			@media (max-width: 1280px) {
				flex: 1;
				width: auto;
			}

			.data-count {
				color: var(--color-text-default, #111);
				font: var(--typo-headline-sm);
				@media (max-width: 1280px) {
					font: var(--typo-body-lg-bold);
				}
			}
			.data-name {
				color: var(--color-text-subtler, #6d6d6d);
				font: var(--typo-body-md);
				@media (max-width: 1280px) {
					font: var(--typo-caption-sm);
				}
			}
		}
	}

	.collab-profile-bottom {
		display: flex;
		padding: var(--spacing-24, 24px) var(--spacing-32, 32px);
		flex-direction: column;
		justify-content: center;
		align-items: flex-start;
		gap: var(--spacing-8, 8px);
		align-self: stretch;
		border-radius: var(--borderRadius-md, 12px);
		background: var(--color-layer-neutral-03, #f2f2f2);
		color: var(--color-text-default, #111);
		font: var(--typo-body-lg);
		white-space: pre-line; /* 줄바꿈을 유지하기 위해 pre-line 사용 */
		@media (max-width: 1280px) {
			padding: var(--spacing-16, 16px);
			font: var(--typo-caption-md-default);
		}
	}
}
</style>
