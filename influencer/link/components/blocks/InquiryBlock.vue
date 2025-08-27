<template>
	<div class="link-block-comp">
		<div class="link-block-wrapper">
			<!-- s: 문의 버튼 위치 -->
			<div class="block-style-box">
				<div class="title require">문의 버튼 위치</div>
				<ul class="style-box">
					<li
						v-for="style in inquiryStyleList"
						:key="style.value"
						:class="{ active: editableBlock.inquiryBtnPstn.includes(style.value) }"
						class="style-item"
						@click="selectInquiryStyle(style.value)"
					>
						<img v-if="style.imgUrl" :src="style.imgUrl" alt="문의 버튼 위치" />
						<div class="item-text">{{ style.text }}</div>
					</li>
				</ul>
			</div>
			<!-- e: 문의 버튼 위치 -->

			<!-- s: 버튼 문구 -->
			<div class="block-style-box">
				<div class="title require">버튼 문구</div>
				<BaseInput
					v-model:input-data="editableBlock.btnWord"
					placeholder="ex) 문의하기"
					show-length
					:max-length="30"
					:error-message="linkStore.getError(`INQUIRY-${props.block.sortOrd}-btnWord`)"
					is-delete
					@blur="linkStore.blurValidation(editableBlock, 'btnWord')"
					@input="editableBlock.btnWord = $event"
				/>
			</div>
			<!-- e: 버튼 문구 -->

			<!-- s: 문의 받을 채널 -->
			<div class="block-style-box">
				<div class="title require">문의 받을 채널</div>
				<div class="inquiry-channel-box">
					<BaseRadio
						v-for="item in channelOptions"
						:id="item.id"
						:key="item.id"
						v-model:radio-data="editableBlock.inquiryChannel"
						:label="item.label"
						:value="item.value"
						name="inquiryChannel"
					/>
				</div>
			</div>
			<!-- e: 문의 받을 채널 -->

			<!-- s: 메일 주소 -->
			<div class="block-style-box">
				<div class="title require">
					{{ editableBlock.inquiryChannel === 'MAIL' ? '메일 주소' : '링크' }}
				</div>
				<BaseInput
					v-model:input-data="editableBlock.inquiryChannelUrl"
					:placeholder="
						editableBlock.inquiryChannel === 'MAIL'
							? '메일 주소를 입력하세요'
							: '카카오톡 채널의 URL을 입력해주세요'
					"
					:error-message="linkStore.getError(`INQUIRY-${props.block.sortOrd}-inquiryChannelUrl`)"
					is-delete
					@blur="linkStore.blurValidation(editableBlock, 'inquiryChannelUrl')"
					@input="editableBlock.inquiryChannelUrl = $event"
				/>
			</div>
			<!-- e: 메일 주소 -->
		</div>
	</div>
</template>

<script setup lang="ts">
import BaseRadio from '~/components/common/BaseRadio.vue';
import BaseInput from '~/components/common/BaseInput.vue';
const linkStore = useLinkStore();

const props = defineProps({
	block: {
		type: Object,
		required: true,
	},
});
const editableBlock = props.block;

/** 문의 스타일 */
const inquiryStyleList = ref([
	{
		imgUrl: '/images/png/link/inquiry-img-1.png',
		value: '01',
		text: '블록 버튼',
	},
	{
		imgUrl: '/images/png/link/inquiry-img-3.png',
		value: '02',
		text: '하단 고정 버튼',
	},
	{
		imgUrl: '/images/png/link/inquiry-img-2.png',
		value: '03',
		text: '상단 고정 버튼',
	},
]);

/** 문의 스타일 중복 선택 */
const selectInquiryStyle = (value: string) => {
	if (!Array.isArray(editableBlock.inquiryBtnPstn)) {
		editableBlock.inquiryBtnPstn = [];
	}

	const index = editableBlock.inquiryBtnPstn.indexOf(value);

	if (index > -1) {
		// 이미 선택되어 있으면 제거
		editableBlock.inquiryBtnPstn.splice(index, 1);
	} else {
		// 새로 선택
		editableBlock.inquiryBtnPstn.push(value);
	}
};

/** 채널 옵션 */
interface RadioOption {
	id: string;
	label: string;
	value: string;
}
const channelOptions = ref<RadioOption[]>([
	{
		id: 'mail',
		label: '메일',
		value: 'MAIL',
	},
	{
		id: 'link',
		label: '링크(카카오톡 채널 등)',
		value: 'LINK',
	},
]);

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
			.inquiry-channel-box {
				display: flex;
				gap: 8px;
				align-items: center;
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
					padding-bottom: 35px;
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
