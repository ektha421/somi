<template>
	<div class="pc-content-section">
		<div class="title-wrapper"><span class="title">업로드할 콘텐츠</span></div>
		<div class="setting-wrapper">
			<div class="upload-wrapper">
				<BaseMultiSnsUpload
					:max-size="300"
					:max-seconds="180"
					:max-files="10"
					accept=".img, .png, .jpg, .jpeg, .mp4, .avi, .mov"
					@file-change="onUpdateFileList"
				/>
			</div>
			<!-- s: 업로드 콘텐츠 폼 -->
			<div class="form-wrapper">
				<!-- 업로드 가능 SNS -->
				<div class="form-item">
					<div class="label-wrapper">
						<span class="label">업로드 가능 SNS <span class="required">*</span></span>
						<BaseButton type="outlined" size="xs" label="+ SNS 계정 연동" />
					</div>
					<div class="sns-channel-box">
						<span class="label-text">업로드 가능 SNS 계정/채널을 확인해주세요</span>
						<div class="channel-check-wrapper">
							<BaseCheckbox
								v-for="channel in uploadChannels"
								:id="channel.snsAcntId"
								:key="channel.snsAcntSeq"
								ref="snsCheckBox"
								v-model:checkbox-data="checkedList"
								:value="channel"
								:disabled="channel.snsType === 'YTB' && mediaType === 'IMG'"
							>
								<template #label>
									<div class="checkbox-label">
										<svgo-instagram v-if="channel.snsType === 'INSTG'" filled />
										<svgo-youtube v-if="channel.snsType === 'YTB'" filled />
										@{{ channel.snsAcntId }}
									</div>
								</template>
							</BaseCheckbox>
						</div>
					</div>

					<!-- 선택된 SNS 콘텐츠 유형 -->
					<div v-if="checkedList.length" class="form-item">
						<div class="label-wrapper">
							<span class="sub-label">선택된 SNS 콘텐츠 유형</span>
						</div>
						<div class="sns-type-wrapper">
							<div
								v-if="checkedList.find(item => item.snsType === 'INSTG') && mediaType === 'VIDEO'"
								class="type-item"
							>
								<svgo-reels-logo filled class="sns-type-icon" /><span class="item-text">
									인스타그램 릴스</span
								>
							</div>
							<div v-if="checkedList.find(item => item.snsType === 'YTB')" class="type-item">
								<svgo-ytb-short-logo filled class="sns-type-icon" /><span class="item-text">
									유튜브 쇼츠</span
								>
							</div>
							<div
								v-if="checkedList.find(item => item.snsType === 'INSTG') && mediaType === 'IMG'"
								class="type-item"
							>
								<svgo-insta-logo filled class="sns-type-icon" /><span class="item-text">
									인스타그램 게시물</span
								>
							</div>
						</div>
					</div>
				</div>

				<!-- 유투브 제목 인풋 -->
				<BaseInput
					v-if="checkedList.find(item => item.snsType === 'YTB')"
					label="제목(유튜브)"
					:max-length="100"
					placeholder="유튜브는 제목을 넣지 않으면 파일명으로 올라가요 (선택사항)"
					:disabled="!checkedList.length"
				/>

				<!-- 콘텐츠 내용 -->
				<BaseInput
					label="내용"
					is-require
					type="textarea"
					:max-length="2000"
					placeholder="업로드 할 계정의 콘텐츠의 들어갈 내용을 작성해주세요"
					textarea-rows="4"
					:disabled="!checkedList.length"
				/>

				<!-- 해시태그 영역 -->
				<div class="form-item">
					<BaseInput
						v-model:input-data="hashTags"
						label="해시태그 넣기"
						placeholder="콤마로 키워드를 구분하세요"
						:disabled="!checkedList.length"
					>
						<template #tooltip>
							<svgo-icon-tooltip class="tooltip-icon hash-tag-tooltip" />
							<BaseTooltip
								:text="hashTooltipText"
								target-selector=".hash-tag-tooltip"
								position="bottom"
								:gap="4"
							/>
						</template>
					</BaseInput>
					<div class="hash-tag-wrapper">
						<BaseTag
							v-for="(tagItem, idx) in hashTagList"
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

				<!-- 시청자층 선택(유튜브) -->
				<div v-if="checkedList.find(item => item.snsType === 'YTB')" class="form-item">
					<div class="label-wrapper">
						<span class="label"
							>시청자층 선택(유튜브)<span class="required">* </span>
							<svgo-icon-tooltip class="tooltip-icon audience-tooltip" />
							<BaseTooltip
								:text="audienceTooltipText"
								target-selector=".audience-tooltip"
								position="bottom"
								:gap="4"
							/>
						</span>
					</div>
					<BaseRadio
						v-for="item in audience"
						:key="item.label"
						v-model:radio-data="isKidsVideo"
						:value="item.value"
						:label="item.label"
					>
					</BaseRadio>
				</div>

				<!-- 공개 상태(유튜브) -->
				<div v-if="checkedList.find(item => item.snsType === 'YTB')" class="form-item">
					<div class="label-wrapper">
						<span class="label"
							>공개 상태(유튜브)<span class="required">* </span>
							<svgo-icon-tooltip class="tooltip-icon visible-tooltip" />
							<BaseTooltip
								:text="visibleTooltipText"
								target-selector=".visible-tooltip"
								position="bottom"
								:gap="4"
							/>
						</span>
					</div>
					<BaseRadio
						v-for="item in visibleStatus"
						:key="item.label"
						v-model:radio-data="isVisible"
						:value="item.value"
						:label="item.label"
					>
					</BaseRadio>
				</div>

				<!-- 옵션 추가(유튜브) -->
				<div v-if="checkedList.find(item => item.snsType === 'YTB')" class="form-item">
					<div class="label-wrapper">
						<span class="label">옵션 추가(유튜브)</span>
					</div>
					<div class="select-wrapper">
						<BaseSelectbox size="md" width="100%" placeholder="영상 카테고리 선택" />
					</div>
				</div>

				<div class="btn-wrapper">
					<BaseButton
						type="cta"
						size="md"
						label="지금 업로드하기"
						:disabled="!checkedList.length"
					/>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import BaseMultiSnsUpload from '~/components/common/BaseMultiSnsUpload.vue';
import BaseButton from '~/components/common/BaseButton.vue';
import BaseCheckbox from '~/components/common/BaseCheckbox.vue';
import BaseInput from '~/components/common/BaseInput.vue';
import BaseTooltip from '~/components/common/BaseTooltip.vue';
import BaseTag from '~/components/common/BaseTag.vue';
import BaseRadio from '~/components/common/BaseRadio.vue';
import BaseSelectbox from '~/components/common/BaseSelectbox.vue';

const { mySnsList } = storeToRefs(useMypageStore());

const checkedList: Ref<MySnsListData[]> = ref([]);
const mediaType: Ref<string> = ref('');
const uploadChannels: ComputedRef<MySnsListData[]> = computed(() => {
	return mySnsList.value.filter(item => item.snsType === 'INSTG' || item.snsType === 'YTB');
});
const snsCheckBox = ref();

/** 해시태그 관련 */
const hashTooltipText: string =
	"해시태그는 콘텐츠 업로드 시 내용에 반영되며, 유튜브의 경우 '태그' 에도 동시에 적용돼요";
const hashTags: Ref<string> = ref('');
const hashTagList: Ref<string[]> = ref([]);

/** 시청자층 선택 관련 */
const isKidsVideo: Ref<string> = ref('N');
const audience = [
	{
		value: 'Y',
		label: '아동용 영상입니다',
	},
	{
		value: 'N',
		label: '아동용 영상이 아닙니다',
	},
];
const audienceTooltipText: string =
	'크리에이터는 위치와 관계없이 COPPA 등 법률을 따라야 하며, 영상이 아동용인지 직접 지정해야해요';

/** 공개 상태 관련 */
const visibleTooltipText: string = '동영상을 볼 수 있는 사람을 선택하세요.';
const isVisible: Ref<string> = ref('PUBLIC');
const visibleStatus = [
	{
		value: 'UNLISTED',
		label: '비공개 (나와 내가 설정한 사람만)',
	},
	{
		value: 'PRIVATE',
		label: '일부 공개 (링크로 공유 가능)',
	},
	{
		value: 'PUBLIC',
		label: '전체공개(누구나)',
	},
];

/** 해시태그 삭제 **/
const onDeleteItem = (idx: number): void => {
	hashTagList.value.splice(idx, 1);
};

/** */
const onUpdateFileList = (isImage: boolean): void => {
	console.log('뭐가 들어오나 : ', isImage);
	checkedList.value = [];
	if (!isImage) {
		mediaType.value = 'VIDEO';
	} else {
		mediaType.value = 'IMG';
	}
};

watch(
	() => hashTags.value,
	val => {
		if (val.includes(',')) {
			hashTagList.value.push('#' + val.replace(',', ''));
			hashTags.value = '';
		}
	},
);
</script>

<style lang="scss" scoped>
.pc-content-section {
	display: flex;
	padding: 0 var(--spacing-12, 12px);
	flex-direction: column;
	align-items: center;
	gap: var(--spacing-8, 8px);
	align-self: stretch;

	.tooltip-icon {
		width: 20px;
		height: 20px;
	}

	.title-wrapper {
		display: flex;
		width: 1309px;
		height: 36px;
		padding: var(--spacing-4, 4px);
		align-items: center;
		gap: var(--spacing-8, 8px);

		.title {
			color: var(--color-text-default, #111);
			font: var(--typo-title-lg-bold);
		}
	}

	.setting-wrapper {
		display: flex;
		justify-content: center;
		align-items: flex-start;
		gap: var(--spacing-48, 48px);
		align-self: stretch;

		.upload-wrapper {
			display: flex;
			width: 400px;
			flex-direction: column;
			align-items: flex-start;
			gap: var(--spacing-12, 12px);
		}

		.form-wrapper {
			display: flex;
			padding: var(--spacing-32, 32px) var(--spacing-24, 24px);
			flex-direction: column;
			align-items: flex-end;
			gap: var(--spacing-32, 32px);
			flex: 1 0 0;
			align-self: stretch;
			border-radius: var(--spacing-12, 12px);
			border: 1px solid var(--color-border-default, #d6d6d6);

			.form-item {
				display: flex;
				flex-direction: column;
				align-items: flex-start;
				gap: var(--spacing-8, 8px);
				align-self: stretch;

				.label-wrapper {
					display: flex;
					justify-content: space-between;
					align-items: center;
					align-self: stretch;
					.label {
						color: var(--color-text-default, #111);
						font: var(--typo-label-md-bold);
					}
					.sub-label {
						font: var(--typo-label-md);
					}
					.required {
						color: var(--color-support-error, #f83b3b);
						font-family: Pretendard;
						font-size: 15px;
						font-style: normal;
						font-weight: 400;
						line-height: 20px; /* 133.333% */
					}
				}

				.sns-type-wrapper {
					display: flex;
					align-items: flex-start;
					gap: var(--spacing-8, 8px);
					align-self: stretch;
					.type-item {
						display: flex;
						height: 38px;
						padding: 0 var(--spacing-16, 16px);
						justify-content: center;
						align-items: center;
						gap: var(--spacing-8, 8px);
						border-radius: var(--borderRadius-full, 1000px);
						background: var(--color-layer-neutral-03, #f2f2f2);
						font: var(--typo-body-md);

						.sns-type-icon {
							width: 18px;
							height: 18px;
						}
					}
				}

				.sns-channel-box {
					display: flex;
					padding: var(--spacing-20, 20px);
					flex-direction: column;
					align-items: flex-start;
					gap: var(--spacing-16, 16px);
					align-self: stretch;
					border-radius: var(--borderRadius-md, 12px);
					background: var(--color-layer-neutral-02, #fafafa);

					.label-text {
						color: var(--color-text-default, #111);
						font: var(--typo-body-lg);
					}

					.channel-check-wrapper {
						display: flex;
						align-items: flex-start;
						align-content: flex-start;
						gap: var(--spacing-4, 4px) var(--spacing-24, 24px);
						align-self: stretch;
						flex-wrap: wrap;

						.checkbox-label {
							color: var(--color-text-default, #111);
							font: var(--typo-body-lg-bold);
						}
					}
				}

				.hash-tag-wrapper {
					display: flex;
					align-items: flex-start;
					align-content: flex-start;
					gap: 8px var(--spacing-8, 8px);
					flex-wrap: wrap;
				}

				.select-wrapper {
					width: 100%;
				}
			}
		}
	}
}
</style>
