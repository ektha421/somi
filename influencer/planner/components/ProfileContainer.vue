<template>
	<div class="profile-container-comp">
		<!-- s: 프로필 전체 정보 -->
		<div class="my-info">
			<!-- s: 프로필 이미지 -->
			<div class="profile-image-wrapper">
				<img
					:src="selectedProfile?.profileImgUrl || '/images/svg/profile-image.svg'"
					alt="profile-pic"
					@error="e => (e.target.src = '/images/svg/profile-image.svg')"
				/>
			</div>
			<!-- e: 프로필 이미지 -->

			<!-- s: 프로필 정보 -->
			<div class="right-container">
				<!-- s: 프로필 아이디 -->
				<div class="profile-wrapper">
					<div class="id-wrapper">
						<img
							:src="'/images/svg/' + getSnsLogo(selectedProfile?.snsType) + '-logo.svg'"
							alt="sns-logo"
						/>
						<span class="account-id"
							>{{ selectedProfile?.snsType === 'INSTG' ? '@' : ''
							}}{{ selectedProfile?.snsUserNm }}</span
						>
						<BaseButton size="md" type="icon" @click="openProfilePopup">
							<template #icon>
								<svgo-plus-outlined v-if="userAccountList?.length < 2" class="btn-icon" />
								<svgo-arrow-updown v-else class="btn-icon" />
							</template>
						</BaseButton>
					</div>
					<span class="account-name">{{ selectedProfile?.snsNm }}</span>
					<BaseButton
						v-if="
							!route.path.includes('/planner/detail') && selectedProfile?.snsType !== 'NAVERBLOG'
						"
						size="xs"
						type="outlined"
						label="리포트 보기"
						@click="navigateTo('/planner/detail')"
					/>
					<Transition name="profile-popup">
						<ProfileChangePopup
							v-if="!isMobile && popupOpen"
							v-on-click-outside="() => (popupOpen = false)"
							:disabled-types="disabledTypes"
							@change-profile="onChangeProfile"
						/>
					</Transition>
				</div>
				<!-- e: 프로필 아이디 -->

				<!-- s: 프로필 통계 -->
				<div class="statistics-wrapper">
					<div class="statistics">
						<!-- s: 인스타그램 노출 -->
						<template v-if="selectedProfile?.snsType === 'INSTG'">
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.followersCnt || 0))
								}}</span>
								<span class="item-name">팔로워</span>
							</div>
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.postCnt || 0))
								}}</span>
								<span class="item-name">게시물/릴스</span>
							</div>
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.likeCnt || 0))
								}}</span>
								<span class="item-name"
									>평균 좋아요 <svgo-icon-tooltip filled class="icon-tooltip1 cursor-pointer"
								/></span>
								<BaseTooltip
									text="최근 7일 간 업로드한 콘텐츠의 평균"
									position="bottom"
									target-selector=".icon-tooltip1"
									width="200px"
									:gap="4"
								/>
							</div>
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.viewCnt || 0))
								}}</span>
								<span class="item-name"
									>평균 조회 <svgo-icon-tooltip filled class="icon-tooltip2 cursor-pointer"
								/></span>
								<BaseTooltip
									text="최근 7일 간 업로드한 콘텐츠의 평균"
									position="bottom"
									target-selector=".icon-tooltip2"
									width="200px"
									:gap="4"
								/>
							</div>
						</template>
						<!-- e: 인스타그램 노출 -->

						<!-- s: 블로그 노출 -->
						<template v-if="selectedProfile?.snsType === 'NAVERBLOG'">
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.todayVisitCnt || 0))
								}}</span>
								<span class="item-name">오늘 방문자</span>
							</div>
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.neighborCnt || 0))
								}}</span>
								<span class="item-name">이웃</span>
							</div>
						</template>
						<!-- e: 블로그 노출 -->

						<!-- s: 틱톡 노출 -->
						<template v-if="selectedProfile?.snsType === 'TIKTOK'">
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.followersCnt || 0))
								}}</span>
								<span class="item-name">팔로워</span>
							</div>
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.postCnt || 0))
								}}</span>
								<span class="item-name">총 영상</span>
							</div>
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.likeCnt || 0))
								}}</span>
								<span class="item-name"
									>총 좋아요 <svgo-icon-tooltip filled class="icon-tooltip4 cursor-pointer"
								/></span>
								<BaseTooltip
									text="최근 7일 기준"
									position="bottom"
									target-selector=".icon-tooltip4"
									width="200px"
									:gap="4"
								/>
							</div>
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.viewCnt || 0))
								}}</span>
								<span class="item-name"
									>총 조회 <svgo-icon-tooltip filled class="icon-tooltip5 cursor-pointer"
								/></span>
								<BaseTooltip
									text="최근 7일 기준"
									position="bottom"
									target-selector=".icon-tooltip5"
									width="200px"
									:gap="4"
								/>
							</div>
						</template>
						<!-- e: 틱톡 노출 -->

						<!-- s: 유튜브 노출 -->
						<template v-if="selectedProfile?.snsType === 'YTB'">
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.subscCnt || 0))
								}}</span>
								<span class="item-name">구독자</span>
							</div>
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.postCnt || 0))
								}}</span>
								<span class="item-name">영상 수</span>
							</div>
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.viewCnt || 0))
								}}</span>
								<span class="item-name"
									>조회 <svgo-icon-tooltip filled class="icon-tooltip1 cursor-pointer"
								/></span>
								<BaseTooltip
									text="최근 7일 기준"
									position="bottom"
									target-selector=".icon-tooltip1"
									width="200px"
									:gap="4"
								/>
							</div>
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.likeCnt || 0))
								}}</span>
								<span class="item-name"
									>좋아요 <svgo-icon-tooltip filled class="icon-tooltip2 cursor-pointer"
								/></span>
								<BaseTooltip
									text="최근 7일 기준"
									position="bottom"
									target-selector=".icon-tooltip2"
									width="200px"
									:gap="4"
								/>
							</div>
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.commentsCnt || 0))
								}}</span>
								<span class="item-name"
									>댓글 <svgo-icon-tooltip filled class="icon-tooltip3 cursor-pointer"
								/></span>
								<BaseTooltip
									text="최근 7일 기준"
									position="bottom"
									target-selector=".icon-tooltip3"
									width="200px"
									:gap="4"
								/>
							</div>
						</template>
						<!-- e: 유튜브 노출 -->
					</div>
				</div>
				<!-- e: 프로필 통계 -->
			</div>
			<!-- e: 프로필 정보 -->
		</div>
		<!-- e: 프로필 전체 정보 -->
	</div>
</template>

<script setup lang="ts">
import BaseButton from '~/components/common/BaseButton.vue';
import BaseTooltip from '~/components/common/BaseTooltip.vue';
import ProfileChangePopup from '~/components/ProfileChangePopup.vue';

import { vOnClickOutside } from '@vueuse/components';
import { useGlobalStore } from '~/stores/globalStore';
import { useMainStore } from '~/stores/mainStore';
import { storeToRefs } from 'pinia';
import { formatNumberUnit } from '~/composables/inputFilter';

const route = useRoute();
const { isMobile } = storeToRefs(useGlobalStore());
const mainStore = useMainStore();
const { selectedProfile, userAccountList } = storeToRefs(mainStore);

const emit = defineEmits(['changeProfile']);

defineProps({
	disabledTypes: {
		type: Array as PropType<string[]>,
		default: () => [],
	},
});

const popupOpen: Ref<boolean> = ref(false);

/** sns 로고 변환 */
const getSnsLogo = (sns: string | undefined) => {
	switch (sns) {
		case 'INSTG':
			return 'insta';
		case 'FCB':
			return 'facebook';
		case 'TIKTOK':
			return 'tiktok';
		case 'NAVERBLOG':
			return 'blog';
		case 'YTB':
			return 'ytb';
	}
};

/** SNS 계정 리스트 팝업 */
const openProfilePopup = () => {
	popupOpen.value = true;
};

/** SNS 계정 변경 */
const onChangeProfile = async (item: SnsAccount) => {
	await mainStore.getSnsAccountInfo(item);
	emit('changeProfile', item);
	popupOpen.value = false;
};
</script>

<style lang="scss" scoped>
.profile-container-comp {
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	align-self: stretch;
	padding: 40px 0 24px;
	border-bottom: 1px solid var(--color-border-subtle);
	.my-info {
		display: flex;
		padding: 0px var(--spacing-20, 20px);
		align-items: center;
		gap: var(--spacing-24, 24px);
		align-self: stretch;
		.profile-image-wrapper {
			position: relative;
			width: 114px;
			height: 114px;
			border-radius: var(--borderRadius-circle, 50%);
			background: var(--color-bg-default);
			border: 5px solid white;
			z-index: 2;
			overflow: hidden;
			img {
				width: 100%;
				height: 100%;
				object-fit: cover;
				object-position: center;
			}
		}

		.right-container {
			display: flex;
			justify-content: space-between;
			align-items: center;
			flex: 1 0 0;
			.profile-wrapper {
				position: relative;
				display: flex;
				flex-direction: column;
				align-items: flex-start;
				gap: var(--spacing-4, 4px);
				.id-wrapper {
					display: flex;
					align-items: center;
					gap: var(--spacing-8, 8px);
					.account-id {
						color: var(--color-text-default);
						font: var(--typo-headline-md);
					}
					.badge {
						display: flex;
						height: 24px;
						padding: 0px var(--spacing-8, 8px);
						justify-content: flex-end;
						align-items: center;
						border-radius: 1000px;
						border: 1px solid var(--color-border-default, #d6d6d6);
						background: var(--color-layer-neutral-01, #fff);
					}
					.btn-icon {
						width: 26px;
						height: 26px;
					}
				}
				.account-name {
					color: var(--color-text-default);
					font: var(--typo-body-lg);
				}
			}
		}

		.statistics-wrapper {
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: flex-end;
			gap: var(--spacing-8, 8px);
			.statistics {
				display: flex;
				align-items: center;
				gap: var(--spacing-8, 8px);
				.statistics-item {
					display: flex;
					flex-direction: column;
					align-items: center;
					gap: 6px;
					width: 110px;
					.item-count {
						color: var(--color-text-default);
						font: var(--typo-headline-sm);
					}
					.item-name {
						color: var(--color-text-subtler);
						font: var(--typo-body-md);
						text-align: center;
						.icon-tooltip {
							cursor: pointer;
						}
					}
				}
			}
		}
	}
	.cursor-pointer {
		cursor: pointer;
	}
}

.profile-popup-enter-active,
.profile-popup-leave-active {
	transition: all 0.2s cubic-bezier(0.3, 0, 0, 1);
	transform-origin: top center;
}

.profile-popup-enter-from {
	opacity: 0;
	transform: translateY(-8px) scale(0.98);
	pointer-events: none;
}

.profile-popup-leave-to {
	opacity: 0;
	transform: translateY(-8px) scale(0.98);
	pointer-events: none;
}

.profile-popup-enter-to,
.profile-popup-leave-from {
	opacity: 1;
	transform: translateY(0) scale(1);
	pointer-events: auto;
}
</style>
