<template>
	<div class="mypage-profile-page" :class="{ mobile: isMobile }">
		<PageTitle title="내정보" />

		<div class="content-wrapper">
			<div class="form-wrapper">
				<table v-if="!isMobile" class="inquiry-form">
					<tbody>
						<tr class="form-row">
							<td class="form-label">
								<span class="label-text"
									>프로필 <svgo-icon-tooltip filled class="icon-tooltip1"
								/></span>
								<BaseTooltip
									text="이 프로필은 커뮤니티에서 사용 되어져요"
									position="bottom"
									target-selector=".icon-tooltip1"
									width="200px"
									:gap="12"
								/>
							</td>
							<td class="form-input">
								<button class="btn-profile" @click="openPopupProfileImage">
									<div v-if="!myInfo.profileImg" class="default-image">
										<svgo-profile-image filled class="profile-icon" />
										<svgo-plus-outlined class="icon-plus" />
									</div>
									<div v-else class="default-image">
										<img
											:src="myInfo.profileImg"
											alt="uploaded image"
											@error="e => (e.target.src = '/images/svg/profile-image.svg')"
										/>
										<svgo-plus-outlined class="icon-plus" />
									</div>
								</button>
								<!-- 숨겨진 파일 입력 요소 추가 -->
								<input
									ref="fileInput"
									type="file"
									accept="image/*"
									style="display: none"
									@change="handleFileChange"
								/>
								<ImageChangePopup
									ref="ImageChangePopupRef"
									class="image-popup"
									:selected-image="myInfo.profileImg"
									@select-image="handleSelectImage"
									@delete-image="handleDeleteImage"
								/>
							</td>
						</tr>
						<tr class="form-row">
							<td class="form-label">
								<span class="label-text">가입일</span>
							</td>
							<td class="form-input">
								<BaseInput v-model:input-data="formattedJoinDate" readonly />
							</td>
						</tr>
						<tr class="form-row">
							<td class="form-label">
								<span class="label-text">이메일</span>
							</td>
							<td class="form-input">
								<BaseInput v-model:input-data="email" readonly />
							</td>
						</tr>
						<tr class="form-row">
							<td class="form-label">
								<span class="label-text">SNS 간편 로그인</span>
							</td>
							<td class="form-input">
								<ul class="sns-list">
									<li v-for="(item, index) in myInfo.smplLoginInfoList" :key="index">
										<svgo-kakao-logo
											v-if="item.smplLoginType === 'KAKAO'"
											filled
											class="icon-account"
										/>
										<svgo-naver-logo
											v-else-if="item.smplLoginType === 'NAVER'"
											filled
											class="icon-account"
										/>
										<svgo-apple-logo
											v-else-if="item.smplLoginType === 'APPLE'"
											filled
											class="icon-account"
										/>
										<svgo-google-logo
											v-else-if="item.smplLoginType === 'GOOGLE'"
											filled
											class="icon-account"
										/>
										<span class="sns-label">{{ getLabel(item.smplLoginType) }}</span>
									</li>
								</ul>
							</td>
						</tr>
						<tr class="form-row">
							<td class="form-label">
								<span class="label-text">닉네임</span>
							</td>
							<td class="form-input">
								<BaseInput
									v-model:input-data="myInfo.ncknm"
									placeholder="닉네임을 입력해주세요"
									:error-message="errorNcknm"
									:max-length="12"
									@input="handleNickNmInput"
								/>
							</td>
						</tr>
						<tr class="form-row">
							<td class="form-label">
								<span class="label-text">휴대폰 번호</span>
							</td>
							<td class="form-input">
								<BaseInput
									v-model:input-data="phone"
									:error-message="errorPhone"
									placeholder="'-'없이 숫자만 입력해주세요"
									@input="handlePhoneInput"
								/>
							</td>
						</tr>
					</tbody>
				</table>
				<div v-else class="mobile-form">
					<div class="profile-box">
						<button class="btn-profile" @click="openPopupProfileImage">
							<div v-if="!myInfo.profileImg" class="default-image">
								<svgo-profile-image filled class="profile-icon" />
								<svgo-plus-outlined class="icon-plus" />
							</div>
							<div v-else class="default-image">
								<img :src="myInfo.profileImg" alt="uploaded image" />
								<svgo-plus-outlined class="icon-plus" />
							</div>
						</button>
						<!-- 숨겨진 파일 입력 요소 추가 -->
						<input
							ref="fileInput"
							type="file"
							accept="image/*"
							style="display: none"
							@change="handleFileChange"
						/>
						<ImageChangePopup
							ref="ImageChangePopupRef"
							class="image-popup"
							:class="{ 'no-image': !myInfo.profileImg }"
							:selected-image="myInfo.profileImg"
							@select-image="handleSelectImage"
							@delete-image="handleDeleteImage"
						/>
					</div>
					<p class="notice">이 프로필은 커뮤니티에서 사용 되어져요</p>
					<div class="form-box">
						<BaseInput v-model:input-data="formattedJoinDate" readonly label="가입일" />
					</div>
					<div class="form-box">
						<BaseInput v-model:input-data="email" readonly label="이메일" />
					</div>
					<div class="form-box">
						<div class="label-text">SNS 간편 로그인</div>
						<div class="form-input">
							<ul class="sns-list">
								<li v-for="(item, index) in myInfo.smplLoginInfoList" :key="index">
									<svgo-kakao-logo
										v-if="item.smplLoginType === 'KAKAO'"
										filled
										class="icon-account"
									/>
									<svgo-naver-logo
										v-else-if="item.smplLoginType === 'NAVER'"
										filled
										class="icon-account"
									/>
									<svgo-apple-logo
										v-else-if="item.smplLoginType === 'APPLE'"
										filled
										class="icon-account"
									/>
									<svgo-google-logo
										v-else-if="item.smplLoginType === 'GOOGLE'"
										filled
										class="icon-account"
									/>
									<span class="sns-label">{{ getLabel(item.smplLoginType) }}</span>
								</li>
							</ul>
						</div>
					</div>

					<div class="form-box">
						<BaseInput
							v-model:input-data="myInfo.ncknm"
							placeholder="닉네임을 입력해주세요"
							:error-message="errorNcknm"
							label="닉네임"
							:max-length="12"
							@input="handleNickNmInput"
						/>
					</div>
					<div class="form-box">
						<BaseInput
							v-model:input-data="phone"
							placeholder="'-'없이 숫자만 입력해주세요"
							:error-message="errorPhone"
							label="휴대폰 번호"
							type="tel"
							@input="handlePhoneInput"
						/>
					</div>
				</div>
				<div class="button-wrapper" :class="{ mobile: isMobile }">
					<BaseButton type="link" size="md" label="회원탈퇴" @click="openWithdrawUser" />
					<BaseButton type="cta" size="md" label="내정보 수정하기" @click="updateMyInfo" />
				</div>
			</div>
		</div>

		<!-- s: 탈퇴 팝업 -->
		<WithdrawUserModal ref="withdrawUserModal" />
		<!-- e: 탈퇴 팝업 -->
	</div>
</template>

<script setup lang="ts">
import BaseInput from '~/components/common/BaseInput.vue';
import BaseButton from '~/components/common/BaseButton.vue';
import BaseTooltip from '~/components/common/BaseTooltip.vue';
import ImageChangePopup from './components/ImageChangePopup.vue';
import WithdrawUserModal from './components/WithdrawUserModal.vue';
import {
	formatPhoneNumber,
	removePhoneFormat,
	filterDigits,
	allowKoreanEnglishNumberOnly,
} from '~/composables/inputFilter';

useSeoMeta({
	title: '내정보 | 라운드클럽',
	description: '라운드클럽에 가입한 내 소중한 정보를 확인해보세요',
	ogTitle: '내정보 | 라운드클럽',
	ogDescription: '라운드클럽에 가입한 내 소중한 정보를 확인해보세요',
	ogImage: 'https://www.rroundclub.com/images/png/shared-img.png',
});

// 한글 입력 관련 상태와 핸들러
const toastStore = useToastStore();
const globalStore = useGlobalStore();
const { isMobile } = storeToRefs(globalStore);
const mypageStore = useMypageStore();
const { mypageData } = storeToRefs(mypageStore);
const loginStore = useLoginStore();

const withdrawUserModal = ref<InstanceType<typeof WithdrawUserModal> | null>(null); // 회원 탈퇴 모달
const myInfo: ComputedRef<Partial<MypageData>> = computed(() => mypageData.value ?? {});
const fileInput = ref<HTMLInputElement | null>(null); // 파일 입력 요소 참조
const profileImg = ref<File | null>(); // 이미지 파일
const email = ref<string>(''); // 이메일
const phone = ref<string>(''); // 휴대폰번호
const errorNcknm = ref<string>(''); // 닉네임 에러메시지
const errorPhone = ref<string>(''); // 휴대폰번호 에러메시지
const originalNickname = ref<string>(''); // 원본 닉네임

const getLabel = (type: string) => {
	switch (type) {
		case 'KAKAO':
			return 'Kakao';
		case 'NAVER':
			return 'Naver';
		case 'APPLE':
			return 'Apple';
		case 'GOOGLE':
			return 'Google';
	}
};

/** === 프로필 이미지 관련 로직 === */
/** 이미지 선택 및 삭제 팝업 */
const ImageChangePopupRef = ref();
const openPopupProfileImage = () => {
	ImageChangePopupRef.value.open();
};

/** 이미지 파일 선택창 열기 */
const handleSelectImage = () => {
	ImageChangePopupRef.value.close();
	fileInput.value?.click();
};

/** 파일 선택 핸들러 */
const handleFileChange = (event: Event) => {
	const target = event.target as HTMLInputElement;
	if (target.files && target.files.length > 0) {
		convertImage(target.files[0]);
	}
};

/** 이미지 삭제 */
const handleDeleteImage = () => {
	myInfo.value.profileImg = null;
	profileImg.value = null;
	ImageChangePopupRef.value.close();
};

/** 이미지 파일 변환 */
const convertImage = (file: File) => {
	myInfo.value.profileImg = getImageUrl(file);
	profileImg.value = file;
};

/** 이미지 URL 생성 함수 */
const getImageUrl = (file: File) => {
	return URL.createObjectURL(file);
};

/** 가입일 포맷팅 */
const formattedJoinDate = ref<string>('');
watch(
	() => mypageData.value?.joinDate,
	newJoinDate => {
		if (newJoinDate) {
			// 원본 데이터는 그대로 유지
			const date = newJoinDate.split('-');
			formattedJoinDate.value = date[0] + '년 ' + date[1] + '월 ' + date[2] + '일';
		}
	},
	{ immediate: true },
);

/** 휴대폰 번호, 이메일 포맷팅 */
const inputDataInit = () => {
	if (mypageData.value) {
		originalNickname.value = mypageData.value.ncknm;
		const phoneNum = mypageData.value.phone;
		if (phoneNum && phoneNum.includes(' ')) {
			// 공백이 있을 때 (국가코드 포함 형식)
			const parts = phoneNum.split(' ');
			if (parts[0].includes('82')) {
				// 대한민국 국가코드일 때
				const parts2 = parts[1].split('-');
				phone.value = formatPhoneNumber('010' + parts2[1] + parts2[2]);
			} else {
				// 해외 국가코드일 때
				phone.value = parts[1];
			}
		} else {
			// 공백 없이 숫자만 있는 경우
			if (phoneNum && phoneNum.startsWith('82')) {
				// 대한민국 국가코드로 시작하는 경우
				const localNumber = phoneNum.replace(/^82/, '010');
				phone.value = formatPhoneNumber(localNumber);
			} else {
				// 그냥 국내 번호 형식으로 들어온 경우 (ex. 01011112222)
				phone.value = formatPhoneNumber(phoneNum);
			}
		}
		if (mypageData.value?.email) {
			email.value = mypageData.value.email;
		}
	}
};

/** 휴대폰 번호 입력 처리
 * 숫자만 입력 가능
 */
const handlePhoneInput = (value: string) => {
	// 숫자만 입력 가능
	const numbersOnly = filterDigits(value);
	phone.value = formatPhoneNumber(numbersOnly);
	// 휴대폰 번호 하이픈 없는 형태로 저장
	myInfo.value.phone = removePhoneFormat(phone.value);
};

// 닉네임 입력 처리 함수 수정
const handleNickNmInput = value => {
	// myInfo가 존재하는지 확인
	if (!myInfo.value) return;

	// 조합 중이 아닐 때만 필터링 적용
	myInfo.value.ncknm = allowKoreanEnglishNumberOnly(value).slice(0, 12);
};

/** 내 정보 수정 */
const updateMyInfo = async () => {
	errorNcknm.value = '';
	errorPhone.value = '';

	// 닉네임 변동 없을 때는 서버에 전송할 객체에서 해당 필드 제외
	const dataToSend = { ...myInfo.value };
	if (dataToSend.ncknm === originalNickname.value) {
		delete dataToSend.ncknm; // 또는 null로 설정
	}

	// 휴대폰번호 11자리 미만일 때
	if (myInfo.value.phone?.length !== 11) {
		errorPhone.value = '휴대폰 번호를 확인해주세요';
		return;
	}

	try {
		const result = await mypageStore.updateMypageInfo(
			dataToSend as MypageData,
			profileImg.value as File,
		);

		if (result.success) {
			toastStore.addToast('수정이 완료되었습니다', 'success');
			await mypageStore.getMypageInfo();
			// 로그인 스토어의 닉네임도 변경
			await loginStore.getUserInfo();
		} else {
			// 서버에서 받은 에러 메시지 표시
			errorNcknm.value = result.message || '이미 사용중인 닉네임입니다';
		}
	} catch (error) {
		console.error('Failed to update profile:', error);
		toastStore.addToast('수정 중 오류가 발생했습니다', 'error');
	}
};

/** 회원 탈퇴 팝업 열기 */
const openWithdrawUser = async () => {
	withdrawUserModal.value?.openModal();
};

onMounted(async () => {
	// 마이페이지 정보 가져오기
	await mypageStore.getMypageInfo();
	inputDataInit();
});

definePageMeta({
	middleware: 'auth',
});
</script>

<style lang="scss" scoped>
.mypage-profile-page {
	.content-wrapper {
		margin-top: 40px;
		.form-wrapper {
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			align-self: stretch;
			.inquiry-form {
				width: 100%;
				border-top: 1px solid var(--color-border-subtle, #ebebeb);
				border-spacing: 0;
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
						position: relative;
						padding: var(--spacing-20, 20px);
						align-items: center;
						flex: 1 0 0;
						.btn-profile {
							border: 0;
							background-color: transparent;
							.default-image {
								position: relative;
								width: 64px;
								height: 64px;
								.profile-icon {
									width: 100%;
									height: 100%;
									border-radius: 50%;
								}
								img {
									width: 100%;
									height: 100%;
									border-radius: 50%;
									object-fit: cover;
								}
								.icon-plus {
									position: absolute;
									z-index: 5;
									right: 2px;
									bottom: 3px;
									width: 16px;
									height: 16px;
									border-radius: 12px;
									background: var(--color-layer-neutral-05, #363636);
									color: #fff !important;
								}
							}
						}

						.sns-list {
							li {
								margin-right: 16px;
								.sns-label {
									margin-left: 8px;
									font: var(--typo-body-lg);
								}
							}
						}
					}
				}
			}
			.button-wrapper {
				display: flex;
				width: 100%;
				padding-top: var(--spacing-20, 20px);
				align-items: center;
				justify-content: space-between;

				&.mobile {
					display: unset;
					text-align: right;
					.button-comp {
						&.link {
							margin: 20px 0 40px;
						}
						&.cta {
							width: 100%;
						}
					}
				}
			}
		}
	}
	// 모바일 화면
	&.mobile {
		padding: 0 16px 24px 16px;
		gap: var(--spacing-32, 32px);
		align-self: stretch;
		.content-wrapper {
			margin-top: 0;
			.mobile-form {
				display: flex;
				flex-direction: column;
				align-items: flex-start;
				gap: var(--spacing-20, 20px);
				align-self: stretch;
				justify-content: center;
				.notice {
					width: 100%;
					font: var(--typo-caption-md-default);
					color: var(--color-text-subtler, #6d6d6d);
					text-align: center;
				}
				.profile-box {
					display: flex;
					justify-content: center;
					position: relative;
					width: 100%;
					.image-popup {
						width: 130px;
						left: 50%;
						bottom: -90px;
						&.no-image {
							bottom: -55px;
						}
					}
					.btn-profile {
						position: relative;
						border: 0;
						background-color: transparent;
						width: 64px;
						height: 64px;
						.default-image {
							position: relative;
							width: 100%;
							height: 100%;
							.profile-icon {
								width: 100%;
								height: 100%;
								border-radius: 50%;
							}
							img {
								width: 100%;
								height: 100%;
								border-radius: 50%;
								object-fit: cover;
							}
							.icon-plus {
								position: absolute;
								z-index: 5;
								right: 2px;
								bottom: 3px;
								width: 16px;
								height: 16px;
								border-radius: 12px;
								background: var(--color-layer-neutral-05, #363636);
								color: #fff !important;
							}
						}
					}
				}
				.form-box {
					width: 100%;
					.label-text {
						margin-bottom: 8px;
						font: var(--typo-label-md-bold);
					}
					.sns-label {
						margin-left: 8px;
					}
				}
			}
		}
	}
}
</style>
