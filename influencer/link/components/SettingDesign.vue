셋팅디자인

<template>
	<div class="setting-dssign-comp">
		<div class="design-wrapper">
			<!-- s: 페이지 배경 -->
			<div class="design-style-box">
				<div class="title require">페이지 배경</div>
				<!-- 배경색 넣기 -->
				<BaseRadio
					id="pageBckgType_1"
					v-model:radio-data="designData.pageBckgType"
					label="배경색 넣기"
					value="COLOR"
					name="pageBckgType"
				/>
				<div v-if="designData.pageBckgType === 'COLOR'" class="selectore-box select-area">
					<ColorSelector
						v-model:selected-color="designData.pageBckgColor"
						:color-list="colorPalette2"
					/>
				</div>

				<!-- 직접 등록하기 -->
				<BaseRadio
					id="pageBckgType_2"
					v-model:radio-data="designData.pageBckgType"
					label="직접 등록하기"
					value="DRCT"
					name="pageBckgType"
				/>
				<div v-if="designData.pageBckgType === 'DRCT'">
					<ImageUpload
						v-model:image-list="pageBckgImg"
						:initial-preview="pageBgPreview"
						:max-files="1"
						:max-size="100"
						accept=".jpg, .jpeg, .png, .heic, .heif"
						class="select-area"
					/>
					<p v-if="linkStore.getError('pageBckgImg')" class="error-msg">
						{{ linkStore.getError('pageBckgImg') }}
					</p>
				</div>
				<!-- 추천 배경에서 선택하기 -->
				<BaseRadio
					id="pageBckgType_3"
					v-model:radio-data="designData.pageBckgType"
					label="라운드클럽 추천 배경에서 선택하기"
					value="RCM"
					name="pageBckgType"
				/>
				<BackgroundSelector
					v-if="designData.pageBckgType === 'RCM'"
					v-model:selected-bg="pageBckgImgSeq"
					:bg-list="pageBckgList"
					class="select-area"
				/>
			</div>
			<!-- e: 페이지 배경 -->

			<!-- s: 프로필 문구 색상 -->
			<div class="design-style-box">
				<div class="title require">프로필 문구 색상</div>
				<ColorSelector v-model:selected-color="designData.wordColor" :color-list="colorPalette3" />
			</div>
			<!-- e: 프로필 문구 색상 -->

			<!-- s: 블록/버튼 스타일 -->
			<div class="design-style-box">
				<div class="title require">블록/버튼 스타일</div>
				<ul class="style-box">
					<li
						v-for="style in blockBtnStyleList"
						:key="style.value"
						:class="{ active: style.value === designData.blockBtnStyle }"
						class="style-item"
						@click="designData.blockBtnStyle = style.value"
					>
						<img :src="style.imgUrl" alt="블록/버튼 스타일" />
					</li>
				</ul>
			</div>
			<!-- e: 블록/버튼 스타일 -->

			<!-- s: 블록 색상 -->
			<div class="design-style-box">
				<div class="title require">블록 색상</div>
				<ColorSelector v-model:selected-color="designData.blockColor" :color-list="colorPalette4" />
			</div>
			<!-- e: 블록 색상 -->

			<!-- s: 블록 문구 색상 -->
			<div class="design-style-box">
				<div class="title require">블록 문구 색상</div>
				<ColorSelector
					v-model:selected-color="designData.blockWordColor"
					:color-list="colorPalette3"
				/>
			</div>
			<!-- e: 블록 문구 색상 -->

			<!-- s: 버튼 색상 -->
			<div class="design-style-box">
				<div class="title require">버튼 색상</div>
				<ColorSelector v-model:selected-color="designData.btnColor" :color-list="colorPalette5" />
			</div>
			<!-- e: 버튼 색상 -->

			<!-- s: 버튼 문구 색상 -->
			<div class="design-style-box">
				<div class="title require">버튼 문구 색상</div>
				<ColorSelector
					v-model:selected-color="designData.btnWordColor"
					:color-list="colorPalette3"
				/>
			</div>
			<!-- e: 버튼 문구 색상 -->

			<!-- s: 선 색상 -->
			<div class="design-style-box">
				<div class="title require">선 색상</div>
				<ColorSelector v-model:selected-color="designData.lineColor" :color-list="colorPalette5" />
			</div>
			<!-- e: 선 색상 -->
		</div>
	</div>
</template>

<script setup lang="ts">
import BaseRadio from '~/components/common/BaseRadio.vue';
import ImageUpload from '~/components/ImageUpload.vue';
import ColorSelector from '~/components/ColorSelector.vue';
import BackgroundSelector from '~/components/BackgroundSelector.vue';

import { storeToRefs } from 'pinia';
import { colorPalette2, colorPalette3, colorPalette4, colorPalette5 } from '~/constants/link';
const linkStore = useLinkStore();
const { designData, pageBckgImg, pageBckgList, pageBckgImgSeq, pageRcmBckgImgUrl } =
	storeToRefs(useLinkStore());

interface InitialPreview {
	url: string;
	name: string;
	size: string;
}

const pageBgPreview = ref<InitialPreview | null>(null); // 페이지 배경 미리보기 목록

/** 블록/버튼 스타일 */
const blockBtnStyleList = ref([
	{
		imgUrl: '/images/png/blockBtn-style-1.png',
		value: '01',
	},
	{
		imgUrl: '/images/png/blockBtn-style-2.png',
		value: '02',
	},
	{
		imgUrl: '/images/png/blockBtn-style-3.png',
		value: '03',
	},
]);

/** 페이지 배경 이미지 */
watch(
	pageBckgImg,
	newVal => {
		console.log('pageBckgImg', newVal);
		if (newVal.length > 0) {
			const file = newVal[0];
			const url = URL.createObjectURL(file);
			designData.value.pageBckgImgUrl = url;
			pageBgPreview.value = null;
		} else {
			designData.value.pageBckgImgUrl = null;
		}
	},
	{ deep: true },
);

/** 페이지 추천 배경 이미지 */
watch(pageBckgImgSeq, newVal => {
	if (designData.value.pageBckgType === 'RCM') {
		pageRcmBckgImgUrl.value =
			pageBckgList.value.find(v => v.fileSeq === newVal)?.filePath ??
			pageBckgList.value[0]?.filePath;
	}
});

/** 배경 이미지 타입에 따라 데이터 초기화 */
watch(
	() => designData.value.pageBckgType,
	newVal => {
		if (newVal === 'DRCT') {
			if (pageBckgImg.value.length > 0) {
				const file = pageBckgImg.value[0];
				const url = URL.createObjectURL(file);
				designData.value.pageBckgImgUrl = url;
			} else {
				designData.value.pageBckgImgUrl = null;
			}
		} else if (newVal === 'RCM') {
			pageRcmBckgImgUrl.value =
				pageBckgList.value.find(v => v.fileSeq === pageBckgImgSeq.value)?.filePath ??
				pageBckgList.value[0]?.filePath;
		}
	},
);

/** api 조회시 페이지 배경 미리보기 */
watch(
	() => designData.value.pageBckgImgUrl,
	newVal => {
		if (!pageBckgImg.value[0]?.name && designData.value?.pageBckgType === 'DRCT') {
			pageBgPreview.value = {
				url: newVal,
				name: designData.value?.pageBckgImgNm,
				size: designData.value?.pageBckgImgSize,
			};
		} else {
			pageBgPreview.value = null; // 이미지가 없으면 초기화
		}
	},
	{ immediate: true },
);
</script>

<style lang="scss" scoped>
.setting-dssign-comp {
	color: var(--color-text-default, #111);
	font: var(--typo-body-lg);
	.error-msg {
		margin-left: 35px;
		margin-bottom: 12px;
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
	.design-wrapper {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--spacing-32, 32px);
		align-self: stretch;
		// 프로필 이미지
		.design-style-box {
			width: 100%;
			.selectore-box {
				border-radius: var(--borderRadius-md, 12px);
				background: var(--color-layer-neutral-03, #f2f2f2);
				padding: 16px;
			}
			.select-area {
				margin-left: 32px;
				margin-bottom: 8px;
				margin-top: 4px;
				@media (max-width: 1280px) {
					margin-left: 25px;
				}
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
					width: 100%;
					padding: 30px 16px 24px;
					border-radius: var(--borderRadius-md, 12px);
					border: 1px solid var(--color-border-subtle, #ebebeb);
					background: var(--color-layer-neutral-01, #fff);
					cursor: pointer;
					box-sizing: border-box;
					transition: 0.3s;
					@media (max-width: 1280px) {
						text-align: center;
						padding: 26px 16px 22px;
					}
					img {
						width: 100%;
						@media (max-width: 1280px) {
							width: 230px;
							height: 40px;
						}
					}
					.text {
						display: flex;
						align-items: center;
						justify-content: center;
						width: 100%;
						height: 100%;
						font-size: 14px;
						font-weight: 600;
						color: #666;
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
