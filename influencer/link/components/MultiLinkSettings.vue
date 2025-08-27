<template>
	<div class="link-settings-comp">
		<BaseTabs v-model:active-tab="settingTab" :tab-data="tabs" @tab-attempt="handleTabAttempt" />
		<BaseButton
			v-if="isMobile"
			class="btn-save"
			type="cta"
			size="sm"
			label="저장"
			:disabled="!isDirty"
			@click="handleApply"
		/>
		<div class="settings-wrapper">
			<SettingProfile v-if="activeTab === 'profile'" />
			<SettingBlock v-if="activeTab === 'block'" />
			<SettingDesign v-if="activeTab === 'design'" />
		</div>
		<BaseAlertDialog
			ref="saveAlertRef"
			message="링크에 적용되지 않은 수정사항이 있어요"
			:buttons="[
				{
					label: '그냥 이동하기',
					type: 'outlined',
					onClick: handleCancel,
				},
				{
					label: '저장하기',
					type: 'cta',
					onClick: handleApply,
				},
			]"
			@dim-click="handleCancel"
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
	</div>
</template>

<script setup lang="ts">
import BaseAlertDialog from '~/components/common/BaseAlertDialog.vue';
import BaseButton from '~/components/common/BaseButton.vue';
import BaseTabs from '~/components/common/BaseTabs.vue';
import SettingProfile from './SettingProfile.vue';
import SettingBlock from './SettingBlock.vue';
import SettingDesign from './SettingDesign.vue';

import { storeToRefs } from 'pinia';
const { isMobile } = storeToRefs(useGlobalStore());
const { activeTab, isDirty } = storeToRefs(useLinkStore());
const linkStore = useLinkStore();

const saveAlertRef = ref<InstanceType<typeof BaseAlertDialog> | null>(null); // 얼럿 다이얼로그 ref
const tabs = [
	{ label: '프로필', value: 'profile' },
	{ label: '링크 블록', value: 'block' },
	{ label: '디자인', value: 'design' },
];
const settingTab = ref('profile');
const previousTab = ref('profile');
const pendingTab = ref('');
const confirmAlertRef = ref<InstanceType<typeof BaseAlertDialog> | null>(null); // 기본 확인용 얼럿 ref
const alertText = ref<string>(''); // 얼럿 메세지

/** 탭 클릭시 */
const handleTabAttempt = (next: string) => {
	if (next === settingTab.value) return;

	if (isDirty.value) {
		pendingTab.value = next;
		settingTab.value = previousTab.value; // 원래 탭으로 다시 세팅 (rollback)
		saveAlertRef.value?.open();
	} else {
		activeTab.value = next;
		settingTab.value = next;
		previousTab.value = next;
	}
};

/** 적용하기 */
const handleApply = async () => {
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
	activeTab.value = pendingTab.value;
	settingTab.value = pendingTab.value;
	previousTab.value = pendingTab.value;
	pendingTab.value = '';
};

/** 저장하지 않고 이동하기 */
const handleCancel = () => {
	saveAlertRef.value?.close();
	isDirty.value = false;
	activeTab.value = pendingTab.value;
	settingTab.value = pendingTab.value;
	previousTab.value = pendingTab.value;
	pendingTab.value = '';
	linkStore.getProfileDesign();
	linkStore.getBlockList();
};
</script>

<style lang="scss" scoped>
.link-settings-comp {
	position: relative;
	width: 650px;
	@media (max-width: 1280px) {
		width: 100%;
	}
	.settings-wrapper {
		margin-top: 32px;
	}
	.btn-save {
		position: absolute;
		right: 0;
		top: 0;
	}
}
</style>
