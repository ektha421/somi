<template>
	<div class="popup-content-wrapper">
		<div class="channel-list-wrapper">
			<div v-for="channel in uploadChannels" :key="channel.snsAcntId" class="list-item">
				<svgo-instagram v-if="channel.snsType === 'INSTG'" filled class="sns-icon" />
				<svgo-youtube v-if="channel.snsType === 'YTB'" filled class="sns-icon" />
				<span class="channel-id">@{{ channel.snsAcntId }} </span>
				<div class="checkbox-wrapper">
					<BaseCheckbox
						:id="channel.snsAcntId"
						:key="channel.snsAcntSeq"
						ref="snsCheckBox"
						v-model:checkbox-data="localCheckedList"
						:value="channel"
						:disabled="channel.snsType === 'YTB' && mediaType === 'IMG'"
					/>
				</div>
			</div>
		</div>

		<div class="divider"></div>
		<div class="account-add-action-wrapper">
			<svgo-link-outlined filled class="icon" />
			<span class="action-title">계정 추가 연동하기</span>
		</div>
		<div class="popup-btn-wrapper">
			<BaseButton type="cta" size="md" label="확인" width="100%" @click="onClickAddChannel" />
		</div>
	</div>
</template>

<script setup lang="ts">
import BaseCheckbox from '~/components/common/BaseCheckbox.vue';
import BaseButton from '~/components/common/BaseButton.vue';

const emit = defineEmits(['confirm']);

const { mySnsList } = storeToRefs(useMypageStore());
const { checkedList } = storeToRefs(useMultiSnsStore());
const uploadChannels: ComputedRef<MySnsListData[]> = computed(() => {
	return mySnsList.value.filter(item => item.snsType === 'INSTG' || item.snsType === 'YTB');
});
const localCheckedList: Ref<MySnsListData[]> = ref([]);
const mediaType: Ref<string> = ref('');
const snsCheckBox = ref();

/**
 * 채널 추가 후 확인버튼 클릭
 */
const onClickAddChannel = () => {
	emit('confirm', localCheckedList.value);
};

onMounted(() => {
	localCheckedList.value = [...checkedList.value];
});
</script>

<style lang="scss" scoped>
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
	.divider {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		align-self: stretch;
		width: 100%;
		height: 1px;
		background: var(--color-border-subtle, #ebebeb);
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
</style>
