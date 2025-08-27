<template>
	<div class="link-settings-page">
		<div class="link-title-wrapper">
			<PageTitle
				title="라운드클럽 링크 설정"
				sub-title="하나의 페이지에서 내 SNS를 서로 연결하고, 나를 브랜딩 하세요"
			/>
			<div class="input-box">
				<input type="text" :value="`link.rroundclub.com/${profileData.link}`" readonly />
				<div class="btn-box">
					<BaseButton type="icon" size="xs" class="btn-icon" @click="linkCopy">
						<template #icon> <img src="/images/svg/icon-copy.svg" alt="복사" /></template
					></BaseButton>
					<BaseButton type="icon" size="xs" class="btn-icon" @click="openLinkEdit">
						<template #icon> <img src="/images/svg/link/icon-edit.svg" alt="수정" /></template
					></BaseButton>
				</div>
			</div>
		</div>
		<div class="settings-wrapper">
			<MultiLinkPreview v-if="!isMobile" />
			<MultiLinkSettings />
		</div>
		<BaseAlertDialog
			ref="saveAlertRef"
			message="링크에 적용되지 않은 수정사항이 있어요"
			:buttons="[
				{
					label: '그냥 이동하기',
					type: 'outlined',
					onClick: onClickCancel,
				},
				{
					label: '저장하기',
					type: 'cta',
					onClick: onClickSave,
				},
			]"
			@dim-click="onClickCancel"
		/>

		<BaseAlertDialog
			ref="confirmAlertRef"
			:message="alertText"
			:buttons="[
				{
					label: '확인',
					type: 'cta',
					onClick: () => confirmAlertRef?.close(),
				},
			]"
			@dim-click="confirmAlertRef?.close()"
		/>

		<!-- s: 모바일 플로팅 버튼 -->
		<BaseButton
			v-if="isMobile"
			type="floating"
			size="lg"
			class="floating-button"
			@click="previewModal?.openModal()"
		>
			<template #icon> <img src="/images/svg/link/icon-preview.svg" alt="미리보기" /></template
		></BaseButton>
		<!-- e: 모바일 플로팅 버튼 -->

		<!-- s: 모바일 미리보기 모달 -->
		<MultiLinkPreviewModal ref="previewModal" />
		<!-- e: 모바일 미리보기 모달 -->

		<!-- s: 링크 아이디 변경 모달 -->
		<BaseModal ref="linkEditModal" size="sm">
			<template #body>
				<div class="link-edit-wrapper">
					<div class="link">link.rroundclub.com/</div>
					<div class="input-edit-box">
						<div class="label">ID</div>
						<BaseInput v-model:input-data="linkId" class="input" />
					</div>
				</div>
				<div class="notice-box">
					링크를 변경한 후에는<br />
					이전 링크로는 접속할 수 없으니 주의하세요!
				</div>
			</template>
		</BaseModal>
		<!-- e: 링크 아이디 변경 모달 -->
	</div>
</template>

<script setup lang="ts">
import BaseButton from '~/components/common/BaseButton.vue';
import BaseModal from '~/components/common/BaseModal.vue';
import BaseInput from '~/components/common/BaseInput.vue';
import BaseAlertDialog from '~/components/common/BaseAlertDialog.vue';
import MultiLinkPreview from './components/MultiLinkPreview.vue';
import MultiLinkSettings from './components/MultiLinkSettings.vue';
import MultiLinkPreviewModal from './components/MultiLinkPreviewModal.vue';

const linkStore = useLinkStore();
const router = useRouter();
const { isMobile } = storeToRefs(useGlobalStore());
const { activeTab, isDirty, profileData, linkId } = storeToRefs(useLinkStore());

let nextRoute: any = null; // 이동할 라우트 저장
const saveAlertRef = ref<InstanceType<typeof BaseAlertDialog> | null>(null); // 얼럿 다이얼로그 ref
const confirmAlertRef = ref<InstanceType<typeof BaseAlertDialog> | null>(null); // 기본 확인용 얼럿 ref
const previewModal = ref<InstanceType<typeof MultiLinkPreviewModal> | null>(null); // 모바일 미리보기 모달 ref
const linkEditModal = ref<InstanceType<typeof BaseModal> | null>(null); // 링크 아이디 변경 모달 ref
const alertText = ref<string>(''); // 얼럿 메세지

/** 링크 복사 */
const linkCopy = () => {};

/** 링크 변경 */
const openLinkEdit = async () => {
	linkId.value = profileData.value.link;
	const result = await linkEditModal.value?.openModal({
		title: '라운드클럽 링크',
		confirmText: '링크 변경하기',
		hasIcon: true,
	});

	if (result) {
		linkStore.updateLinkId(linkId.value);
	}
};

/** 적용하기 */
const onClickSave = async () => {
	const hasError = linkStore.validateTab(activeTab.value);
	if (hasError) {
		return;
	}

	if (activeTab.value === 'profile') {
		// 프로필 저장
		const { ok, message } = await linkStore.updateMultiProfile();
		if (ok) {
			alertText.value = message;
		} else {
			alertText.value = message;
		}
		confirmAlertRef.value?.open();
	} else if (activeTab.value === 'block') {
		// 링크 블럭 저장
		const { ok, message } = await linkStore.updateMultiLinkBlocks();
		if (ok) {
			alertText.value = message;
		} else {
			alertText.value = message;
		}
		confirmAlertRef.value?.open();
	} else if (activeTab.value === 'design') {
		// 디자인 저장
		const { ok, message } = await linkStore.updateMultiDesign();
		if (ok) {
			alertText.value = message;
		} else {
			alertText.value = message;
		}
		confirmAlertRef.value?.open();
	}
	saveAlertRef.value?.close();
};

/** 적용하지 않고 이동하기 */
const onClickCancel = () => {
	saveAlertRef.value?.close();
	isDirty.value = false;
	if (nextRoute) {
		linkStore.getProfileDesign();
		linkStore.getBlockList();
		router.push(nextRoute.fullPath);
		nextRoute = null;
	}
};

onMounted(async () => {
	activeTab.value = 'profile'; // 기본 탭 설정

	await Promise.all([
		linkStore.getBlockTypeList(), // 블록 타입 조회
		linkStore.getMultiBgList(), // 추천 배경 조회
		linkStore.getProfileDesign(), // 프로필, 디자인 데이터 조회
		linkStore.getBlockList(), // 링크 블럭 데이터 조회
	]);
});

onBeforeRouteLeave((to, from, next) => {
	if (isDirty.value) {
		nextRoute = to;
		saveAlertRef.value?.open();
		next(false); // 이동 중단
	} else {
		next(); // 그냥 이동
	}
});

definePageMeta({
	middleware: 'auth',
});
</script>

<style lang="scss" scoped>
.link-settings-page {
	width: 100%;
	.link-title-wrapper {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		@media (max-width: 1280px) {
			display: block;
		}
		.input-box {
			display: flex;
			justify-content: space-between;
			width: 400px;
			height: 46px;
			min-width: 120px;
			padding: 0 var(--spacing-16, 16px) 0 var(--spacing-20, 20px);
			align-items: center;
			gap: var(--spacing-4, 4px);
			border-radius: var(--borderRadius-full, 1000px);
			background: var(--color-layer-neutral-03, #f2f2f2);
			@media (max-width: 1280px) {
				box-sizing: border-box;
				width: calc(100% - 32px);
				margin: 0 auto 8px;
			}
			input {
				width: 300px;
				background: transparent;
				border: 0;
				font: var(--typo-body-md-bold);
				color: var(--color-text-accent, #4258ff);
				&:focus {
					outline: none;
				}
			}
			.btn-box {
				display: flex;
				gap: 10px;
			}
		}
	}
	.settings-wrapper {
		display: flex;
		justify-content: center;
		align-items: flex-start;
		gap: 50px;
		align-self: stretch;
		margin-top: 40px;
		@media (max-width: 1280px) {
			display: block;
			width: calc(100% - 32px);
			margin: auto;
		}
	}
	.floating-button {
		position: fixed;
		bottom: calc(82px + var(--app-padding-bottom, 0px));
		right: 16px;
	}
}
.link-edit-wrapper {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin: 80px 0 100px;
	@media (max-width: 1280px) {
		flex-wrap: wrap;
		position: absolute;
		top: 30%;
		justify-content: unset;
	}
	.input-edit-box {
		display: flex;
		gap: 12px;
		align-items: center;
		margin-top: 4px;
	}
	.link {
		font: var(--typo-body-lg);
	}
	.label {
		margin: 0 12px;
		font: var(--typo-body-lg-bold);
		color: var(--color-text-accent, #4258ff);
		@media (max-width: 1280px) {
			margin: 0;
		}
	}
	.input {
		min-width: 300px;
		@media (max-width: 1280px) {
			min-width: 280px;
		}
	}
}
.notice-box {
	display: flex;
	padding: var(--spacing-16, 16px);
	justify-content: center;
	align-items: center;
	gap: 10px;
	align-self: stretch;
	border-radius: var(--borderRadius-md, 12px);
	background: var(--color-support-bg-error, #fff1f1);
	font: var(--typo-body-md);
	color: var(--color-support-error-strong, #c11414);
	text-align: center;
	@media (max-width: 1280px) {
		position: absolute;
		width: calc(100% - 32px);
		box-sizing: border-box;
		bottom: 115px;
	}
}
</style>
