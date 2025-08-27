<template>
	<div class="link-intro-page">
		<!-- 처음 생성 -->
		<div class="link-edit-wrapper">
			<div class="link">link.rroundclub.com/</div>
			<div class="input-edit-box">
				<div class="label">ID</div>
				<BaseInput v-model:input-data="linkId" class="input" />
			</div>
			<BaseButton label="+무료로 링크 만들기" type="cta" size="md" />
		</div>
		<!-- 기존 링크 가져오기 -->
		<div class="link-edit-wrapper">
			<div class="input-edit-box">
				<BaseInput v-model:input-data="linkId" class="input" />
			</div>
			<BaseButton label="+무료로 링크 만들기" type="cta" size="md" />
		</div>
	</div>
</template>

<script setup lang="ts">
import BaseInput from '~/components/common/BaseInput.vue';
import BaseButton from '~/components/common/BaseButton.vue';

const linkStore = useLinkStore();
const { linkId } = storeToRefs(useLinkStore());
</script>

<style scoped lang="scss">
.link-intro-page {
	.link-edit-wrapper {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin: 80px 0 100px;
		width: 500px;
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
}
</style>
