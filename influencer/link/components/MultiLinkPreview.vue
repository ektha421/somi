<template>
	<div class="link-preview-wrapper-comp" :style="themeVars">
		<div class="phone-wrapper">
			<div class="phone-frame">
				<div ref="scrollHost" class="screen-scrollable">
					<div
						class="content-wrapper"
						:style="{
							...customBg,
							paddingBottom: inquiryBlock?.inquiryBtnPstn.includes('02') ? '100px' : '0',
						}"
					>
						<PreviewContents :scroll-target="scrollHost" />
					</div>
				</div>
				<button v-if="inquiryBlock?.inquiryBtnPstn.includes('02')" class="btn-03">
					{{ inquiryBlock.btnWord }}
				</button>
			</div>
			<BaseButton
				class="btn-save"
				type="cta"
				size="md"
				label="저장하기"
				:disabled="!isDirty"
				@click="onClickSave"
			/>
		</div>

		<BaseAlertDialog
			ref="confirmAlertRef"
			:message="alertText"
			:buttons="[
				{
					label: '확인',
					type: 'cta',
					onClick: () => confirmAlertRef?.close(),
				},
			]"
			@dim-click="confirmAlertRef?.close()"
		/>
	</div>
</template>

<script setup lang="ts">
import BaseButton from '~/components/common/BaseButton.vue';
import PreviewContents from './PreviewContents.vue';
import BaseAlertDialog from '~/components/common/BaseAlertDialog.vue';
import { storeToRefs } from 'pinia';
const linkStore = useLinkStore();
const {
	designData,
	activeTab,
	isDirty,
	pageRcmBckgImgUrl,
	blockList,
	selectedSortOrd,
	selectionOrigin,
	selectionTS,
} = storeToRefs(useLinkStore());

const scrollHost = ref<HTMLElement | null>(null);
const confirmAlertRef = ref<InstanceType<typeof BaseAlertDialog> | null>(null); // 기본 확인용 얼럿 ref
const alertText = ref<string>(''); // 얼럿 메세지

// INQUIRY 타입 블록 객체 가져오기
const inquiryBlock = computed(() => blockList.value.find(block => block.blockType === 'INQUIRY'));

// 배경 전체
const customBg = computed(() => {
	if (designData.value.pageBckgType === 'DRCT') {
		if (designData.value.pageBckgImgUrl) {
			// 지정 배경 등록 이미지
			return {
				background: `url(${designData.value.pageBckgImgUrl})`,
				backgroundSize: 'cover',
				backgroundPosition: 'center',
			};
		} else {
			return {
				background: '#F2F2F2',
			};
		}
	} else if (designData.value.pageBckgType === 'RCM') {
		if (pageRcmBckgImgUrl.value) {
			// 추천 배경 이미지
			return {
				background: `url(${pageRcmBckgImgUrl.value})`,
				backgroundSize: 'cover',
				backgroundPosition: 'center',
			};
		} else {
			return {
				background: '#F2F2F2',
			};
		}
	} else {
		// 지정 배경색
		return {
			background: designData.value.pageBckgColor ?? '#F2F2F2',
		};
	}
});

/** 디자인 타입별 CSS 변수 */
const themeVars = computed(() => {
	const d = designData.value;
	return {
		'--btn-color': d.btnColor || '#000000',
		'--btn-word-color': d.btnWordColor || '#ffffff',
		'--border-radius': d.blockBtnStyle === '03' ? '30px' : d.blockBtnStyle === '02' ? '0' : '12px',
	} as Record<string, string>;
});

/** 미리보기 화면 스크롤 반영 */
watch(
	() => [selectedSortOrd.value, selectionOrigin.value, selectionTS.value],
	async ([sord, origin]) => {
		if (!sord || origin !== 'settings') return;
		await nextTick();
		// 렌더된 블록 중 해당 sord 찾기
		const target = scrollHost.value?.querySelector<HTMLElement>(
			`.data-wrapper[data-sord="${sord}"]`,
		);
		if (!target || !scrollHost.value) return;

		// 미리보기 스크롤 컨테이너 기준 스크롤
		target.scrollIntoView({ behavior: 'smooth', block: 'center' });
	},
);

/** 저장하기 */
const onClickSave = async () => {
	const hasError = linkStore.validateTab(activeTab.value);
	if (hasError) {
		return;
	}

	if (activeTab.value === 'profile') {
		// 프로필 저장
		const { ok, message } = await linkStore.updateMultiProfile();
		if (ok) {
			alertText.value = message;
		} else {
			alertText.value = message;
		}
		confirmAlertRef.value?.open();
	} else if (activeTab.value === 'block') {
		// 링크 블럭 저장
		const { ok, message } = await linkStore.updateMultiLinkBlocks();
		if (ok) {
			alertText.value = message;
		} else {
			alertText.value = message;
		}
		confirmAlertRef.value?.open();
	} else if (activeTab.value === 'design') {
		// 디자인 저장
		const { ok, message } = await linkStore.updateMultiDesign();
		if (ok) {
			alertText.value = message;
		} else {
			alertText.value = message;
		}
		confirmAlertRef.value?.open();
	}
};
</script>

<style lang="scss" scoped>
.link-preview-wrapper-comp {
	position: sticky;
	top: 140px;
	margin-top: 12px;
	.phone-wrapper {
		width: 400px;
		.phone-frame {
			position: relative;
			width: 376px;
			height: 740px;
			border-radius: 40px;
			background: #fff;
			box-shadow: 0 0 0 12px #d6d6d6; // 핸드폰 테두리 느낌
			overflow: hidden;
			.screen-scrollable {
				position: relative;
				height: 100%;
				overflow-y: auto;
				-ms-overflow-style: none;
				&::-webkit-scrollbar {
					display: none;
				}
				.content-wrapper {
					width: 100%;
					min-height: 100%;
				}
			}
			.btn-03 {
				position: absolute;
				left: 50%;
				transform: translateX(-50%);
				bottom: 30px;
				display: flex;
				z-index: 50;
				width: 90%;
				height: 64px;
				padding: 0 var(--spacing-16, 16px);
				justify-content: center;
				align-items: center;
				align-self: stretch;
				border-radius: var(--spacing-12, 12px);
				background: var(--btn-color);
				border: 0;
				/* boxshadow/level2 */
				box-shadow:
					0 6px 10px 0 rgba(0, 0, 0, 0.08),
					0 10px 24px 0 rgba(0, 0, 0, 0.1);
				color: var(--btn-word-color);
				font: var(--typo-title-md-bold);
			}
		}
		.btn-save {
			width: 100%;
			margin-left: -12px;
			margin-top: 28px;
		}
	}
}
</style>
