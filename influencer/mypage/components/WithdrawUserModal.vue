<template>
	<div class="withdraw-user-modal">
		<BaseModal ref="modal" size="sm" @close="resetForm">
			<template #body>
				<div class="withdraw-user-wrapper">
					<div class="content-wrapper">
						<div class="text-box">
							<div class="title">
								{{ selectedProfile?.snsType === 'INSTG' ? '@' : null }}{{ nickName }}님<br />
								정말 라운드클럽을 더이상<br class="br-mo" />
								이용하지 않으실 건가요? 🥹
							</div>
							<div class="sub-text">
								라운드클럽을 떠나시면, 지금까지 쌓아오신 성과와 맞춤형 플랜이 모두 사라지고,
								<br class="br-pc" />더 이상 인플루언서로서 성장하고 수익을 창출할 수 있는 기회를
								지원받을 수 없어요.<br class="br-pc" />
								떠나시기 전, 아래의 내용을 꼭 확인해 주세요.
							</div>
						</div>
						<p class="check-text"><span class="require"></span> 필수사항을 모두 체크해주세요.</p>
						<div ref="checkRef" class="check-wrapper checkOption1" tabindex="-1">
							<div class="label require">탈퇴 전 동의 사항</div>
							<BaseCheckbox
								v-for="item in checkOptions1"
								:id="item.id"
								:key="item.id"
								v-model:checkbox-data="checkList1"
								:label="item.label"
								:value="item.value"
								:is-require="item.isRequire"
							/>
						</div>

						<div class="check-wrapper checkOption2">
							<div class="title">
								소중한 의견을 남겨주시면, 더 나은 서비스를 제공하기 위해 적극적으로 개선하고
								반영하겠습니다. <span>(중복 선택 가능)</span>
							</div>
							<div class="label require">탈퇴 사유</div>
							<BaseCheckbox
								v-for="item in checkOptions2"
								:id="item.id"
								:key="item.id"
								v-model:checkbox-data="checkList2"
								:label="item.label"
								:value="item.value"
								:is-require="item.isRequire"
							/>
							<BaseInput
								v-model:input-data="rmk"
								type="textarea"
								textarea-rows="10"
								:max-length="100"
								placeholder="명확한 사유를 기재해주세요. (최대 100자 입력)"
							/>
						</div>

						<div class="msg-box">
							그동안 라운드클럽을 이용해주셔서<br class="br-mo" />
							진심으로 감사드립니다.<br class="br-pc" /><br class="br-mo" />
							언제든지 다시 찾아오실 수 있도록<br class="br-mo" />
							계속해서 발전해 나가겠습니다.
						</div>
					</div>
					<div class="btn-wrapper">
						<BaseButton
							size="md"
							type="cta"
							class="btn"
							label="계속 머무르기"
							@click="closeModal"
						/>
						<BaseButton
							class="btn"
							type="link"
							size="md"
							label="라운드클럽 떠나기"
							:disabled="!isValidChk"
							@click="handleWithdrawUser"
						/>
					</div>
				</div>
			</template>
			<template #footer> </template>
		</BaseModal>

		<!-- s: 탈퇴 완료 팝업 -->
		<BaseAlertDialog
			ref="withdrawUserAlert"
			message="탈퇴가 완료되었습니다.<br/> 그동안 라운드클럽을 이용해주셔서<br/> 진심으로 감사드립니다."
			:buttons="[
				{
					label: '확인',
					type: 'cta',
					onClick: completeWithdrawUser,
				},
			]"
		/>
		<!-- e: 탈퇴 완료 팝업 -->
	</div>
</template>

<script setup lang="ts">
import BaseInput from '~/components/common/BaseInput.vue';
import BaseModal from '~/components/common/BaseModal.vue';
import BaseButton from '~/components/common/BaseButton.vue';
import BaseCheckbox from '~/components/common/BaseCheckbox.vue';
import BaseAlertDialog from '~/components/common/BaseAlertDialog.vue';
import { storeToRefs } from 'pinia';

const loginStore = useLoginStore();
const mypageStore = useMypageStore();
const { nickName } = storeToRefs(mypageStore);
const { isWebView } = storeToRefs(useGlobalStore());
const { commonCodeList } = storeToRefs(useCommonCodeStore());
const { selectedProfile } = storeToRefs(useMainStore());

const checkRef = ref<HTMLElement | null>(null); // 체크박스 DOM

/**
 * 탈퇴 전 필수 체크값을 체크해야 탈퇴 버튼 활성화
 */
const modal = ref<InstanceType<typeof BaseModal> | null>(null); // 탈퇴 모달
const withdrawUserAlert = ref<InstanceType<typeof BaseAlertDialog> | null>(null); // 탈퇴 완료 얼럿
const rmk = ref<string>(''); // 비고
// 기타 사유(99번) 선택 여부 확인
const isOtherReasonSelected = computed(() => {
	return checkList2.value.includes('99');
});
// 유효성 검사 조건 수정
const isValidChk = computed(() => {
	// 기본 조건: 필수 체크박스 모두 선택 && 탈퇴 사유 1개 이상 선택
	const basicCondition =
		checkList1.value.length === checkOptions1.value.length && checkList2.value.length > 0;

	// 기타 사유가 선택된 경우 rmk가 100자 이상인지 확인
	if (isOtherReasonSelected.value) {
		return basicCondition && rmk.value.length >= 1;
	}

	// 기타 사유가 선택되지 않은 경우 기본 조건만 확인
	return basicCondition;
});

/** 탈퇴 전 확인사항(필수체크) */
const checkList1 = ref<string[]>([]);
const checkOptions1 = ref<CheckboxOption[]>([
	{
		id: 'check_1',
		label: '지금 탈퇴하면, 그동안 쌓아온 미션 달성 기록이 모두 사라집니다.',
		value: '0',
		isRequire: '',
	},
	{
		id: 'check_2',
		label: '내 계정을 더 성장시키고, 수익화로 이어줄 맞춤 플랜도 더 이상 받을 수 없어요.',
		value: '1',
		isRequire: '',
	},
	{
		id: 'check_3',
		label: '매일 업데이트되는 돈 되는 수익화 정보와 기회를 놓치게 됩니다.',
		value: '2',
		isRequire: '',
	},
	{
		id: 'check_4',
		label: '커뮤니티에 작성한 글은 직접 삭제하지 않으면 계속 노출될 수 있어요.',
		value: '3',
		isRequire: '',
	},
]);

/** 탈퇴 이유(필수체크) */
const checkList2 = ref<string[]>([]);
const checkOptions2: ComputedRef<CheckboxOption[]> = computed(() => {
	const quitReasonList = commonCodeList.value?.find(item => item.codeType === 'quitResn');

	if (!quitReasonList || !Array.isArray(quitReasonList.codeListDto)) return [];

	return quitReasonList.codeListDto.map(item => ({
		id: item.codeSubCd,
		label: item.codeSubNm,
		value: item.codeSubCd,
		isRequire: '',
	}));
});

/** 회원탈퇴 */
const handleWithdrawUser = async () => {
	if (!isValidChk.value) {
		checkRef.value?.focus();
		return;
	}
	const success = await mypageStore.postWithdrawUser(checkList2.value, rmk.value);

	if (success) {
		modal.value?.closeModal(true);
		withdrawUserAlert.value?.open();
	}
};

/** 탈퇴 완료 팝업 확인 클릭시 */
const completeWithdrawUser = () => {
	withdrawUserAlert.value?.close();
	if (isWebView.value) {
		loginStore.logout();
		const message = {
			ActionCode: 'RRC002',
		};
		sendMessage(message);
	} else {
		loginStore.logout();
		navigateTo('/home');
	}
};

/** 폼 초기화 함수 */
const resetForm = () => {
	checkList1.value = [];
	checkList2.value = [];
	rmk.value = '';
	// TODO: 7월 14일 앱 업데이트 이후 적용
	if (isWebView.value) {
		setTimeout(() => {
			sendMessage({
				ActionCode: 'RRC007',
			});
		}, 300);
	}
};

/** === 모달 === */
// 모달열기
const openModal = async () => {
	// missionType이 전달되면 업데이트
	await modal.value?.openModal({
		title: '회원탈퇴',
		hasIcon: true,
	});
};

const closeModal = () => {
	modal.value?.closeModal(true);
	resetForm();
};

defineExpose({ openModal });
</script>

<style lang="scss" scoped>
.withdraw-user-wrapper {
	.require {
		&::after {
			content: '*';
			color: #f00;
			font: var(--typo-body-lg);
		}
	}
	.content-wrapper {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--spacing-24, 24px);
		align-self: stretch;
		width: 100%;
		.text-box {
			.title {
				font: var(--typo-title-lg-bold);
				margin-bottom: 12px;
			}
			.sub-text {
				font: var(--typo-body-md);
				color: var(--color-text-subtler, #6d6d6d);
			}
		}
		.check-text {
			color: var(--color-text-default, #111);
			font: var(--typo-body-md-bold);
		}
		.check-wrapper {
			.label {
				font: var(--typo-label-md-bold);
				margin-bottom: 4px;
			}
			&.checkOption2 {
				display: flex;
				padding: var(--spacing-24, 24px);
				flex-direction: column;
				justify-content: center;
				align-items: flex-start;
				align-self: stretch;
				border-radius: var(--borderRadius-md, 12px);
				background: var(--color-layer-neutral-03, #f2f2f2);
				.title {
					font: var(--typo-title-md-bold);
					margin-bottom: 20px;
					span {
						font: var(--typo-body-md);
						color: var(--color-text-subtle, #454545);
					}
				}
			}
		}
		.msg-box {
			display: flex;
			padding: var(--spacing-24, 24px) 0px;
			flex-direction: column;
			justify-content: center;
			align-items: center;
			gap: var(--spacing-8, 8px);
			align-self: stretch;
			border-radius: var(--borderRadius-md, 12px);
			background: var(--color-layer-neutral-02, #fafafa);
			text-align: center;
			font: var(--typo-body-md);
		}
	}
}

.btn-wrapper {
	width: 100%;
	padding: 16px 24px 40px;
	box-sizing: border-box;
	@media (max-width: 768px) {
		padding: 16px 0 24px;
	}
	.btn {
		width: 100%;
		text-align: center;
		&:first-of-type {
			margin-bottom: 16px;
		}
	}
}
</style>
