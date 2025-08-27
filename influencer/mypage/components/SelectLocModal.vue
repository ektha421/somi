<template>
	<BaseModal ref="modal" size="sm" class="select-loc-modal">
		<template #icon>
			<BaseButton type="icon" size="md" @click="() => modal?.closeModal(false)">
				<template #icon>
					<img :src="'/images/svg/user-outlined.svg'" />
					<!-- 원하는 아이콘 사용 -->
				</template>
			</BaseButton>
		</template>
		<template #body>
			<div class="select-loc-wrapper">
				<div class="category-wrapper">
					<label> 공개여부 </label>
					<div class="options-wrapper">
						<BaseRadio
							v-for="item in radioOptions"
							:id="item.id"
							:key="item.id"
							v-model:radio-data="publicYn"
							:label="item.label"
							:value="item.value"
							name="cmpCtg"
						/>
					</div>
				</div>
				<div class="category-wrapper">
					<label> 지역 </label>
					<div class="loc-wrapper">
						<div class="loc-content">
							<div class="left-box">
								<div
									v-for="(loc, idx) in filteredLocList"
									:key="loc.cityType"
									class="left-item"
									:class="{ active: idx === selectedCityIdx }"
									@click="selectedCityIdx = idx"
								>
									{{ loc.cityType }}
								</div>
							</div>
							<div class="right-box">
								<template v-for="(locGroup, idx) in filteredLocList" :key="idx">
									<div
										v-show="selectedCityIdx === idx"
										v-for="city in locGroup.locListDto"
										:key="city.locNm"
										class="right-item"
										:class="{ active: selectedLocList.some(loc => loc.locCode === city.locCode) }"
										@click="selectLoc(city)"
									>
										{{ city.locNm }}

										<div class="check-icon"></div>
										<!-- <BaseCheckbox
											:id="`city-${city.locCode}`"
											:is-checked="selectedLocList.some(loc => loc.locCode === city.locCode)"
											mode="2"
											is-click
										/> -->
									</div>
								</template>
							</div>
						</div>
						<div class="selected-wrapper">
							<BaseTag
								v-for="(loc, idx) in selectedLocList"
								:key="idx"
								:label="loc.locFullNm"
								@click-icon="
									selectedLocList = selectedLocList.filter(item => item.locCode !== loc.locCode)
								"
							>
								<template #icon>
									<img src="/images/svg/icon-close-16.svg" alt="close" class="icon-close" />
								</template>
							</BaseTag>
						</div>
					</div>
				</div>
			</div>
		</template>
		<template #footer>
			<div class="footer-btn-wrapper">
				<BaseButton id="" size="md" type="outlined" label="초기화" @click="resetSelectLoc()" />
				<BaseButton id="" size="md" type="cta" label="저장하기" />
			</div>
		</template>
	</BaseModal>
</template>
<script setup lang="ts">
import { ref, nextTick } from 'vue';
import { useCampaignStore } from '~/stores/campaignStore';

import BaseModal from '~/components/common/BaseModal.vue';
import BaseRadio from '~/components/common/BaseRadio.vue';
import BaseButton from '~/components/common/BaseButton.vue';
import BaseTag from '~/components/common/BaseTag.vue';

const { locList } = useCampaignStore();
const campaignStore = useCampaignStore();
const toastStore = useToastStore();

interface RadioOption {
	id: string;
	label: string;
	value: string;
}
interface LocListDtoWithFullName extends LocListDto {
	locFullNm: string;
}

interface NewCityType {
	cityType: string;
	locListDto: LocListDtoWithFullName[];
}
const radioOptions = ref<RadioOption[]>([
	{
		id: 'public',
		label: '공개',
		value: 'Y',
	},
	{
		id: 'private',
		label: '비공개',
		value: 'N',
	},
]);

const filteredLocList = ref<NewCityType[]>([]);

const selectedCityIdx = ref<number>(0); // 선택된 도시 인덱스
const selectedLocList = ref<LocListDtoWithFullName[]>([]); // 선택된 지역 리스트

const publicYn = ref<string>('Y'); // 공개 여부

// ==================== 모달 ==================== //
// 모달 ref
const modal = ref<InstanceType<typeof BaseModal> | null>(null);

const openModal = async () => {
	resetSelectLoc();
	const result = await modal.value?.openModal({
		title: '거주 지역/활동 지역',
		hasIcon: true,
	});
	if (!result) {
	}
};

const selectLoc = (city: LocListDto) => {
	const hasLoc = selectedLocList.value.some(loc => loc.locCode === city.locCode);
	if (hasLoc) {
		selectedLocList.value = selectedLocList.value.filter(loc => loc.locCode !== city.locCode);
	} else {
		if (selectedLocList.value.length >= 3) {
			toastStore.addToast('지역은 최대 3개까지 선택 가능합니다', 'warning', undefined, 'center');
			return;
		} else {
			selectedLocList.value.push(city);

			nextTick(() => {
				const modalBody = document.querySelector('.modal-body');
				if (modalBody) {
					modalBody.scrollTop = modalBody.scrollHeight;
				}
			});
		}
		nextTick(() => {
			// 이 부분은 임시로 추가해서 문제가 해결되는지 확인
		});
	}
};
// 지역 선택 초기화
const resetSelectLoc = () => {
	selectedLocList.value = [];
	selectedCityIdx.value = 0; // 첫 번째 도시로 초기화
};
onMounted(() => {
	campaignStore.setLocList();
	filteredLocList.value = locList
		.filter(loc => {
			return loc.cityType !== '전국';
		})
		.map(loc => {
			const hasTotal = loc.locListDto.some(dto => dto.locNm === '전체');
			let newLocListDto = loc.locListDto;

			if (hasTotal && loc.locListDto.length > 1) {
				newLocListDto = loc.locListDto.filter(dto => dto.locNm !== '전체');
			}

			// '전체'가 남아있든, 없든 각각에 대해 locFullNm 추가
			newLocListDto = newLocListDto.map(dto => ({
				...dto,
				locFullNm: dto.locNm === '전체' ? `${loc.cityType} 전체` : dto.locNm,
			}));

			return {
				...loc,
				locListDto: newLocListDto,
			};
		});
});

defineExpose({ openModal });
</script>

<style lang="scss" scoped>
.select-loc-wrapper {
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: var(--spacing-32);
	align-self: stretch;

	> div {
		width: 100%;
		label {
			color: var(--color-text-default);
			font: var(--typo-body-md-bold);
		}
		.options-wrapper {
			margin-top: var(--spacing-8);
			display: flex;
			gap: var(--spacing-8);
		}
		.loc-wrapper {
			margin-top: var(--spacing-8);
			display: flex;
			flex-direction: column;
			gap: var(--spacing-16);

			.loc-content {
				display: flex;
				width: 100%;
				height: 335px;
				box-sizing: border-box;
				font: var(--typo-body-md);
				overflow: hidden;

				border-radius: var(--borderRadius-md, 12px);
				border: 1px solid var(--color-border-subtle, #ebebeb);

				.left-box {
					display: flex;
					flex-direction: column;
					align-items: flex-start;
					flex-shrink: 0;
					align-self: stretch;
					background: var(--color-layer-neutral-02, #fafafa);
					width: 120px;
					overflow-y: auto;

					&::-webkit-scrollbar {
						display: none;
					}
					-ms-overflow-style: none;
					scrollbar-width: none;
					.left-item {
						cursor: pointer;
						display: flex;
						min-height: 50px;
						padding: 0px var(--spacing-20, 20px);
						align-items: center;
						gap: var(--spacing-8, 8px);
						align-self: stretch;
						&.active {
							color: var(--color-text-default);
							font: var(--typo-body-md-bold);
							pointer-events: none;
							background: var(--color-interaction-selected, rgba(0, 0, 0, 0.06));
						}
					}
				}
				.right-box {
					flex-grow: 1;
					height: 530px;
					padding-bottom: var(--app-padding-bottom, 0px);
					overflow: auto;
					&::-webkit-scrollbar {
						display: none;
					}
					-ms-overflow-style: none;
					scrollbar-width: none;
					.right-item {
						cursor: pointer;
						display: flex;
						height: 50px;
						margin: 2px 4px;
						padding: 0px var(--spacing-12) 0px var(--spacing-16);
						justify-content: space-between;
						align-items: center;
						gap: var(--spacing-8, 8px);
						border-radius: var(--spacing-12, 12px);
						&:hover {
							background: var(--color-interaction-surface-hover);
						}
						&:active {
							background: var(--color-interaction-surface-press);
						}
						&.active {
							color: var(--color-text-accent);
							font: var(--typo-body-md-bold);
							.check-icon {
								border-color: transparent;
								background: url('/images/svg/checkbox-active.svg') no-repeat center / contain;
							}
						}
						.check-icon {
							min-width: 24px;
							height: 24px;
							background: url('/images/svg/checkbox-default.svg') no-repeat center / contain;
						}
					}
				}
			}
			.selected-wrapper {
				display: flex;
				align-items: flex-start;
				align-content: flex-start;
				gap: 8px var(--spacing-8, 8px);
				flex-wrap: wrap;
			}
		}
	}
}
.footer-btn-wrapper {
	display: flex;
	align-items: center;
	gap: var(--spacing-12);
	width: 100%;
	padding: var(--spacing-16) var(--spacing-32) var(--spacing-40);
	box-sizing: border-box;

	button {
		flex: 1;
	}
}
</style>
