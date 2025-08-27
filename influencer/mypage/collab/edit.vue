<template>
	<div class="collab-edit-page">
		<PageTitle
			title="협업 프로필 편집"
			sub-title="광고주가 보게되는 나의 프로필이에요. 자신을 표현해주세요."
		>
			<div class="collab-page-header">
				<SelectAccount class="collab-select-account"></SelectAccount>
			</div>
		</PageTitle>
		<section>
			<div class="title-wrapper">
				<div class="title-left">
					<div class="title">인플루언서 정보</div>
					<div class="sub-title">
						당신을 알려주세요. 정확한 타겟을 원하는 광고주들은 이 정보로 인플루언서를 찾는답니다!
					</div>
				</div>
			</div>
			<table class="collab-info-table">
				<tbody>
					<tr class="form-row">
						<td class="form-label">
							<span class="label-text">나이대</span>
						</td>
						<td class="form-input">
							<div class="radio-group">
								<BaseRadio
									v-for="item in AGE_OPTIONS"
									:key="item.label"
									v-model:radio-data="basicInfo.age"
									:label="item.label"
									:value="item.value"
								/>
							</div>
						</td>
					</tr>
					<tr class="form-row">
						<td class="form-label">
							<span class="label-text">성별</span>
						</td>
						<td class="form-input">
							<div class="radio-group">
								<BaseRadio
									v-for="item in GENDER_OPTIONS"
									:key="item.label"
									v-model:radio-data="basicInfo.gender"
									:label="item.label"
									:value="item.value"
								/>
							</div>
						</td>
					</tr>
					<tr class="form-row">
						<td class="form-label">
							<span class="label-text">결혼유무</span>
						</td>
						<td class="form-input">
							<div class="radio-group">
								<BaseRadio
									v-for="item in MARRIAGE_OPTIONS"
									:key="item.label"
									v-model:radio-data="basicInfo.marriage"
									:label="item.label"
									:value="item.value"
								/>
								<!-- @change="changeRadio(item)" -->
							</div>
						</td>
					</tr>
					<tr class="form-row">
						<td class="form-label">
							<span class="label-text">자녀유무</span>
						</td>
						<td class="form-input">
							<div class="radio-group">
								<BaseRadio
									v-for="item in CHILDREN_OPTIONS"
									:key="item.label"
									v-model:radio-data="basicInfo.children"
									:label="item.label"
									:value="item.value"
								/>
								<!-- @change="changeRadio(item)" -->
							</div>
						</td>
					</tr>
					<tr class="form-row">
						<td class="form-label">
							<span class="label-text">거주 지역/활동 지역</span>
						</td>
						<td class="form-input">
							<div class="loc-wrapper">
								<div>dd</div>
								<BaseButton
									id="open-select-loc-btn"
									size="xs"
									type="outlined"
									label="수정하기"
									@click="openSelectLocModal"
								>
									<template #icon>
										<svgo-question-outlined filled class="icon-svg" />
									</template>
								</BaseButton>
							</div>
						</td>
					</tr>
					<tr class="form-row">
						<td class="form-label">
							<span class="label-text">촬영 카메라/휴대폰 기종</span>
						</td>
						<td class="form-input">
							<BaseInput
								v-model:input-data="basicInfo.camera"
								placeholder="사용하는 카메라, 휴대폰 기종을 입력해주세요"
								:max-length="20"
							>
							</BaseInput>
						</td>
					</tr>
				</tbody>
			</table>
			<div class="collab-info-form">
				<div class="row-item">
					<label>나이대</label>
					<BaseSelectbox
						class="selectbox"
						v-model="basicInfo.age"
						placeholder="나이대를 선택하세요"
						:list="AGE_OPTIONS"
						size="sm"
						@select-handler="getReply"
					>
						<template #option="{ item }">
							{{ item }}
						</template>
					</BaseSelectbox>
				</div>
				<div class="row-item">
					<label>성별</label>
					<BaseSelectbox
						class="selectbox"
						placeholder="성별을 선택하세요"
						:list="GENDER_OPTIONS"
						size="sm"
						@select-handler="getReply"
					>
						<template #option="{ item }">
							{{ item }}
						</template>
					</BaseSelectbox>
				</div>
				<div class="row-item">
					<label>결혼유무</label>
					<BaseSelectbox
						class="selectbox"
						placeholder="결혼유무를 선택하세요"
						:list="MARRIAGE_OPTIONS"
						size="sm"
						@select-handler="getReply"
					>
						<template #option="{ item }">
							{{ item }}
						</template>
					</BaseSelectbox>
				</div>
				<div class="row-item">
					<label>자녀유무</label>
					<BaseSelectbox
						class="selectbox"
						placeholder="자녀유무를 선택하세요"
						:list="CHILDREN_OPTIONS"
						size="sm"
						@select-handler="getReply"
					>
						<template #option="{ item }">
							{{ item }}
						</template>
					</BaseSelectbox>
				</div>
				<div class="row-item">
					<div class="label-wrapper">
						<label>거주 지역/활동 지역</label>
						<BaseButton
							id="open-select-loc-btn"
							size="xs"
							type="outlined"
							label="수정하기"
							@click="openSelectLocModal"
						>
						</BaseButton>
					</div>
				</div>
				<div class="row-item">
					<label>촬영 카메라/휴대폰 기종</label>
					<BaseInput
						type="textarea"
						height="120px"
						textarea-rows="4"
						v-model:input-data="basicInfo.camera"
						placeholder="사용하는 카메라, 휴대폰 기종을 입력해주세요"
						:max-length="20"
					>
					</BaseInput>
				</div>
			</div>
		</section>
		<section>
			<div class="title-wrapper">
				<div class="title-left">
					<div class="title">내 SNS 소개</div>
					<div class="sub-title mobile">
						광고주의 눈길을 끌 수 있는 내 SNS의 강점을 이야기해주세요
					</div>
				</div>
				<div class="title-right">
					<BaseButton
						size="xs"
						type="link"
						label="어떻게 적어야 할 지 막막하다면?!"
						@click="openCopyTextModal"
					>
					</BaseButton>
				</div>
			</div>
			<table class="collab-info-table">
				<tbody>
					<tr class="form-row">
						<td class="form-label">
							<span class="label-text">내 SNS 소개</span>
						</td>
						<td class="form-input">
							<BaseInput
								v-model:input-data="basicInfo.camera"
								type="textarea"
								height="120px"
								textarea-rows="4"
								width="100%"
								placeholder="나와 내 SNS를 소개하는 문구를 입력하세요"
								:max-length="200"
							>
							</BaseInput>
						</td>
					</tr>
				</tbody>
			</table>
			<div class="collab-info-form">
				<div class="row-item">
					<BaseInput
						v-model:input-data="basicInfo.camera"
						type="textarea"
						height="120px"
						textarea-rows="4"
						width="100%"
						placeholder="나와 내 SNS를 소개하는 문구를 입력하세요"
						:max-length="200"
					>
					</BaseInput>
					<BaseButton
						class="guide-btn"
						size="xs"
						type="link"
						label="어떻게 적어야 할 지 막막하다면?!"
						@click="openCopyTextModal"
					>
					</BaseButton>
				</div>
			</div>
		</section>
		<section>
			<div class="title-wrapper">
				<div class="title-left">
					<div class="title">대표 콘텐츠 선택</div>
					<div class="sub-title mobile">
						가장 자신있는 콘텐츠, 팔로워의 반응이<br class="br-mo" />
						뜨거웠던 콘텐츠 2가지를 보여주세요
					</div>
				</div>
				<div class="title-right mobile">
					<BaseButton
						id="open-select-loc-btn"
						size="xs"
						type="outlined"
						label="콘텐츠 선택하기"
						@click="openSelectContentModal"
					>
						<template #icon>
							<svgo-right-arrow filled class="icon-svg" />
						</template>
					</BaseButton>
				</div>
			</div>
		</section>
		<section>
			<div class="button-wrapper">
				<BaseButton
					id="cancel-btn"
					size="md"
					type="outlined"
					label="뒤로가기"
					@click="goBack"
				></BaseButton>
				<BaseButton
					id="save-btn"
					size="md"
					type="cta"
					label="프로필 저장하기"
					@click="() => {}"
				></BaseButton>
			</div>
		</section>

		<SelectLocModal ref="selectLocModal" />
		<SelectContentModal
			ref="selectContentModal"
			title="대표 콘텐츠 선택"
			confirm-text="저장하기"
			:multiple="2"
		/>
		<CopyTextModal ref="copyTextModal" title="내 SNS 소개 가이드" :item-list="exampleText">
			<template #title>누구나 강점은 있어요</template>
			<template #sub-title>
				사진을 잘 찍는 것, 꼼꼼한 리뷰를 하는 것, <br class="br-mo" />팔로워가 많은 것!
				<br class="br-pc" />
				모두 강점이 될 수 있어요
			</template>
		</CopyTextModal>
	</div>
</template>
<script setup lang="ts">
import PageTitle from '~/components/PageTitle.vue';
import SelectAccount from '../../../components/SelectAccountBox.vue';
import SelectLocModal from '../components/SelectLocModal.vue';
import CopyTextModal from '~/components/CopyTextModal.vue';

import SelectContentModal from '~/components/SelectContentModal.vue';
import BaseRadio from '~/components/common/BaseRadio.vue';
import BaseButton from '~/components/common/BaseButton.vue';
import BaseInput from '~/components/common/BaseInput.vue';
import BaseSelectbox from '~/components/common/BaseSelectbox.vue';

import {
	AGE_OPTIONS,
	GENDER_OPTIONS,
	MARRIAGE_OPTIONS,
	CHILDREN_OPTIONS,
} from '~/constants/collab';

const { selectedProfile } = storeToRefs(useMainStore());

const selectLocModal = ref<InstanceType<typeof SelectLocModal> | null>(null);
const copyTextModal = ref<InstanceType<typeof CopyTextModal> | null>(null);
const selectContentModal = ref<InstanceType<typeof SelectContentModal> | null>(null);

const basicInfo = ref({
	age: '',
	gender: '',
	marriage: '',
	children: '',
	location: '',
	camera: '',
});
const openSelectLocModal = () => {
	selectLocModal.value?.openModal();
};
const openCopyTextModal = () => {
	copyTextModal.value?.openModal();
};
const openSelectContentModal = () => {
	selectContentModal.value?.openModal();
};

const goBack = () => {
	navigateTo('/mypage/collab');
};

const exampleText = computed(() => [
	{
		title: '소개 문구 예시1',
		content: `안녕하세요. 
저는 ‘${selectedProfile.value?.snsNm}’ 계정을 운영하는 ‘${selectedProfile.value?.snsUserNm}’ 입니다.
${selectedProfile.value?.followersCnt || 0} 팔로워를 보유하고 있으며, 
좋아요/댓글이 아주 활발한 계정입니다!.`,
	},
	{
		title: '소개 문구 예시2',
		content: `안녕하세요. 
알고리즘에 진심인 인스타그래머 ‘${selectedProfile.value?.snsUserNm}’ 입니다.
인기 급상승 음원 사용과 정성스러운 캡션 작성으로
알고리즘 한번 타보겠습니다 :)`,
	},
]);
</script>
<style lang="scss" scoped>
.collab-edit-page {
	display: flex;
	flex-direction: column;
	gap: var(--spacing-40, 40px);
	flex: 1 0 0;

	@media (max-width: 1280px) {
		width: 100%;
		box-sizing: border-box;
		gap: var(--spacing-20);
	}

	.collab-page-header {
		@media (max-width: 1280px) {
			width: 100%;
			.collab-select-account {
				width: 100%;
			}
		}
	}

	section {
		@media (max-width: 1280px) {
			padding: 0 var(--spacing-16, 16px);
		}
		.title-wrapper {
			margin-bottom: 16px;
			display: flex;
			padding: var(--spacing-4, 4px);
			align-items: center;
			gap: var(--spacing-8, 8px);
			align-self: stretch;
			.title-left {
				display: flex;
				align-items: center;
				gap: var(--spacing-12, 12px);
				flex: 1 0 0;
				@media (max-width: 1280px) {
					flex-direction: column;
					gap: 2px;
					align-items: flex-start;
				}
				.title {
					color: var(--color-text-default, #111);
					font: var(--typo-title-lg-bold);
					@media (max-width: 1280px) {
						font: var(--typo-title-md-bold);
					}
				}
				.sub-title {
					color: var(--color-text-subtle, #454545);
					font: var(--typo-body-md);
					@media (max-width: 1280px) {
						font: var(--typo-caption-md-default);
						display: none;
						&.mobile {
							display: block;
						}
					}
				}
			}
			.title-right {
				@media (max-width: 1280px) {
					display: none;
					&.mobile {
						display: block;
					}
				}
			}
		}
	}

	.button-wrapper {
		display: flex;
		justify-content: flex-end;
		align-items: center;
		gap: var(--spacing-12);
	}
	.collab-info-table {
		width: 100%;
		border-top: 1px solid var(--color-border-subtle, #ebebeb);
		border-spacing: 0;
		@media (max-width: 1280px) {
			display: none;
		}
		td {
			border-bottom: 1px solid var(--color-border-subtle, #ebebeb);
		}
		.form-row {
			.form-label {
				width: 240px;
				padding-left: var(--spacing-24, 24px);
				align-items: center;
				align-self: stretch;
				background: var(--color-layer-neutral-02, #fafafa);
				.label-text {
					color: var(--text-color-default);
					font: var(--typo-label-md-bold);
				}
				.required-label {
					color: var(--color-support-error);
					font: var(--typo-label-md);
				}
			}
			.form-input {
				padding: var(--spacing-20, 20px);
				align-items: center;
				flex: 1 0 0;

				.radio-group {
					display: flex;
					align-items: flex-start;
					gap: var(--spacing-8, 8px);
				}

				.loc-wrapper {
					display: flex;
					justify-content: space-between;
				}
			}
		}
	}

	.collab-info-form {
		display: none;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--spacing-20, 20px);

		@media (max-width: 1280px) {
			display: flex;
		}
		.row-item {
			width: 100%;
			display: flex;
			flex-direction: column;
			gap: var(--spacing-8, 8px);
			.label-wrapper {
				display: flex;
				align-items: center;
				justify-content: space-between;
				gap: var(--spacing-8, 8px);
			}
			label {
				color: var(--color-text-default, #111);
				font: var(--typo-label-md-bold);
			}
			.guide-btn {
				justify-content: flex-start;
			}
		}
	}

	.icon-svg {
		width: 16px;
		height: 16px;
	}
}
</style>
