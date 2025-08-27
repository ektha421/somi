<template>
	<div class="mo-profile-container-comp">
		<!-- s: 프로필 아이디 -->
		<div class="profile-wrapper" @click="openProfilePopup">
			<div class="id-wrapper">
				<div class="id-box">
					<img
						:src="'/images/svg/' + getSnsLogo(selectedProfile?.snsType) + '-logo.svg'"
						alt="sns-logo"
					/>
					<span class="account-id"
						>{{ selectedProfile?.snsType === 'INSTG' ? '@' : ''
						}}{{ selectedProfile?.snsUserNm }}</span
					>
				</div>
				<svgo-arrow-updown class="btn-icon" filled />
			</div>
		</div>
		<!-- e: 프로필 아이디 -->
		<!-- s: 프로필 전체 정보 -->
		<div class="my-info">
			<!-- s: 프로필 정보 -->
			<div class="info-wrapper">
				<div class="profile-image">
					<img
						:src="selectedProfile?.profileImgUrl || '/images/svg/profile-image.svg'"
						alt="profile-pic"
						@error="e => (e.target.src = '/images/svg/profile-image.svg')"
					/>
				</div>
				<span class="account-name">{{ selectedProfile?.snsNm }}</span>
				<BaseButton
					v-if="!route.path.includes('/planner/detail') && selectedProfile?.snsType !== 'NAVERBLOG'"
					size="sm"
					type="icon-outlined"
					@click="navigateTo('/planner/detail')"
				>
					<template #icon>
						<svgo-arrow-right class="btn-icon" filled />
					</template>
				</BaseButton>
			</div>
			<div class="section-container">
				<!-- s: 프로필 통계 -->
				<div class="statistics-wrapper">
					<div class="statistics">
						<!-- s: 인스타그램 노출 -->
						<template v-if="selectedProfile?.snsType === 'INSTG'">
							<div class="statistics-item">
								<span class="item-count">{{ formattedFollowers }}</span>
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
								<span class="item-name">평균 좋아요</span>
							</div>
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.viewCnt || 0))
								}}</span>
								<span class="item-name">평균 조회 </span>
							</div>
						</template>
						<!-- e: 인스타그램 노출 -->

						<!-- s: 블로그 노출 -->
						<template v-if="selectedProfile?.snsType === 'NAVERBLOG'">
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.todayVisitCnt || 0))
								}}</span>
								<span class="item-name">오늘 방문자 수</span>
							</div>
							<div class="statistics-item">
								<span class="item-count">{{
									formatNumberUnit(Number(selectedProfile?.neighborCnt || 0))
								}}</span>
								<span class="item-name">이웃 수</span>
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
									style="margin-bottom: -5px"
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
									style="margin-bottom: -5px"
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
		<div v-if="!route.path.includes('/planner/detail')" class="btn-mission-box">
			<BaseButton size="xs" type="outlined" label="월간 달성 현황" @click="openModalCalendar" />
			<BaseButton
				v-if="userInfo?.plannerYn !== 'Y'"
				size="xs"
				type="outlined"
				label="미션 알림 받기"
				@click="openAlarmAlert"
			/>
			<!-- s: 월간 달성 현황 모달 -->
			<BaseModal ref="modalCalendar" size="lg">
				<template #body>
					<MonthlyCalendar />
				</template>
			</BaseModal>
			<!-- e: 월간 달성 현황 모달 -->
		</div>

		<!-- s: 미션 알림 받기 alert dialog -->
		<BaseAlertDialog
			ref="alarmAlert"
			message="나의 SNS 계정을 성장시켜주는 플랜<br/> 깜박하고 놓치는 일이 없도록<br/> 알려드릴게요"
			confirm-text="확인"
			:buttons="[
				{
					label: '확인',
					type: 'cta',
					onClick: setAlarmMission,
				},
			]"
		>
			<template v-if="!userInfo?.phone" #content>
				<div class="alert-content-wrapper">
					<BaseInput
						v-model:input-data="phone"
						label="알림 받을 휴대폰번호"
						placeholder="‘-’ 없이 숫자만 입력해주세요"
						width="100%"
						type="tel"
						class="input-phone"
						:error-message="isCheckValid"
						:max-length="11"
						:show-length="false"
						@input="updateValue"
					>
					</BaseInput>
				</div>
			</template>
			<template #footer>
				<BaseButton type="link" label="아니오, 괜찮아요" @click="onClickNo" />
			</template>
		</BaseAlertDialog>
		<!-- e: 미션 알림 받기 alert dialog -->
	</div>
</template>

<script setup lang="ts">
import BaseButton from '~/components/common/BaseButton.vue';
import BaseModal from '~/components/common/BaseModal.vue';
import BaseInput from '~/components/common/BaseInput.vue';
import BaseAlertDialog from '~/components/common/BaseAlertDialog.vue';
import BaseTooltip from '~/components/common/BaseTooltip.vue';
import MonthlyCalendar from './MonthlyCalendar.vue';

import { useMainStore } from '~/stores/mainStore';
import { useAlarmStore } from '~/stores/alarmStore';
import { formatNumberUnit } from '~/composables/inputFilter';

import { storeToRefs } from 'pinia';
const { userInfo } = storeToRefs(useLoginStore());

const route = useRoute();
const alarmStore = useAlarmStore();

const { selectedProfile } = storeToRefs(useMainStore());
const { isMobile } = storeToRefs(useGlobalStore());
const emit = defineEmits(['openProfilePopup']);

const modalCalendar = ref<InstanceType<typeof BaseModal> | null>(null); // 월간 달성 현황
const isCheckValid = ref<string>(''); // 핸드폰번호 유효성 체크
const phone = ref<string>(''); // 알림받기 핸드폰번호

/** 변환된 팔로워수 */
const formattedFollowers = computed(() => {
	const followers = Number(selectedProfile.value?.followersCnt || 0);
	return formatNumberUnit(followers);
});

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

/** 계정 리스트 팝업 열기 */
const openProfilePopup = () => {
	emit('openProfilePopup');
};

/** 월간 달성 현황 캘린더 모달 */
const openModalCalendar = async () => {
	await modalCalendar.value?.openModal({
		title: '월간 달성 현황',
		hasIcon: true,
	});
};

/** 휴대폰번호 유효성 체크 */
const updateValue = (value: string) => {
	phone.value = value.replace(/[^0-9]/g, '');
	isCheckValid.value = '';
};

const onClickNo = () => {
	alarmAlert.value?.close();
};
/** 미션 알림 받기 */
const alarmAlert = ref<InstanceType<typeof BaseAlertDialog> | null>(null); // 미션 정보 알림 받기 알럿

const setAlarmMission = async () => {
	if (!userInfo.value?.phone) {
		if (!phone.value || phone.value.length !== 11) {
			isCheckValid.value = '휴대폰번호를 입력해주세요';
			return;
		}
	}
	const params: Partial<AlarmItem> = {
		plannerYn: 'Y',
		...(phone.value !== '' && { phone: phone.value }),
	};
	const res = await alarmStore.postMypageAlarm(params);
	if (res) {
		alarmAlert.value?.close();
		return true;
	} else {
		return false;
	}
};
const openAlarmAlert = () => {
	alarmAlert.value?.open();
};
</script>

<style lang="scss" scoped>
.mo-profile-container-comp {
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	align-self: stretch;
	width: calc(100% - 32px);
	margin: auto;
	.profile-wrapper {
		display: flex;
		height: 40px;
		padding: 0px var(--spacing-12, 12px);
		align-items: center;
		gap: var(--spacing-4, 4px);
		align-self: stretch;
		border-radius: var(--borderRadius-sm, 8px);
		border: 1px solid var(--color-border-subtle, #ebebeb);
		background: var(--color-layer-neutral-02, #fafafa);
		cursor: pointer;
		.id-wrapper {
			width: 100%;
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: var(--spacing-8, 8px);
			.id-box {
				display: flex;
				align-items: center;
				.account-id {
					margin-left: 4px;
					color: var(--color-text-default, #111);
					font: var(--typo-body-lg-bold);
					text-overflow: ellipsis;
				}
				img {
					width: 24px;
				}
			}

			.btn-icon {
				right: 16px;
				width: 26px;
				height: 26px;
			}
		}
	}

	.my-info {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		align-self: stretch;
		border-radius: var(--spacing-8, 8px);
		border: 1px solid var(--color-border-subtle, #ebebeb);
		background: var(--color-layer-neutral-02, #fafafa);
		margin: 8px 0;
		.account-name {
			overflow: hidden;
			text-overflow: ellipsis;
			display: -webkit-box;
			-webkit-line-clamp: 2;
			-webkit-box-orient: vertical;
			max-width: 190px;
			color: var(--color-text-default);
			font: var(--typo-body-lg);
		}
		.info-wrapper {
			display: flex;
			justify-content: center;
			align-items: center;
			gap: var(--spacing-8, 8px);
			align-self: stretch;
			padding: 16px 0 12px;
			.profile-image {
				width: 36px;
				height: 36px;
				border-radius: var(--borderRadius-circle, 50%);
				background: var(--color-bg-default);
				z-index: 2;
				overflow: hidden;
				img {
					width: 100%;
					aspect-ratio: 1/1;
				}
			}
			.btn-icon {
				width: 20px;
				height: 20px;
			}
		}

		.section-container {
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			gap: var(--spacing-8, 8px);
			align-self: stretch;
		}

		.statistics-wrapper {
			display: flex;
			padding: var(--spacing-16, 16px);
			padding-top: 0;
			flex-direction: column;
			align-items: center;
			gap: var(--spacing-12, 12px);
			align-self: stretch;
			.statistics {
				display: flex;
				align-items: center;
				justify-content: space-around;
				gap: var(--spacing-8, 8px);
				width: 100%;
				.statistics-item {
					display: flex;
					flex-direction: column;
					align-items: center;
					gap: 6px;
					.item-count {
						color: var(--color-text-default);
						font: var(--typo-body-md-bold);
					}
					.item-name {
						color: var(--color-text-subtler);
						font: var(--typo-caption-sm);
						text-align: center;
						.icon-tooltip {
							cursor: pointer;
						}
					}
				}
			}
		}
	}
	.btn-mission-box {
		display: flex;
		justify-content: flex-end;
		gap: var(--spacing-8, 8px);
		width: 100%;
	}
}
</style>
