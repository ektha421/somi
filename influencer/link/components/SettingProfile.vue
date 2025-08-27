<template>
	<div class="setting-profile-comp">
		<div class="profile-wrapper">
			<!-- s: 프로필 스타일 -->
			<div class="profile-style-box">
				<div class="title require">프로필 스타일</div>
				<ul class="style-box">
					<li
						v-for="profile in profileStyleList"
						:key="profile.value"
						:class="{ active: profile.value === profileData.profileStyle }"
						class="style-item"
						@click="profileData.profileStyle = profile.value"
					>
						<img v-if="profile.imgUrl" :src="profile.imgUrl" alt="프로필 스타일" />
						<div v-if="!profile.imgUrl" class="text">프로필 안 보이기</div>
					</li>
				</ul>
			</div>
			<!-- e: 프로필 스타일 -->

			<!-- s: 프로필 이미지 -->
			<div
				v-if="profileData.profileStyle !== '02' && profileData.profileStyle !== '04'"
				class="profile-style-box"
			>
				<div class="title require">프로필 이미지</div>
				<!-- 직접 등록하기 -->
				<BaseRadio
					id="profileImage_1"
					v-model:radio-data="profileData.profileImgType"
					label="직접 등록하기"
					value="IMG"
					name="profileImage"
				/>
				<div v-if="profileData.profileImgType === 'IMG'">
					<ImageUpload
						v-model:image-list="profileImg"
						:initial-preview="profilePreview"
						:max-files="1"
						:max-size="100"
						accept=".jpg, .jpeg, .png, .heic, .heif"
						class="select-area"
					/>
					<p v-if="linkStore.getError('profileImg')" class="error-msg">
						{{ linkStore.getError('profileImg') }}
					</p>
				</div>
				<!-- 이모지에서 선택하기 -->
				<BaseRadio
					id="profileImage_2"
					v-model:radio-data="profileData.profileImgType"
					label="이모지에서 선택하기"
					value="EMTC"
					name="profileImage"
				/>
				<EmojiSelector
					v-if="profileData.profileImgType === 'EMTC'"
					v-model:selected-emoji="profileData.profileEmtc"
					class="select-area"
				/>
			</div>
			<!-- e: 프로필 이미지 -->

			<!-- s: 프로필 배경 이미지 -->
			<div v-if="profileData.profileStyle !== '04'" class="profile-style-box">
				<div class="title require">프로필 배경 이미지</div>

				<!-- 직접 등록하기 -->
				<BaseRadio
					id="profileback_1"
					v-model:radio-data="profileData.profileBckgType"
					label="직접 등록하기"
					value="DRCT"
					name="profileBckgType"
				/>
				<div v-if="profileData.profileBckgType === 'DRCT'">
					<ImageUpload
						v-model:image-list="profileBckgImg"
						:initial-preview="profileBgPreview"
						:max-files="1"
						:max-size="100"
						accept=".jpg, .jpeg, .png, .heic, .heif"
						class="select-area"
					/>
					<p v-if="linkStore.getError('profileBckgImg')" class="error-msg">
						{{ linkStore.getError('profileBckgImg') }}
					</p>
				</div>
				<!-- 추천 배경에서 선택하기 -->
				<BaseRadio
					id="profileback_2"
					v-model:radio-data="profileData.profileBckgType"
					label="라운드클럽 추천 배경에서 선택하기"
					value="RCM"
					name="profileBckgType"
				/>
				<BackgroundSelector
					v-if="profileData.profileBckgType === 'RCM'"
					v-model:selected-bg="profileBckgImgSeq"
					:bg-list="profileBckgList"
					class="select-area"
				/>

				<!-- 배경색 넣기 -->
				<BaseRadio
					id="profileback_3"
					v-model:radio-data="profileData.profileBckgType"
					label="배경색 넣기"
					value="COLOR"
					name="profileBckgType"
				/>
				<div v-if="profileData.profileBckgType === 'COLOR'" class="select-box select-area">
					<ColorSelector
						v-model:selected-color="profileData.profileBckgColor"
						:color-list="colorPalette1"
					/>
				</div>
			</div>
			<!-- e: 프로필 배경 이미지 -->

			<!-- s: 이름 또는 브랜드명 -->
			<div v-if="profileData.profileStyle !== '04'" class="profile-style-box">
				<BaseInput
					v-model:input-data="profileData.name"
					placeholder="이름, 닉네임 또는 브랜드명을 입력하세요"
					label="이름 또는 브랜드명"
					show-length
					:max-length="30"
					@input="profileData.name = $event"
				/>
			</div>
			<!-- e: 이름 또는 브랜드명 -->

			<!-- s: 추가 설명 -->
			<div v-if="profileData.profileStyle !== '04'" class="profile-style-box">
				<BaseInput
					v-model:input-data="profileData.dscr"
					placeholder="당신을 표현하는 문구를 입력하세요"
					label="추가 설명"
					type="textarea"
					show-length
					:max-length="100"
					textarea-rows="4"
					height="120px"
					is-auto-resize
					@input="profileData.dscr = $event"
				/>
			</div>
			<!-- e: 추가 설명 -->

			<!-- s: SNS 바로가기 -->
			<div class="profile-style-box">
				<div class="title">SNS 바로가기</div>
				<div class="sns-wrapper">
					<div class="sns-box">
						<div class="sns-item">
							<svgo-insta-logo class="icon" filled />
							<BaseInput
								v-model:input-data="profileData.instgUrl"
								placeholder="https://www.instagram.com/rroundclub"
								icon
								@input="profileData.instgUrl = $event"
							>
								<template #icon>
									<BaseButton type="close" size="sm" @click="clearInput('instgUrl')" />
								</template>
							</BaseInput>
						</div>
						<p v-if="linkStore.getError('instgUrl')" class="error-msg error-msg2">
							{{ linkStore.getError('instgUrl') }}
						</p>
						<div class="sns-item">
							<svgo-blog-logo class="icon" filled />
							<BaseInput
								v-model:input-data="profileData.naverBlogUrl"
								placeholder="https://blog.naver.com/rroundclub"
								icon
								@input="profileData.naverBlogUrl = $event"
							>
								<template #icon>
									<BaseButton type="close" size="sm" @click="clearInput('naverBlogUrl')" />
								</template>
							</BaseInput>
						</div>
						<p v-if="linkStore.getError('naverBlogUrl')" class="error-msg error-msg2">
							{{ linkStore.getError('naverBlogUrl') }}
						</p>
						<div class="sns-item">
							<svgo-ytb-logo class="icon" filled />
							<BaseInput
								v-model:input-data="profileData.ytbUrl"
								placeholder="https://www.youtube.com/@rroundclub"
								icon
								@input="profileData.ytbUrl = $event"
							>
								<template #icon>
									<BaseButton type="close" size="sm" @click="clearInput('ytbUrl')" />
								</template>
							</BaseInput>
						</div>
						<p v-if="linkStore.getError('ytbUrl')" class="error-msg error-msg2">
							{{ linkStore.getError('ytbUrl') }}
						</p>
						<div class="sns-item">
							<svgo-tiktok-logo class="icon" filled />
							<BaseInput
								v-model:input-data="profileData.tiktokUrl"
								placeholder="https://www.tiktok.com/@rroundclub"
								icon
								@input="profileData.tiktokUrl = $event"
							>
								<template #icon>
									<BaseButton type="close" size="sm" @click="clearInput('tiktokUrl')" />
								</template>
							</BaseInput>
						</div>
						<p v-if="linkStore.getError('tiktokUrl')" class="error-msg error-msg2">
							{{ linkStore.getError('tiktokUrl') }}
						</p>
						<div class="sns-item">
							<svgo-x-logo class="icon" filled />
							<BaseInput
								v-model:input-data="profileData.xurl"
								placeholder="https://x.com/rroundclub"
								icon
								@input="profileData.xurl = $event"
							>
								<template #icon>
									<BaseButton type="close" size="sm" @click="clearInput('xurl')" />
								</template>
							</BaseInput>
						</div>
						<p v-if="linkStore.getError('xurl')" class="error-msg error-msg2">
							{{ linkStore.getError('xurl') }}
						</p>
					</div>
				</div>
			</div>
			<!-- e: SNS 바로가기 -->
		</div>
	</div>
</template>

<script setup lang="ts">
import BaseRadio from '~/components/common/BaseRadio.vue';
import ImageUpload from '~/components/ImageUpload.vue';
import EmojiSelector from '~/components/EmojiSelector.vue';
import ColorSelector from '~/components/ColorSelector.vue';
import BackgroundSelector from '~/components/BackgroundSelector.vue';
import BaseInput from '~/components/common/BaseInput.vue';
import BaseButton from '~/components/common/BaseButton.vue';

import { colorPalette1 } from '~/constants/link';
import { useLinkStore } from '~/stores/linkStore';
import { storeToRefs } from 'pinia';
const linkStore = useLinkStore();
const {
	profileData,
	profileImg,
	profileBckgImg,
	profileBckgList,
	profileBckgImgSeq,
	profileRcmBckgImgUrl,
} = storeToRefs(useLinkStore());

interface InitialPreview {
	url: string;
	name: string;
	size: string;
}

const profileBgPreview = ref<InitialPreview | null>(null); // 프로필 배경 미리보기 목록
const profilePreview = ref<InitialPreview | null>(null); // 프로필 미리보기 목록

/** 프로필 스타일 */
const profileStyleList = ref([
	{
		imgUrl: '/images/png/profile-style-1.png',
		value: '01',
	},
	{
		imgUrl: '/images/png/profile-style-2.png',
		value: '02',
	},
	{
		imgUrl: '/images/png/profile-style-3.png',
		value: '03',
	},
	{
		imgUrl: '',
		value: '04',
	},
]);

/** 프로필 이미지 */
watch(
	profileImg,
	newVal => {
		// 직접등록이 아닌 경우는 건너뜀
		if (profileData.value.profileImgType !== 'IMG') return;

		if (newVal.length > 0 && newVal[0] instanceof File) {
			// 새로 업로드한 경우
			const file = newVal[0];
			profileData.value.profileImgUrl = URL.createObjectURL(file);
		} else if (!profileData.value.profileImgUrl) {
			// 기존 조회 값이 없을 때만 null 처리
			profileData.value.profileImgUrl = null;
		}
	},
	{ deep: true },
);

/** 프로필 배경 이미지 */
watch(
	profileBckgImg,
	newVal => {
		if (profileData.value.profileBckgType !== 'DRCT') return;

		if (newVal.length > 0 && newVal[0] instanceof File) {
			// 새로 업로드한 경우
			const file = newVal[0];
			profileData.value.profileBckgImgUrl = URL.createObjectURL(file);
		} else if (!profileData.value.profileBckgImgUrl) {
			// 기존 조회 값이 없을 때만 null 처리
			profileData.value.profileBckgImgUrl = null;
		}
	},
	{ deep: true },
);

/** 프로필 추천 배경 이미지 */
watch(
	profileBckgImgSeq,
	newVal => {
		if (profileData.value.profileBckgType === 'RCM') {
			profileRcmBckgImgUrl.value =
				profileBckgList.value.find(v => v.fileSeq === newVal)?.filePath ??
				profileBckgList.value[0]?.filePath;
		}
	},
	{ immediate: true },
);

/** 프로필 타입에 따라 재할당 */
watch(
	() => profileData.value.profileImgType,
	newVal => {
		if (newVal === 'IMG') {
			if (profileImg.value.length > 0 && profileImg.value[0] instanceof File) {
				// 새로 업로드한 경우
				const file = profileImg.value[0];
				profileData.value.profileImgUrl = URL.createObjectURL(file);
			}
		}
	},
);

/** 배경 이미지 타입에 따라 데이터 초기화 */
watch(
	() => profileData.value.profileBckgType,
	newVal => {
		if (newVal === 'DRCT') {
			// 직접 등록일 경우
			if (profileBckgImg.value.length > 0 && profileBckgImg.value[0] instanceof File) {
				const file = profileBckgImg.value[0];
				profileData.value.profileBckgImgUrl = URL.createObjectURL(file);
			}
			// 기존 저장된 이미지가 있으면 유지 (조건 제거)
		} else if (newVal === 'RCM') {
			// 추천 배경 선택일 경우
			profileRcmBckgImgUrl.value =
				profileBckgList.value.find(v => v.fileSeq === profileBckgImgSeq.value)?.filePath ??
				profileBckgList.value[0]?.filePath;
		} else if (newVal === 'COLOR') {
			// 배경색일 경우
			profileData.value.profileBckgImgUrl = null;
		}
	},
);

/** sns 바로가기 - 텍스트 초기화 */
const clearInput = (key: string) => {
	profileData.value[key] = '';
};

/** api 조회시 프로필 이미지 미리보기 */
watch(
	() => profileData.value.profileImgUrl,
	() => {
		if (!profileImg.value[0]?.name && profileData.value.profileImgType === 'IMG') {
			profilePreview.value = {
				url: profileData.value.profileImgUrl,
				name: profileData.value.profileImgNm ?? 'preview.jpg',
				size: profileData.value.profileImgSize,
			};
		} else {
			profilePreview.value = null; // 이미지가 없으면 초기화
		}
	},
	{ immediate: true }, // 최초 1번 실행
);

/** api 조회시 프로필 배경 이미지 미리보기 */
watch(
	() => profileData.value.profileBckgImgUrl,
	() => {
		if (!profileBckgImg.value[0]?.name && profileData.value.profileBckgType === 'DRCT') {
			// 직접 등록이면서 이미지 파일이 없는 경우
			profileBgPreview.value = {
				url: profileData.value.profileBckgImgUrl,
				name: profileData.value.profileBckgImgNm ?? 'preview.jpg',
				size: profileData.value.profileBckgImgSize,
			};
		} else {
			profileBgPreview.value = null; // 이미지가 없으면 초기화
		}
	},
	{ immediate: true }, // 최초 1번 실행
);
</script>

<style lang="scss" scoped>
.setting-profile-comp {
	.error-msg {
		margin-left: 35px;
		margin-bottom: 12px;
		font: var(--typo-caption-md-default);
		color: var(--color-support-error, #f83b3b);
	}
	.error-msg2 {
		margin-left: 45px;
	}
	color: var(--color-text-default, #111);
	font: var(--typo-body-lg);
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
	.profile-wrapper {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--spacing-32, 32px);
		align-self: stretch;
		// 프로필 스타일
		.profile-style-box {
			.select-box {
				border-radius: var(--borderRadius-md, 12px);
				background: var(--color-layer-neutral-03, #f2f2f2);
				padding: 16px;
			}
			.style-box {
				display: flex;
				flex-wrap: nowrap;
				gap: 16px;
				@media (max-width: 768px) {
					display: grid;
					grid-template-columns: repeat(2, 1fr);
				}
				.style-item {
					width: 100%;
					border-radius: var(--borderRadius-md, 12px);
					border: 1px solid var(--color-border-subtle, #ebebeb);
					background: var(--color-layer-neutral-01, #fff);
					cursor: pointer;
					box-sizing: border-box;
					transition: 0.3s;
					img {
						width: 100%;
						height: 100%;
						object-fit: cover;
						border-radius: var(--borderRadius-md, 12px);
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
					}
				}
			}
		}
		// 프로필 이미지
		.profile-style-box {
			width: 100%;
			.select-area {
				margin-left: 32px;
				margin-bottom: 8px;
				margin-top: 4px;
				@media (max-width: 1280px) {
					margin-left: 25px;
				}
			}
			.sns-wrapper {
				.sns-box {
					.sns-item {
						display: flex;
						align-items: center;
						gap: var(--spacing-12, 12px);
						align-self: stretch;
						margin-bottom: 8px;
						.icon {
							width: 28px;
							height: 28px;
							flex-shrink: 0;
						}
						// BaseInput이 꽉 차게
						:deep(.base-input-comp) {
							flex: 1;
							width: auto; // 기본값 오버라이드
						}
					}
				}
			}
		}
	}
}
</style>
