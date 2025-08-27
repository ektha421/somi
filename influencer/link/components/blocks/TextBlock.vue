<template>
	<div class="link-block-comp">
		<div class="link-block-wrapper">
			<!-- s: 텍스트 -->
			<div class="block-style-box">
				<div class="title require">텍스트</div>
				<BaseInput
					v-model:input-data="editableBlock.text"
					placeholder="나누고 싶은 이야기를 적어보세요"
					type="textarea"
					show-length
					:max-length="100"
					textarea-rows="4"
					height="120px"
					is-auto-resize
					:error-message="linkStore.getError(`TEXT-${props.block.sortOrd}-text`)"
					@blur="linkStore.blurValidation(editableBlock, 'text')"
					@input="editableBlock.text = $event"
				/>
			</div>
			<!-- e: 텍스트 -->

			<!-- s: 정렬 -->
			<div class="block-style-box">
				<div class="title require">정렬</div>
				<ul class="style-box">
					<li
						v-for="style in alignStyleList"
						:key="style.value"
						:class="{ active: style.value === editableBlock.textAlign }"
						class="style-item"
						@click="editableBlock.textAlign = style.value"
					>
						<div v-if="style.value === 'L'" class="align-box left">
							<img v-if="style.imgUrl" :src="style.imgUrl" alt="정렬 스타일" />
							<div class="item-text">{{ style.text }}</div>
						</div>
						<div v-if="style.value === 'C'" class="align-box">
							<img v-if="style.imgUrl" :src="style.imgUrl" alt="정렬 스타일" />
							<div class="item-text">{{ style.text }}</div>
						</div>
						<div v-if="style.value === 'R'" class="align-box right">
							<div class="item-text">{{ style.text }}</div>
							<img v-if="style.imgUrl" :src="style.imgUrl" alt="정렬 스타일" />
						</div>
					</li>
				</ul>
			</div>
			<!-- e: 정렬 -->
		</div>
	</div>
</template>

<script setup lang="ts">
import BaseInput from '~/components/common/BaseInput.vue';
const linkStore = useLinkStore();

const props = defineProps({
	block: {
		type: Object,
		required: true,
	},
});
const editableBlock = props.block;

/** 링크 스타일 */
const alignStyleList = ref([
	{
		imgUrl: '/images/svg/link/align-left.svg',
		value: 'L',
		text: '왼쪽 정렬',
	},
	{
		imgUrl: '/images/svg/link/align-center.svg',
		value: 'C',
		text: '가운데 정렬',
	},
	{
		imgUrl: '/images/svg/link/align-right.svg',
		value: 'R',
		text: '오른쪽 정렬',
	},
]);

onMounted(() => {});
</script>

<style lang="scss" scoped>
.link-block-comp {
	.error-msg {
		margin-left: 5px;
		margin-top: 6px;
		font: var(--typo-caption-md-default);
		color: var(--color-support-error, #f83b3b);
	}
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
				@media (max-width: 1280px) {
					flex-direction: column;
					gap: 8px;
				}
				.style-item {
					position: relative;
					width: 100%;
					border-radius: var(--borderRadius-md, 12px);
					border: 1px solid var(--color-border-subtle, #ebebeb);
					background: var(--color-layer-neutral-01, #fff);
					padding: 16px;
					cursor: pointer;
					box-sizing: border-box;
					transition: 0.3s;
					&:hover,
					&.active {
						border-radius: 12px;
						border: 1px solid var(--color-border-bolder, #262626);
						background: var(--color-layer-neutral-01, #fff);
						box-shadow:
							0px 6px 10px 0px rgba(0, 0, 0, 0.08),
							0px 10px 24px 0px rgba(0, 0, 0, 0.1);
						@media (max-width: 1280px) {
							box-shadow:
								0 4px 8px 0 rgba(0, 0, 0, 0.04),
								0 4px 6px 0 rgba(0, 0, 0, 0.08);
						}
						.item-text {
							font: var(--typo-body-md-bold) !important;
						}
					}
					img {
						width: 20px;
					}
					.align-box {
						display: flex;
						align-items: center;
						justify-content: center;
						&.left {
							justify-content: flex-start;
						}
						&.right {
							justify-content: flex-end;
							img {
								margin-left: 4px;
							}
						}
						.item-text {
							text-align: center;
							margin-left: 4px;
							font: var(--typo-body-md);
							color: var(--color-text-default, #111);
						}
					}
				}
			}
		}
	}
}
</style>
