/** 이메일 체크 */
export const validateEmail = email => {
	const emailRegexp = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
	return emailRegexp.test(email);
};

/** 비밀번호 체크 */
export const validatePassword = password => {
	const passwordRegexp = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
	return passwordRegexp.test(password);
};

// 아이디 체크 - 영문 + 숫자 + 특수문자 혼합 5자리 이상 20자리 이하
// 특수문자는 - , _ 만 가능
export const validateId = id => {
	const idRegexp = /^[a-zA-Z0-9-_]{5,20}$/;
	return idRegexp.test(id);
};

/** 빈값 체크*/
export const validateRequired = value => {
	return value.trim() !== '';
};

/** 최소 글자수 체크 */
export const validateMinLength = (value, minLength) => {
	return value.trim().length >= minLength;
};

/** 체크박스 필수 체크 */
export const validateCheckbox = value => {
	return value;
};

/** 휴대폰 번호 체크 */
export const validatePhone = phone => {
	if (!phone) {
		return false;
	}
	const phoneRegexp = /^(01[016789]{1})[0-9]{3,4}[0-9]{4}$/;
	return phoneRegexp.test(phone);
};

/** 이름 유효성 검사 */
export const validateName = name => {
	// 최소 2자 이상, 한글 또는 영문 대소문자만 허용, 공백은 제거 (공백 미허용)
	const nameRegexp = /^[a-zA-Z가-힣]{2,}$/;

	// 이름에서 공백을 제거한 후 유효성 검사
	return nameRegexp.test(name);
};

/** 홈페이지 주소 검사 */
export const validateHomepageUrl = url => {
	const regex =
		/^(https?:\/\/)?(?!.*[가-힣])[a-zA-Z0-9\-._~:/?#@!$&'()*+,;=%]+(\.[a-zA-Z]{2,})+.*$/;
	return regex.test(url);
};

/** Instagram URL (프로필/포스트/릴스/스토리) */
export const isInstagramUrl = url => {
	return /^https?:\/\/(www\.)?instagram\.com\/(p|reel|tv|stories|[A-Za-z0-9._%-]+)(\/|$)/.test(
		url.trim(),
	);
};

/** YouTube 영상 URL (watch/shorts/embed/youtu.be) */
export const isYouTubeVideoUrl = url => {
	return /^https?:\/\/(www\.)?(youtube\.com|youtu\.be)\/(watch\?v=|shorts\/|embed\/|[A-Za-z0-9_-]{6,})/.test(
		url.trim(),
	);
};

/** TikTok URL (m/vt/vm 서브도메인 포함) */
export const isTiktokUrl = url => {
	return /^https?:\/\/(www\.|m\.|vt\.|vm\.)?tiktok\.com\//.test(url.trim());
};

/** X(Twitter) 프로필 URL */
export const isXUrl = url => {
	return /^https?:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9._%-]+(\/|$)/.test(url.trim());
};

/** 네이버 블로그 URL */
export const isNaverBlogUrl = url => {
	return /^https?:\/\/(blog\.naver\.com|m\.blog\.naver\.com)\/[A-Za-z0-9._%-]+(\/|$)/.test(
		url.trim(),
	);
};
