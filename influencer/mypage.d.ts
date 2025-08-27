declare global {
	// ==================== 알림 설정  ==================== //
	interface AlarmItem {
		plannerYn: 'Y' | 'N'; // "Y" 또는 "N"
		cmpYn: 'Y' | 'N'; // "Y" 또는 "N"
		cmpInstgYn: 'Y' | 'N'; // "Y" 또는 "N"
		cmpNaverYn: 'Y' | 'N'; // "Y" 또는 "N"
		cmpCtg: string; // 예: "01"
		locCode: number | null; // 예: 1
		eventYn: 'Y' | 'N'; // "Y" 또는 "N"
		noticeYn: 'Y' | 'N'; // "Y" 또는 "N"
		mrktYn: 'Y' | 'N'; // "Y" 또는 "N"
		emailAlarmYn: 'Y' | 'N'; // "Y" 또는 "N"
		smsAlarmYn: 'Y' | 'N'; // "Y" 또는 "N"
		kakaoAlarmYn: 'Y' | 'N'; // "Y" 또는 "N"
		appAlarmYn: 'Y' | 'N'; // "Y" 또는 "N"
		mntzYn: 'Y' | 'N'; // "Y" 또는 "N"
		phone: string; // 예: "01012345678: 암호화 값(sUlHBdzF8plKoFbXU16YkQ==)"
	}

	/** 마이페이지 내정보 조회 응답 데이터 */
	interface LoginInfo {
		smplLoginType: 'NAVER' | 'KAKAO' | 'APPLE' | 'GOOGLE';
		smplLoginId: string;
	}
	interface MypageData {
		smplLoginInfoList: LoginInfo[];
		email: string | null;
		gender: 'M' | 'F';
		birthYear: string;
		birthDay: string;
		phone: string | null;
		profileImg: string | null;
		ncknm: string;
		joinDate: string;
		encKey?: string;
		iv?: string;
	}

	/** 마이페이지 SNS 연결 조회 응답 데이터 */
	interface MySnsListData {
		snsType: string;
		snsAcntSeq: number;
		instgId: string;
		snsAcntId: string;
		mainAcntYn: string;
		regDate: string;
		profileImgUrl: string;
		validYn: string;
	}

	/** 마이페이지 알림 설정 조회 응답 데이터 */
	export interface AlarmData {
		userKey?: string;
		plannerYn: string;
		cmpYn: string;
		cmpInstgYn?: string;
		cmpNaverYn?: string;
		cmpYtbYn?: string;
		cmpTiktokYn?: string;
		cmpEtcYn?: string;
		cmpCtg?: string;
		locCode?: number;
		eventYn: string;
		noticeYn: string;
		mrktYn: string;
		mrktDate?: string; // ISO 날짜 문자열
		mntzYn: string;
		emailAlarmYn: string;
		emailAlarmDate?: string;
		smsAlarmYn: string;
		smsAlarmDate?: string;
		kakaoAlarmYn: string;
		kakaoAlarmDate?: string;
		appAlarmYn: string;
		appAlarmDate?: string;
		regDate?: string;
		modDate?: string;
	}

	interface SettingsData {
		noticeYn: string;
		mrktYn: string;
		plannerYn: string;
		mntzYn: string;
		cmpYn: string;
		eventYn: string;
		emailAlarmYn: string;
		smsAlarmYn: string;
		kakaoAlarmYn: string;
		appAlarmYn?: string;
	}
}

export {};
