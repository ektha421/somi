<template>
	<div class="planner-container-comp" :class="{ mobile: isMobile }">
		<div class="weekly-planner-wrapper">
			<!-- s: 주차 선택 및 버튼 그룹 -->
			<div class="weekly-selector-wrapper">
				<div class="weekly-selector">
					<div class="btn-box">
						<BaseButton
							type="icon-outlined"
							size="sm"
							:disabled="isPrevWeek === 'N'"
							@click="updateWeek(-7)"
							><template #left-icon> <svgo-left-arrow class="arrow-icon" /></template
						></BaseButton>
					</div>
					<div class="weekly">{{ weekOfMonth }}</div>
					<div class="btn-box">
						<BaseButton
							type="icon-outlined"
							size="sm"
							:disabled="isNextWeek === 'N'"
							@click="updateWeek(7)"
							><template #left-icon> <svgo-right-arrow class="arrow-icon" /></template
						></BaseButton>
					</div>
				</div>
				<span v-if="isMobile && augYn === 'N'" class="rate">{{ completionRate }} 달성!</span>
				<span v-if="isMobile && augYn === 'Y'" class="rate"
					>필수 미션 {{ completionRate }}
					<svgo-icon-tooltip class="mission-tooltip-mobile" />
					<BaseTooltip
						:text="tooltipText"
						target-selector=".mission-tooltip-mobile"
						position="left"
						:gap="4"
					/>
				</span>
				<div v-if="!isMobile" class="btn-mission-box">
					<BaseButton size="sm" type="outlined" label="월간 달성 현황" @click="openModalCalendar" />
					<FloatingTooltip
						text="미션 알림을 받고 싶다면?"
						:show-tooltip="!alarmCookie && userInfo?.plannerYn !== 'Y'"
						:timeout="5000"
					>
						<BaseButton
							v-if="userInfo?.plannerYn !== 'Y'"
							size="sm"
							type="outlined"
							label="미션 알림 받기"
							@click="openAlarmAlert"
						/>
					</FloatingTooltip>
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
					message="나의 SNS 계정을 성장시켜주는 플랜<br/> 깜박하고 놓치는 일이 없도록 알려드릴게요"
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
								class="input-phone"
								type="tel"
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
			<!-- e: 주차 선택 및 버튼 그룹 -->

			<!-- s: 주간 미션 -->
			<div class="growth-plan-wrapper">
				<div class="growth-plan">
					<SectionContainer :section-title="!isMobile ? '성장 플랜' : ''">
						<template #content>
							<span v-if="!isMobile && augYn === 'N'" class="rate">{{ completionRate }} 달성!</span>
							<!-- 8월부터 필수 미션으로 달성률 표시 변경 -->
							<span v-if="!isMobile && augYn === 'Y'" class="rate"
								>필수 미션 {{ completionRate }}
								<svgo-icon-tooltip class="mission-tooltip" />
								<BaseTooltip
									:text="tooltipText"
									position="bottom"
									target-selector=".mission-tooltip"
									width="200px"
									:gap="4"
								/>
							</span>
							<div class="mission-wrapper">
								<div class="title-box">
									<div class="title">
										<svgo-sparkle-filled class="icon" />
										업로드 미션
									</div>
									<BaseButton
										type="action"
										class="secret"
										size="xxs"
										label="업로드 시크릿 비법서"
										@click="openSecretModal('upload')"
									>
										<template #icon><svgo-right-arrow class="arrow-icon" /></template>
									</BaseButton>
								</div>
								<div v-for="mission in uploadMissions" :key="mission.planSeq" class="mission">
									<div class="name-box">
										<BaseBadge :label="getBadgeLabel(mission)" type="filled" class="name-badge" />
										<span class="name">{{ mission.planNm }}</span>
									</div>
									<div class="day-list">
										<div
											v-for="day in mission.missions"
											:key="day.date"
											class="day"
											:class="{
												red: day.missionCompleted === 'Y',
												today: isTodayMission(day.date),
											}"
										>
											{{ day.dayOfWeek }}
										</div>
										<BaseButton
											v-if="mission.missions.some(day => isTodayMission(day.date))"
											size="sm"
											type="cta"
											class="btn-mission"
											:label="
												mission.missions.find(day => isTodayMission(day.date))?.missionCompleted ===
												'Y'
													? '인증 완료'
													: '오늘 인증'
											"
											:disabled="
												mission.missions.find(day => isTodayMission(day.date))?.missionCompleted ===
												'Y'
											"
											@click="
												onClickAchv(
													uploadMissions.find(item => item.planSeq === mission.missions[0].planSeq),
												)
											"
										>
										</BaseButton>
									</div>
								</div>
							</div>
							<div class="mission-wrapper">
								<div class="title-box">
									<div class="title">
										<svgo-sparkle-filled class="icon" />
										소통 미션
									</div>
									<BaseButton
										type="action"
										class="secret"
										size="xxs"
										label="소통 시크릿 비법서"
										@click="openSecretModal('networking')"
									>
										<template #icon><svgo-right-arrow class="arrow-icon" /></template>
									</BaseButton>
								</div>
								<div
									v-for="mission in communicationMissions"
									:key="mission.planSeq"
									class="mission"
									:class="{ modal: isLastBenchmark(mission) }"
								>
									<div class="name-box">
										<BaseBadge :label="getBadgeLabel(mission)" type="filled" class="name-badge" />
										<span class="name">{{ mission.planNm }}</span>
									</div>
									<div class="day-list">
										<div
											v-for="day in mission.missions"
											:key="day.date"
											class="day"
											:class="{
												blue: day.missionCompleted === 'Y',
												today: isTodayMission(day.date),
											}"
										>
											{{ day.dayOfWeek }}
										</div>
										<BaseButton
											v-if="mission.missions.some(day => isTodayMission(day.date))"
											size="sm"
											type="cta"
											class="btn-mission"
											:class="{
												modal: mission.planSeq === communicationMissions.at(-1)?.planSeq,
												'modal-active':
													selectedProfile?.firstMissionAchvYn === 'N' && props.visible,
											}"
											:label="
												mission.missions.find(day => isTodayMission(day.date))?.missionCompleted ===
												'Y'
													? '인증 완료'
													: '오늘 인증'
											"
											:disabled="
												mission.missions.find(day => isTodayMission(day.date))?.missionCompleted ===
												'Y'
											"
											@click="
												onClickAchv(
													communicationMissions.find(
														item => item.planSeq === mission.missions[0].planSeq,
													),
												)
											"
										>
										</BaseButton>
									</div>
								</div>
							</div>
						</template>
					</SectionContainer>
				</div>
				<div class="content-list">
					<SectionContainer
						section-title="지금 뜨는 콘텐츠 아이디어"
						:tooltip="{
							title:
								'라운드클럽 키워드 분석 시스템이 선정한<br/>노출 보장, 떡상 키워드를 선점하세요!',
						}"
					>
						<template #content>
							<div class="list-wrapper">
								<ul class="list">
									<li
										v-for="(idea, i) in popKeywordList"
										:key="i"
										:class="{ active: activeIndex === i, hidden: isMobile && !isOpenIdea }"
									>
										<svgo-sparkle-filled v-if="activeIndex === i" class="icon" />
										{{ idea.searchWord }}
									</li>
								</ul>
								<BaseButton
									v-if="isMobile"
									class="btn-icon"
									type="icon"
									size="md"
									@click="isOpenIdea = !isOpenIdea"
								>
									<template #icon>
										<svgo-arrow-down v-if="!isOpenIdea" class="icon" />
										<svgo-arrow-up v-else class="icon" />
									</template>
								</BaseButton>
							</div>
						</template>
					</SectionContainer>
				</div>
			</div>
			<!-- e: 주간 미션 -->

			<!-- s: 시크릿 비법서 -->
			<SecretGuideModal ref="modalSecret" />
			<!-- e: 시크릿 비법서 -->
		</div>
	</div>
</template>

<script setup lang="ts">
import BaseButton from '~/components/common/BaseButton.vue';
import BaseBadge from '~/components/common/BaseBadge.vue';
import BaseModal from '~/components/common/BaseModal.vue';
import BaseInput from '~/components/common/BaseInput.vue';
import BaseAlertDialog from '~/components/common/BaseAlertDialog.vue';
import BaseTooltip from '~/components/common/BaseTooltip.vue';
import MonthlyCalendar from './MonthlyCalendar.vue';
import SecretGuideModal from './SecretGuideModal.vue';
import FloatingTooltip from '~/components/FloatingTooltip.vue';

import dayjs from 'dayjs';
import { storeToRefs } from 'pinia';
import { useGlobalStore } from '~/stores/globalStore';
import { useMainStore } from '~/stores/mainStore';
import { usePlannerStore } from '~/stores/plannerStore';

const alarmStore = useAlarmStore();
const { userInfo } = storeToRefs(useLoginStore());
const { isMobile } = storeToRefs(useGlobalStore());
const { selectedProfile } = storeToRefs(useMainStore());
const {
	completionRate,
	augYn,
	weekOfMonth,
	isPrevWeek,
	isNextWeek,
	missionStatusList,
	searchDate,
	missionAchvItem,
	popKeywordList,
} = storeToRefs(usePlannerStore());

const today = ref(dayjs().format('YYYY-MM-DD'));
const activeIndex = ref(0); // 지금 뜨는 콘텐츠 아이디어 순서
const isOpenIdea = ref(false); // 모바일: 아이디어 펼침 플래그
const isCheckValid = ref<string>(''); // 핸드폰번호 유효성 체크
const phone = ref<string>(''); // 알림받기 핸드폰번호

const tooltipText = ref('라운드클럽이 추천하는 주간 미션 횟수를<br> 기준으로 산정된 달성률이에요!');

const props = defineProps({
	visible: {
		type: Boolean,
		default: false,
		description: '코치마크 모달 열림 여부',
	},
});

const emit = defineEmits(['update:searchDate', 'missionAchvItem', 'openModal', 'closeModal']); // 변경된 날짜

/** 날짜 변경 함수 */
const updateWeek = (days: number) => {
	searchDate.value = dayjs(searchDate.value).add(days, 'day').format('YYYY-MM-DD');
	emit('update:searchDate', searchDate.value);
};

/** 오늘날짜 검증 */
const isTodayMission = (date: string) => {
	return date === today.value;
};

/** 뱃지 텍스트 */
const getBadgeLabel = computed(() => (mission: MissionStatus) => {
	if (mission.planPeriod === 'W3') return '주 3회';
	if (mission.planPeriod === 'W1') return '주 1회';
	return '매일';
});

/** 업로드 미션 (planType: '01', '02') */
const uploadMissions = computed(() => {
	return missionStatusList.value
		? missionStatusList.value.filter(mission => mission.planType === '01')
		: [];
});

/** 소통 미션 (planType: '03', '04', '05') */
const communicationMissions = computed(() => {
	return missionStatusList.value
		? missionStatusList.value.filter(mission => mission.planType === '02')
		: [];
});

/** 월간 달성 현황 캘린더 모달 */
const modalCalendar = ref<InstanceType<typeof BaseModal> | null>(null);
const openModalCalendar = async () => {
	await modalCalendar.value?.openModal({
		title: '월간 달성 현황',
		hasIcon: true,
	});
};

/** 오늘 인증 */
const onClickAchv = (item: MissionStatus | undefined) => {
	missionAchvItem.value = item;
	emit('missionAchvItem', item);
};

/** 시크릿 비법서 모달 */
const modalSecret = ref<InstanceType<typeof SecretGuideModal> | null>(null);
const openSecretModal = async (type: string) => {
	await modalSecret.value?.openModal(type);
};

/** 휴대폰번호 유효성 체크 */
const updateValue = (value: string) => {
	phone.value = value.replace(/[^0-9]/g, '');
	isCheckValid.value = '';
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

const onClickNo = () => {
	alarmAlert.value?.close();
};

/** 쿠키 관련 */
const { setCookie, getCookie } = useCookieService('panner-alarm-cookie', '');

// 쿠키에서 값 읽기
const alarmCookie = getCookie();

const modalStyle = ref<Record<string, string>>({});
const polygonStyle = ref<Record<string, string>>({});

const isLastBenchmark = (mission: MissionStatus) => {
	const last = communicationMissions.value.at(-1);
	return last?.planSeq === mission.planSeq;
};

// PlannerContainer.vue
const getTargetElement = () => {
	return document.querySelector('.mission.modal') as HTMLElement;
};

const openModal = () => {
	requestAnimationFrame(() => {
		const target = document.querySelector('.btn-mission.modal') as HTMLElement;
		if (!target) return;

		const rect = target.getBoundingClientRect();

		// 스크롤 잠금 상태 확인
		const isScrollLocked = document.body.style.position === 'fixed';

		// 스크롤 잠금 상태일 때는 body의 top 값에서 실제 스크롤 위치 계산
		const actualScrollY = isScrollLocked
			? Math.abs(parseInt(document.body.style.top || '0'))
			: window.scrollY;

		const actualScrollX = isScrollLocked
			? Math.abs(parseInt(document.body.style.left || '0'))
			: window.scrollX;

		console.log('Modal position calculation:', {
			isScrollLocked,
			actualScrollY,
			rectTop: rect.top,
			rectBottom: rect.bottom,
			windowScrollY: window.scrollY,
			bodyTop: document.body.style.top,
		});

		if (!isMobile.value) {
			modalStyle.value = {
				position: 'absolute',
				top: `${rect.top + actualScrollY - 22}px`,
				left: `${rect.left + rect.width / 2 + actualScrollX}px`,
				transform: 'translate(-50%, -100%)',
				zIndex: '99',
			};

			polygonStyle.value = {
				position: 'absolute',
				top: `${rect.top + actualScrollY - 30}px`,
				left: `${rect.left + rect.width / 2 + actualScrollX}px`,
				transform: 'translateX(-50%) rotate(-90deg)',
				width: '16px',
				height: '22px',
				zIndex: '99',
			};
			emit('openModal', modalStyle.value, polygonStyle.value);
		} else if (isMobile.value) {
			modalStyle.value = {
				position: 'absolute',
				top: `${rect.bottom + actualScrollY + 22}px`,
				left: `${rect.left + rect.width / 2 + actualScrollX}px`,
				transform: 'translateX(-50%)',
				zIndex: '99',
			};

			polygonStyle.value = {
				position: 'absolute',
				top: `${rect.bottom + actualScrollY + 10}px`,
				left: `${rect.left + rect.width / 2 + actualScrollX}px`,
				transform: 'translateX(-50%) rotate(90deg)',
				width: '16px',
				height: '22px',
				zIndex: '99',
			};
			emit('openModal', modalStyle.value, polygonStyle.value);
		}
	});
};

onMounted(() => {
	// 쿠키가 존재하는지 확인
	if (!alarmCookie) {
		// 쿠키에 값 저장
		setCookie('planner-alarm');
	}

	const interval = setInterval(() => {
		if (popKeywordList.value.length > 0) {
			activeIndex.value = (activeIndex.value + 1) % popKeywordList.value.length;
		}
	}, 3000);

	// setTimeout(async () => {
	// 	if (selectedProfile.value?.firstMissionAchvYn === 'N') {
	// 		await nextTick();

	// 		setTimeout(() => {
	// 			openModal();
	// 		}, 100);
	// 	}
	// }, 300);
	onUnmounted(() => {
		clearInterval(interval);
	});
});
defineExpose({ openModal, getTargetElement });
</script>

<style lang="scss" scoped>
.planner-container-comp {
	.weekly-planner-wrapper {
		.weekly-selector-wrapper {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin: 40px 0;
			.weekly-selector {
				display: flex;
				align-items: center;
				.btn-box {
					width: 28px;
				}
				.weekly {
					margin: 0 20px;
					font: var(--typo-headline-md);
					color: var(--color-text-default, #111);
				}
			}
			.btn-mission-box {
				display: flex;
				gap: var(--spacing-8, 8px);
			}
		}
		.growth-plan-wrapper {
			display: flex;
			gap: 16px;
			align-items: center;
			margin-bottom: 40px;
			.growth-plan {
				position: relative;
				flex-grow: 1;
				.rate {
					position: absolute;
					top: 0;
					right: 0;
					color: var(--color-text-accent, #4258ff);
					font: var(--typo-body-lg-bold);
					.mission-tooltip {
						width: 20px;
						height: 20px;
						cursor: pointer;
						color: var(--color-icon-subtle);
					}
				}
				.mission-wrapper {
					padding: var(--spacing-16, 16px) var(--spacing-24, 24px);
					display: flex;
					flex-direction: column;
					align-items: flex-start;
					align-self: stretch;
					background: var(--color-layer-neutral-02, #fafafa);
					border-radius: var(--spacing-16, 16px);
					box-sizing: border-box;
					.title-box {
						display: flex;
						justify-content: space-between;
						align-items: center;
						width: 100%;
						margin-bottom: 16px;
						.title {
							font: var(--typo-title-md-bold);
							color: var(--color-text-default, #111);
						}
						.secret {
							align-items: center;
							color: var(--color-text-default, #111);
							font: var(--typo-btn-sm);
						}
					}
					.mission {
						display: flex;
						align-items: center;
						gap: var(--spacing-16, 16px);
						align-self: stretch;
						border-radius: var(--spacing-16, 16px);
						&:not(:last-of-type) {
							margin-bottom: 12px;
						}
						.name-box {
							display: flex;
							width: 160px;
							align-items: center;
							gap: var(--spacing-8, 8px);
							.name-badge {
								width: 50px;
							}
							.name {
								font: var(--typo-body-md);
								color: var(--color-text-default, #111);
								white-space: nowrap;
							}
						}

						.day-list {
							display: flex;
							align-items: center;
							gap: var(--spacing-8, 8px);
							flex: 1 0 0;
							.day {
								display: flex;
								height: 44px;
								padding: 0px var(--spacing-8, 8px);
								justify-content: center;
								align-items: center;
								flex: 1 0 0;
								border-radius: var(--spacing-12, 12px);
								border: 1px solid var(--color-border-default, #d6d6d6);
								background: var(--color-layer-neutral-01, #fff);
								color: var(--color-text-subtler, #6d6d6d);
								&.today {
									border: 1px solid var(--color-border-bold, #5d5d5d);
									color: var(--color-text-default, #111);
								}
								&.red {
									border: 1px solid var(--color-border-red, #ff7070);
									background: var(--color-layer-red-01, #fff1f1);
									color: var(--color-text-default, #111);
								}
								&.blue {
									border: 1px solid var(--color-border-blue, #4258ff);
									background: var(--color-layer-blue-01, #ecf3ff);
									color: var(--color-text-default, #111);
								}
							}
							.btn-mission {
								&.modal {
									position: relative;

									&.modal-active {
										z-index: 99;

										// 모달 떠 있을 때만 강조 테두리 보이게
										&::after {
											content: '';
											position: absolute; // modal 박스가 기준
											top: -5px;
											left: -5px;
											right: -5px;
											bottom: -5px;
											border: 4px solid white;
											border-radius: 18px;
											pointer-events: none;
											z-index: -1;
										}
									}
								}
							}
						}
					}
				}
			}
			.content-list {
				width: 320px;
				.list-wrapper {
					padding: var(--spacing-20, 20px);
					border-radius: var(--borderRadius-lg, 16px);
					background: var(--color-layer-neutral-02, #fafafa);
					box-sizing: border-box;
					width: 320px;
					.list {
						width: 100%;
						display: flex;
						flex-direction: column;
						align-items: flex-start;
						flex: 1 0 0;
						align-self: stretch;
						gap: var(--spacing-4, 4px);
						li {
							width: 100%;
							box-sizing: border-box;
							padding: 8px 0 8px 12px;
							font: var(--typo-body-md);
							color: var(--color-text-default, #111);
							overflow: hidden;
							text-overflow: ellipsis;
							display: -webkit-box;
							-webkit-line-clamp: 1;
							-webkit-box-orient: vertical;
							white-space: nowrap;
							&.active {
								width: 100%;
								padding: 7px 12px;
								border-radius: var(--spacing-8, 8px);
								border: 1px solid var(--color-border-bold, #5d5d5d);
								background: var(--color-layer-neutral-01, #fff);
								box-sizing: border-box;
								font: var(--typo-body-md-bold);
								overflow: hidden;
								text-overflow: ellipsis;
								.icon {
									padding-right: 8px;
								}
							}
						}
					}
				}
			}
		}
	}
	.arrow-icon {
		width: 20px;
		height: 20px;
	}

	// 모바일 스타일
	&.mobile {
		width: calc(100% - 32px);
		margin: auto;
		padding: 0 var(--spacing-16, 16px) var(--spacing-16, 16px);
		.weekly-selector-wrapper {
			width: 100%;
			position: relative;
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin: 32px 0 16px;
			.weekly-selector {
				display: flex;
				.weekly {
					margin: 0 10px;
					font: var(--typo-title-md-bold);
				}
			}
			.rate {
				color: var(--color-text-accent, #4258ff);
				font: var(--typo-body-lg-bold);
				.mission-tooltip-mobile {
					width: 20px;
					height: 20px;
					cursor: pointer;
					color: var(--color-icon-subtle);
				}
			}
		}
		.growth-plan-wrapper {
			flex-direction: column;
			.growth-plan {
				width: 100%;
				.mission-wrapper {
					padding: var(--spacing-16, 16px);
					&:first-of-type {
						margin-bottom: 8px;
					}
					.title-box {
						margin-bottom: 20px;
					}
					.mission {
						display: flex;
						flex-direction: column;
						justify-content: center;
						align-items: flex-start;
						gap: var(--spacing-12, 12px);
						align-self: stretch;
						width: 100%;
						&:not(:last-of-type) {
							margin-bottom: 32px;
						}
						.day-list {
							flex-wrap: wrap;
							justify-content: flex-start;
							width: 100%;
						}
						.btn-mission {
							display: block;
							width: 100%;
						}
					}
				}
			}
			.content-list {
				width: 100%;
				.list-wrapper {
					width: 100%;
					padding: var(--spacing-12);
					.list {
						li {
							&.hidden {
								display: none;
							}
							&.active {
								display: block;
							}
						}
					}
					.btn-icon {
						margin: 10px auto 0;
						.icon {
							width: 26px;
							height: 26px;
						}
					}
				}
			}
		}
	}
}
</style>
