<template>
	<div class="link-block-comp">
		<div class="link-block-wrapper">
			<!-- s: 영상 URL -->
			<div class="block-style-box">
				<div class="title require">영상 URL</div>
				<BaseInput
					v-model:input-data="editableBlock.videoUrl"
					placeholder="공유를 원하는 영상의 주소를 입력하세요 (유튜브, 틱톡 등)"
					:error-message="linkStore.getError(`VIDEO-${props.block.sortOrd}-videoUrl`)"
					is-delete
					@blur="linkStore.blurValidation(editableBlock, 'videoUrl')"
					@input="editableBlock.videoUrl = $event"
				/>
				<p v-if="isMobile" class="notice-text">
					공유를 원하는 영상의 주소를 입력하세요 (유튜브, 틱톡 등)
				</p>
			</div>
			<!-- e: 영상 URL -->
		</div>
	</div>
</template>

<script setup lang="ts">
import BaseInput from '~/components/common/BaseInput.vue';
const linkStore = useLinkStore();
const { isMobile } = useGlobalStore();

const props = defineProps({
	block: {
		type: Object,
		required: true,
	},
});
const editableBlock = props.block;

onMounted(() => {});
</script>

<style lang="scss" scoped>
.link-block-comp {
	.title {
		font: var(--typo-label-md-bold);
		margin-bottom: 8px;
		&.require {
			&::after {
				content: '*';
				color: var(--color-support-error, #f83b3b);
				margin-left: 2px;
			}
		}
	}
	.link-block-wrapper {
		display: flex;
		flex-direction: column;
		gap: 24px;
		.block-style-box {
			.selectore-box {
				border-radius: var(--borderRadius-md, 12px);
				background: var(--color-layer-neutral-03, #f2f2f2);
				padding: 16px;
			}
			.style-box {
				display: flex;
				flex-wrap: nowrap;
				gap: 16px;
				.style-item {
					position: relative;
					width: 100%;
					border-radius: var(--borderRadius-md, 12px);
					border: 1px solid var(--color-border-subtle, #ebebeb);
					background: var(--color-layer-neutral-01, #fff);
					cursor: pointer;
					box-sizing: border-box;
					transition: 0.3s;
					height: 140px;
					img {
						width: 100%;
						margin-top: 10px;
					}
					.item-text {
						position: absolute;
						bottom: 8px;
						width: 100%;
						text-align: center;
						font: var(--typo-body-md);
						color: var(--color-text-default, #111);
					}
					&:hover,
					&.active {
						border-radius: 12px;
						border: 1px solid var(--color-border-bolder, #262626);
						background: var(--color-layer-neutral-01, #fff);
						box-shadow:
							0px 6px 10px 0px rgba(0, 0, 0, 0.08),
							0px 10px 24px 0px rgba(0, 0, 0, 0.1);
					}
				}
			}
			.notice-text {
				margin-top: 4px;
				font: var(--typo-caption-md-default);
				color: var(--color-text-subtle, #454545);
			}
		}
	}
}
</style>
