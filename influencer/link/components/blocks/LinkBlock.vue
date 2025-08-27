<template>
	<div class="link-block-comp">
		<div class="link-block-wrapper">
			<!-- s: 스타일 -->
			<div class="block-style-box">
				<div class="title require">스타일</div>
				<ul class="style-box">
					<li
						v-for="style in linkStyleList"
						:key="style.value"
						:class="{ active: style.value === editableBlock.linkStyle }"
						class="style-item"
						@click="editableBlock.linkStyle = style.value"
					>
						<img v-if="style.imgUrl" :src="style.imgUrl" alt="링크 스타일" />
						<div class="item-text">{{ style.text }}</div>
					</li>
				</ul>
			</div>
			<!-- e: 스타일 -->

			<!-- s: 이미지 -->
			<div v-if="editableBlock.linkStyle !== '03'" class="block-style-box">
				<div class="title require">이미지</div>
				<ImageUpload
					v-model:image-list="imageList"
					:initial-preview="imagePreview"
					:max-files="1"
					:max-size="100"
					accept=".jpg, .jpeg, .png, .heic, .heif"
				/>
				<p v-if="linkStore.getError(`LINK-${props.block.sortOrd}-image`)" class="error-msg">
					{{ linkStore.getError(`LINK-${props.block.sortOrd}-image`) }}
				</p>
			</div>
			<!-- e: 이미지 -->

			<!-- s: 링크 제목 -->
			<div class="block-style-box">
				<div class="title require">링크 제목</div>
				<BaseInput
					v-model:input-data="editableBlock.titl"
					placeholder="링크의 제목을 입력하세요"
					show-length
					:max-length="100"
					:error-message="linkStore.getError(`LINK-${props.block.sortOrd}-titl`)"
					@blur="linkStore.blurValidation(editableBlock, 'titl')"
					@input="editableBlock.titl = $event"
				/>
			</div>
			<!-- e: 링크 제목 -->

			<!-- s: 이동 URL -->
			<div class="block-style-box">
				<div class="title require">이동 URL</div>
				<BaseInput
					v-model:input-data="editableBlock.moveUrl"
					placeholder="https:// 이동 URL을 입력하세요"
					:error-message="linkStore.getError(`LINK-${props.block.sortOrd}-moveUrl`)"
					is-delete
					@blur="linkStore.blurValidation(editableBlock, 'moveUrl')"
					@input="editableBlock.moveUrl = $event"
				/>
			</div>
			<!-- e: 이동 URL -->
		</div>
	</div>
</template>

<script setup lang="ts">
import ImageUpload from '~/components/ImageUpload.vue';
import BaseInput from '~/components/common/BaseInput.vue';
import { formatBytes } from '~/utils/file';

const linkStore = useLinkStore();

const props = defineProps({
	block: {
		type: Object,
		required: true,
	},
});
interface InitialPreview {
	url: string;
	name: string;
	size: string;
}
const editableBlock = props.block;
const imagePreview = ref<InitialPreview | null>(null); // 이미지 미리보기 목록
const imageList = ref<File[]>([]);

/** 링크 스타일 */
const linkStyleList = ref([
	{
		imgUrl: '/images/png/link/link-img-1.png',
		value: '01',
		text: '가로 텍스트+이미지형',
	},
	{
		imgUrl: '/images/png/link/link-img-2.png',
		value: '02',
		text: '세로 텍스트+이미지형',
	},
	{
		imgUrl: '/images/png/link/link-img-3.png',
		value: '03',
		text: '텍스트형',
	},
]);

/** 이미지 변경 감지 → 스토어에 등록 */
watch(
	imageList,
	newVal => {
		const fileKey = props.block.sortOrd;
		if (!fileKey) return;
		if (newVal.length > 0 && newVal[0] instanceof File) {
			// 새 파일이 있으면 스토어에 등록
			const file = newVal[0];
			editableBlock.imgUrl = URL.createObjectURL(file);
			linkStore.addBlockImage(newVal[0], fileKey);
		} else {
			// 파일이 제거되면 스토어에서도 제거
			editableBlock.imgUrl = null;
			linkStore.removeBlockImage(fileKey);
		}
	},
	{ deep: true },
);

/** api 조회시 이미지 미리보기 */
watch(
	() => props.block?.imgUrl,
	newVal => {
		if (newVal) {
			imagePreview.value = {
				url: newVal,
				name: props.block?.imgNm || imageList.value[0]?.name,
				size: props.block?.imgSize || formatBytes(imageList.value[0]?.size),
			};
		}
	},
	{ immediate: true },
);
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
					cursor: pointer;
					box-sizing: border-box;
					transition: 0.3s;
					height: 140px;
					@media (max-width: 1280px) {
						text-align: center;
					}
					img {
						width: 100%;
						margin-top: 10px;
						@media (max-width: 1280px) {
							width: 190px;
						}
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
						@media (max-width: 1280px) {
							box-shadow:
								0 4px 8px 0 rgba(0, 0, 0, 0.04),
								0 4px 6px 0 rgba(0, 0, 0, 0.08);
						}
					}
				}
			}
		}
	}
}
</style>
