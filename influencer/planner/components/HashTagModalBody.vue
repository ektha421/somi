<template>
	<div class="hashtag-modal-body">
		<div class="instruction-wrapper">
			<span class="hashtag-instruction"
				>해시태그는 콘텐츠 업로드 시 내용에 반영되며,<br />
				유튜브의 경우 '태그' 에도 동시에 적용돼요</span
			>
		</div>
		<div class="form-item">
			<BaseInput
				v-model:input-data="hashTags"
				placeholder="콤마로 키워드를 구분하세요"
				:disabled="!checkedList.length"
			>
			</BaseInput>
			<div class="hashtag-wrapper">
				<BaseTag
					v-for="(tagItem, idx) in tempHashTagList"
					:key="tagItem"
					color="dark"
					:label="`${tagItem}`"
					@click-icon="onDeleteItem(idx)"
				>
					<template #icon>
						<svgo-close-outlined />
					</template>
				</BaseTag>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import BaseInput from '~/components/common/BaseInput.vue';
import BaseTag from '~/components/common/BaseTag.vue';

const { tempHashTagList, checkedList, hashTagList } = storeToRefs(useMultiSnsStore());

/** 해시태그 삭제 */
const onDeleteItem = (idx: number): void => {
	tempHashTagList.value.splice(idx, 1);
};
const hashTags: Ref<string> = ref('');

/** 해시태그 입력 후 콤마 입력 시 */
watch(
	() => hashTags.value,
	val => {
		if (val.includes(',')) {
			tempHashTagList.value.push('#' + val.replace(',', ''));
			hashTags.value = '';
		}
	},
);

onMounted(() => {
	tempHashTagList.value = [...hashTagList.value];
});
</script>

<style lang="scss" scoped>
.hashtag-modal-body {
	display: flex;
	padding: var(--spacing-24, 24px) 0;
	flex-direction: column;
	align-items: flex-start;
	gap: var(--spacing-24, 24px);
	flex: 1 0 0;
	align-self: stretch;
	.instruction-wrapper {
		display: flex;
		justify-content: center;
		align-self: stretch;
		.hashtag-instruction {
			color: var(--color-text-default, #111);
			text-align: center;
			font: var(--typo-body-md);
		}
	}
	.form-item {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--spacing-8, 8px);
		align-self: stretch;

		.hashtag-wrapper {
			display: flex;
			align-items: flex-start;
			align-content: flex-start;
			gap: 8px var(--spacing-8, 8px);
			flex-wrap: wrap;
		}
	}
}
</style>
