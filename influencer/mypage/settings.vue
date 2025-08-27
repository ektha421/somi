<template>
	<div class="settings-page" :class="{ mobile: isMobile }">
		<PageTitle title="알림설정" />
		<!-- s: 전체 -->
		<div class="content-wrapper">
			<div class="setting-wrapper">
				<div class="setting-list title">
					<div class="text-box">
						<div class="text">전체</div>
					</div>
					<BaseToggleSwitch
						v-model="allSwitch"
						:intercept-click="!userInfo?.phone"
						@change="onChangeAllSwitch"
						@before-change="handleCheckPhone"
					/>
				</div>
				<div class="setting-list">
					<div class="text-box">
						<div class="text">서비스 알림</div>
						<div class="sub-text">중요 공지사항 등 전반적인 서비스 알림을 드려요</div>
					</div>
					<BaseToggleSwitch
						v-model="convertAlarmData.noticeYn"
						:intercept-click="!userInfo?.phone"
						@before-change="handleCheckPhone"
					/>
				</div>
				<div class="setting-list">
					<div class="text-box">
						<div class="text">성장 플랜 알림</div>
						<div class="sub-text">주간 미션 안내 및 진행 현황을 알려드려요</div>
					</div>
					<BaseToggleSwitch
						v-model="convertAlarmData.plannerYn"
						:intercept-click="!userInfo?.phone"
						@before-change="handleCheckPhone"
					/>
				</div>
				<div class="setting-list">
					<div class="text-box">
						<div class="text">돈 되는 SNS 정보</div>
						<div class="sub-text">SNS별 수익화 방법 또는 새로운 정보를 알려드려요.</div>
					</div>
					<BaseToggleSwitch
						v-model="convertAlarmData.mntzYn"
						:intercept-click="!userInfo?.phone"
						@before-change="handleCheckPhone"
					/>
				</div>
				<div class="setting-list">
					<div class="text-box">
						<div class="text">돈 버는 체험단</div>
						<div class="sub-text">내 채널에 딱 맞는 체험단 정보를 알려드려요</div>
					</div>
					<BaseToggleSwitch
						v-model="convertAlarmData.cmpYn"
						:intercept-click="!userInfo?.phone"
						@before-change="handleCheckPhone"
					/>
				</div>
				<div class="setting-list">
					<div class="text-box">
						<div class="text">돈 받는 이벤트</div>
						<div class="sub-text">수익성 인플루언서 이벤트 소식을 알려드려요</div>
					</div>
					<BaseToggleSwitch
						v-model="convertAlarmData.eventYn"
						:intercept-click="!userInfo?.phone"
						@before-change="handleCheckPhone"
					/>
				</div>
			</div>

			<!-- e: 전체 -->

			<!-- s: 이벤트 및 혜택 안내 -->
			<div class="setting-wrapper">
				<div class="setting-list">
					<div class="text-box">
						<div class="text">이벤트 및 혜택 안내</div>
						<div class="sub-text">라운드클럽의 다양한 이벤트와 맞춤 혜택 정보를 받을 수 있어요</div>
					</div>
					<BaseToggleSwitch
						v-model="pushSwitch"
						:intercept-click="!userInfo?.phone"
						@change="onChangeEventAllSwitch"
						@before-change="handleCheckPhone"
					/>
				</div>
				<div class="event-checkbox-box">
					<BaseCheckbox
						id="emailAlarmYn"
						v-model:checkbox-data="convertAlarmData.emailAlarmYn"
						label="이메일"
						mode="2"
						:is-click="!userInfo?.phone"
						@before-check="handleCheckPhone"
					/>
					<BaseCheckbox
						id="smsAlarmYn"
						v-model:checkbox-data="convertAlarmData.smsAlarmYn"
						label="SMS"
						mode="2"
						:is-click="!userInfo?.phone"
						@before-check="handleCheckPhone"
					/>
					<BaseCheckbox
						id="kakaoAlarmYn"
						v-model:checkbox-data="convertAlarmData.kakaoAlarmYn"
						label="알림톡"
						mode="2"
						:is-click="!userInfo?.phone"
						@before-check="handleCheckPhone"
					/>
					<BaseCheckbox
						id="appAlarmYn"
						v-model:checkbox-data="convertAlarmData.appAlarmYn"
						label="앱 푸시"
						:disabled="!isWebView"
						mode="2"
						:is-click="!userInfo?.phone"
						@before-check="handleCheckPhone"
					/>
					<span v-if="!isWebView">(앱 푸시 알림은 라운드클럽 앱에서 설정이 가능해요.)</span>
				</div>
			</div>
		</div>
		<!-- s: 이벤트 및 혜택 안내 -->

		<!-- s: 알림 받기 alert dialog -->
		<BaseAlertDialog
			ref="alarmAlert"
			message="라운드클럽의 다양한 알림을 놓치지 않도록<br class='br-pc'/> 알림 받을 휴대폰번호를 입력해주세요."
			confirm-text="확인"
			:buttons="[
				{
					label: '확인',
					type: 'cta',
					onClick: setAlarmMission,
				},
			]"
		>
			<template #content>
				<div class="alert-content-wrapper">
					<BaseInput
						v-model:input-data="phone"
						placeholder="'-' 없이 숫자만 입력해주세요"
						label="알림 받을 휴대폰번호"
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
				<BaseButton type="link" label="다음에 하기" @click="onClickNo" />
			</template>
		</BaseAlertDialog>
		<!-- e: 알림 받기 alert dialog -->
	</div>
</template>

<script setup lang="ts">
import BaseToggleSwitch from '~/components/common/BaseToggleSwitch.vue';
import BaseAlertDialog from '~/components/common/BaseAlertDialog.vue';
import BaseInput from '~/components/common/BaseInput.vue';
import BaseCheckbox from '~/components/common/BaseCheckbox.vue';
import BaseButton from '~/components/common/BaseButton.vue';

useSeoMeta({
	title: '알림설정 | 라운드클럽',
	description: '라운드클럽에서 받고 싶은 알림을 설정해보세요',
	ogTitle: '알림설정 | 라운드클럽',
	ogDescription: '라운드클럽에서 받고 싶은 알림을 설정해보세요',
	ogImage: 'https://www.rroundclub.com/images/png/shared-img.png',
});

const { isMobile, isWebView } = storeToRefs(useGlobalStore());
const toastStore = useToastStore();
const mypageStore = useMypageStore();
const alarmStore = useAlarmStore();
const loginStore = useLoginStore();
const { userInfo } = storeToRefs(loginStore);
const { alarmData, convertAlarmData } = storeToRefs(mypageStore);

interface AlarmBooleanData {
	noticeYn: boolean; // 서비스 알림
	plannerYn: boolean; // 성장 플랜 알림
	mntzYn: boolean; // 돈 되는 SNS 정보
	cmpYn: boolean; // 돈 버는 체험단
	eventYn: boolean; // 돈 받는 이벤트
	emailAlarmYn: boolean; // 이메일 알림
	smsAlarmYn: boolean; // SMS 알림
	kakaoAlarmYn: boolean; // 카카오 알림
	appAlarmYn: boolean; // 앱 알림
	mrktYn: boolean; // 이벤트 및 혜택 안내
}

const defaultAlarmState: AlarmBooleanData = {
	noticeYn: false,
	plannerYn: false,
	mntzYn: false,
	cmpYn: false,
	eventYn: false,
	emailAlarmYn: false,
	smsAlarmYn: false,
	kakaoAlarmYn: false,
	appAlarmYn: false,
	mrktYn: false,
}; // 스위치 기본값
const alarmAlert = ref<InstanceType<typeof BaseAlertDialog> | null>(null);
const allSwitch = ref<boolean>(false); // 전체 스위치
const pushSwitch = ref<boolean>(false); // 이벤트 및 혜택 안내 스위치
const isInitialLoading = ref<boolean>(true);
const isCheckValid = ref<string>(''); // 핸드폰번호 유효성 체크
const phone = ref<string>(''); // 알림받기 핸드폰번호

const toYN = (val: boolean): string => (val ? 'Y' : 'N');

/** 전체 알림 항목만 포함 (이벤트 알림 제외) */
const getAlarmFields = () => ['noticeYn', 'plannerYn', 'mntzYn', 'cmpYn', 'eventYn'];

/** 이벤트 알림 관련 필드 목록 가져오기 */
const getEventAlarmFields = () => {
	const baseFields = ['emailAlarmYn', 'smsAlarmYn', 'kakaoAlarmYn'];

	return isWebView.value ? [...baseFields, 'appAlarmYn'] : baseFields;
};

/** mrktYn 값 계산하기 */
const calculateMrktYn = () => {
	const eventFields = getEventAlarmFields();
	return eventFields.some(field => convertAlarmData.value[field as keyof AlarmBooleanData]);
};

/** 전체 알림 스위치 상태 계산 (이벤트 제외) */
const calculateAllSwitch = () => {
	const fields = getAlarmFields();
	return fields.every(field => convertAlarmData.value[field as keyof AlarmBooleanData]);
};

/** 이벤트 안내 스위치 상태 계산 (하나라도 체크되면 ON) */
const calculatePushSwitch = () => {
	const eventFields = getEventAlarmFields();
	return eventFields.some(field => convertAlarmData.value[field as keyof AlarmBooleanData]);
};

/** 중복 호출 방지 */
const debounce = (fn: Function, delay: number) => {
	let timer: any = null;
	return (...args: any[]) => {
		clearTimeout(timer);
		timer = setTimeout(() => fn(...args), delay);
	};
};

const debouncedUpdateAlarmData = debounce(async () => {
	if (!alarmData.value || isInitialLoading.value) return;

	// 모든 필드를 Y/N 형식으로 변환
	Object.keys(convertAlarmData.value).forEach(key => {
		if (key in alarmData.value) {
			alarmData.value[key] = toYN(convertAlarmData.value[key as keyof AlarmBooleanData]);
		}
	});

	const success = await mypageStore.postAlarmData(alarmData.value);
	if (!success) {
		mypageStore.getAlarmData();
		loginStore.getUserInfo(); // 유저정보 업데이트
	}
}, 500);

/** 알림설정 업데이트 */
const updateAlarmDataYN = () => {
	debouncedUpdateAlarmData();
};

/** 알림설정 전체 스위치 */
const onChangeAllSwitch = (newVal: boolean) => {
	const alarmFields = getAlarmFields();
	alarmFields.forEach(field => {
		convertAlarmData.value[field as keyof AlarmBooleanData] = newVal;
	});

	// pushSwitch는 여기서 제어하지 않음
	updateAlarmDataYN();
};

/** 이벤트 및 혜택 안내 전체 스위치 */
const onChangeEventAllSwitch = (newVal: boolean) => {
	// 이벤트 관련 필드에만 값 적용
	getEventAlarmFields().forEach(field => {
		convertAlarmData.value[field as keyof AlarmBooleanData] = newVal;
	});
	updateAlarmDataYN();
};

/** 휴대폰번호 유효성 체크 */
const updateValue = (value: string) => {
	phone.value = value.replace(/[^0-9]/g, '');
	isCheckValid.value = '';
};

/** 미션 알림 받기 취소 */
const onClickNo = () => {
	alarmAlert.value?.close();
};

/** 미션 알림 받기 확인 */
const setAlarmMission = async () => {
	if (!phone.value || phone.value.length !== 11) {
		isCheckValid.value = '휴대폰번호를 입력해주세요';
		return;
	}

	const params: Partial<AlarmItem> = {
		phone: phone.value,
	};
	const res = await alarmStore.postMypageAlarm(params);
	if (res) {
		toastStore.addToast('휴대폰번호가 저장되었습니다', 'success');
		alarmAlert.value?.close();
	} else {
		console.error('알림 API 호출 실패');
	}
};

/** 알림 스위치 토글 처리 공통 함수 */
const handleCheckPhone = (value: boolean) => {
	if (!userInfo.value?.phone && value) {
		// 전화번호가 없는 경우 알림 팝업 표시
		alarmAlert.value?.open();
	} else {
		updateAlarmDataYN();
	}
};

/** 전체 알림 데이터 초기화 */
watch(
	() => convertAlarmData.value,
	() => {
		if (isInitialLoading.value) return;

		allSwitch.value = calculateAllSwitch();
		pushSwitch.value = calculatePushSwitch();
		convertAlarmData.value.mrktYn = calculateMrktYn();
		updateAlarmDataYN();
	},
	{ deep: true },
);

onMounted(async () => {
	isInitialLoading.value = true;

	await mypageStore.getAlarmData();

	if (alarmData.value) {
		// 앱이 아닌 경우 appAlarmYn은 항상 false
		if (!isWebView.value) {
			convertAlarmData.value.appAlarmYn = false;
		}

		// 스위치 상태 계산
		allSwitch.value = calculateAllSwitch();
		pushSwitch.value = calculatePushSwitch();
		convertAlarmData.value.mrktYn = calculateMrktYn();
	} else {
		convertAlarmData.value = { ...defaultAlarmState };
		allSwitch.value = false;
		pushSwitch.value = false;
	}

	// 중복 호출 방지
	setTimeout(() => {
		isInitialLoading.value = false;
	}, 0);
});

definePageMeta({
	middleware: 'auth',
});
</script>

<style lang="scss">
.settings-page {
	.content-wrapper {
		.setting-wrapper {
			display: flex;
			padding: var(--spacing-20, 20px);
			margin-top: 40px;
			flex-direction: column;
			justify-content: center;
			align-items: flex-start;
			gap: var(--spacing-16, 16px);
			align-self: stretch;
			border-radius: var(--spacing-12, 12px);
			border: 1px solid var(--color-border-default, #d6d6d6);
			background: var(--color-layer-neutral-01, #fff);
			.setting-list {
				display: flex;
				padding: var(--spacing-4, 4px) var(--spacing-4, 4px) var(--spacing-16, 16px)
					var(--spacing-4, 4px);
				justify-content: space-between;
				align-items: center;
				align-self: stretch;
				&.title {
					border-bottom: 1px solid var(--color-border-subtle, #ebebeb);
				}
				.text-box {
					width: 90%;
					.text {
						font: var(--typo-body-lg-bold);
					}
					.sub-text {
						width: 90%;
						word-break: keep-all;
						font: var(--typo-body-md);
						color: var(--color-text-subtler, #6d6d6d);
					}
				}
			}
			.event-checkbox-box {
				display: flex;
				align-items: center;
				gap: var(--spacing-8, 8px);
				span {
					font: var(--typo-label-md);
					&.disabled {
						color: var(--color-text-disabled, #b8b8b8);
					}
				}
			}
			&:last-of-type {
				margin-top: 12px;
				.setting-list {
					padding-bottom: 0;
				}
			}
		}
	}
	// 모바일 화면
	&.mobile {
		padding: 0 16px 24px 16px;
		gap: var(--spacing-32, 32px);
		align-self: stretch;
		.content-wrapper {
			.setting-wrapper {
				&:first-of-type {
					margin-top: 0 !important;
				}
			}
		}
		.event-checkbox-box {
			display: unset !important;
		}
	}
}
</style>
