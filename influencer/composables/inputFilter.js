// 숫자만
export const filterDigits = str => str.replace(/\D/g, '');

// 숫자 제거
export const removeDigits = str => str.replace(/[0-9]/g, '');

// 한글만
export const filterKorean = str => str.replace(/[^\uAC00-\uD7A3]/g, '');

// 한글 입력 제거
export const removeKorean = str => str.replace(/[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/g, '');

// 이메일 형식만 남기기
export const filterEmail = str => str.replace(/[^a-zA-Z0-9._%+-@]/g, '');

// 특수문자 제거
export const removeSpecial = str => str.replace(/[^a-zA-Z0-9]/g, '');

// 한글, 영문, 숫자만 허용 (특수문자/공백 제거)
export const allowKoreanEnglishNumberOnly = str => {
	return str.replace(/[^ㄱ-ㅎ가-힣a-zA-Z0-9]/g, '');
};

// 숫자에 천 단위 콤마 추가
export const addCommas = num => {
	// 숫자 또는 문자열을 입력받아 처리
	if (num === null || num === undefined) return '';

	// 숫자가 아닌 입력의 경우 우선 숫자만 필터링
	const numStr = typeof num === 'number' ? num.toString() : filterDigits(num);

	// 천 단위마다 콤마 추가
	return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

// 콤마가 포함된 문자열에서 콤마 제거하고 숫자만 반환
export const removeCommas = str => {
	if (typeof str !== 'string') return str;
	return str.replace(/,/g, '');
};

/**
 * 숫자를 한국어 표기법에 맞게 포맷팅하는 함수
 * - 천 단위 미만: 콤마만 표시 (예: 9,999)
 * - 만 단위(10,000 이상 ~ 1억 미만): 숫자 뒤 '만' 표기 (예: 12.4만, 2,413만)
 * - 억 단위(1억 이상): 숫자 뒤 '억' 표기 (예: 9억, 6.4억)
 * @param {number|string} value - 포맷팅할 숫자 값
 * @param {number} [decimalPlaces=1] - 만/억 단위 소수점 자릿수
 * @returns {string} 포맷팅된 문자열
 */
export const formatNumberUnit = (value, decimalPlaces = 1) => {
	// 값이 없거나 숫자로 변환할 수 없는 경우 처리
	if (value === null || value === undefined || isNaN(Number(value))) {
		return '0';
	}

	// 문자열을 숫자로 변환
	const num = typeof value === 'string' ? Number(value.replace(/,/g, '')) : Number(value);

	// 절대값 사용 (음수 처리를 위해)
	const absNum = Math.abs(num);
	const sign = num < 0 ? '-' : '';

	// 억 단위 (100,000,000 이상)
	if (absNum >= 100000000) {
		const billions = absNum / 100000000;
		// 정수인 경우 소수점 표시하지 않음
		if (billions % 1 === 0) {
			return `${sign}${billions}억`;
		}
		return `${sign}${billions.toFixed(decimalPlaces).replace(/\.0+$/, '')}억`;
	}

	// 만 단위 (10,000 이상 ~ 1억 미만)
	if (absNum >= 10000) {
		const tenThousands = absNum / 10000;
		// 1만 단위 이상일 때 콤마 추가
		if (tenThousands >= 1000) {
			return `${sign}${tenThousands.toLocaleString(undefined, { maximumFractionDigits: 0 })}만`;
		}
		// 정수인 경우 소수점 표시하지 않음
		if (tenThousands % 1 === 0) {
			return `${sign}${tenThousands}만`;
		}
		return `${sign}${tenThousands.toFixed(decimalPlaces).replace(/\.0+$/, '')}만`;
	}

	// 천 단위 이하는 콤마만 찍어서 반환
	return `${sign}${absNum.toLocaleString()}`;
};

// 휴대폰 번호 포맷팅 (자동 하이픈 추가)
export const formatPhoneNumber = value => {
	if (!value) return '';

	// 숫자만 추출
	const numbers = value.replace(/[^0-9]/g, '');

	// 길이에 따라 포맷팅
	if (numbers.length <= 3) {
		return numbers;
	} else if (numbers.length <= 7) {
		return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
	} else {
		return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`;
	}
};

// 휴대폰 번호에서 하이픈 제거 (API 전송용)
export const removePhoneFormat = value => {
	if (!value) return '';
	return value.replace(/-/g, '');
};

/***
  import { removeKorean } from '@/composables/input-filter.js';
 
const onInput = e => {
	const val = removeKorean(e.target.value);
	e.target.value = val;
	loginInfo.value.id = e.target.value;
};
 
 */
