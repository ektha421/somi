declare global {
	/**======= 멀티링크 프로필, 디자인 조회 데이터 ========*/
	// 디자인 관련 타입
	export interface LinkDesign {
		designSeq: number;
		pageBckgType: 'COLOR' | 'DRCT' | 'RCM';
		pageBckgImgUrl: string | null;
		pageBckgImgNm: string | null;
		pageBckgColor: string | null;
		pageBckgImgSeq: number | null;
		pageBckgImgSize?: string | null;
		wordColor: string | null;
		blockBtnStyle: '01' | '02' | '03';
		blockColor: string | null;
		blockWordColor: string | null;
		lineColor: string | null;
		btnColor: string | null;
		btnWordColor: string | null;
	}

	// 프로필 타입
	export interface LinkProfile {
		mltlnSeq: number;
		link: string;
		profileStyle: '01' | '02' | '03' | '04';
		profileImgType: 'EMTC' | 'IMG';
		profileImgUrl: string | null;
		profileImgNm: string | null;
		profileImgSize?: string | null;
		profileEmtc: string | null;
		profileBckgType: 'DRCT' | 'RCM' | 'COLOR';
		profileBckgImgUrl: string | null;
		profileBckgImgNm: string | null;
		profileBckgColor: string | null;
		profileBckgImgSeq: number | null;
		profileBckgImgSize?: string | null;
		name: string;
		dscr: string;
		instgUrl: string | null;
		naverBlogUrl: string | null;
		ytbUrl: string | null;
		tiktokUrl: string | null;
		xurl: string | null;
	}

	// 프로필, 디자인 데이터
	export interface MultiLinkProfileDesign extends LinkProfile {
		design: LinkDesign;
	}

	// 추천 배경 프로필 목록
	export interface ProfileBckg {
		fileSeq: number;
		filePath: string;
		orgFileNm: string;
	}

	// 추천 배경 페이지 목록
	export interface PageBckgList {
		fileSeq: number;
		filePath: string;
		orgFileNm: string;
	}

	/**======= 수정용 멀티 링크 타입 ========*/
	// FAQ 상세
	export interface FaqDetail {
		seq: number | null;
		faqSeq: number;
		sortOrd: number;
		qstn: string;
		answ: string;
	}

	// 문의 버튼 위치
	export type InquiryBtnPosition = '01' | '02' | '03'; // 블록 / 하단고정 / 상단고정

	// 텍스트 정렬
	export type TextAlign = 'L' | 'C' | 'R';

	// 링크 스타일
	export type LinkStyle = '01' | '02' | '03';

	// 구분선 스타일
	export type LineStyle = '01' | '02' | '03' | '04' | '05';

	// 문의 채널
	export type InquiryChannel = 'MAIL' | 'LINK';

	// 공통 블록 타입
	export interface BaseBlock {
		type: 'FAQ' | 'IMAGE' | 'INQUIRY' | 'LINE' | 'LINK' | 'MAP' | 'SEARCH' | 'TEXT' | 'VIDEO';
		sortOrd: number;
		visibleYn: 'Y' | 'N';
		seq?: number | null;
	}

	// FAQ 블록
	export interface FaqBlock extends BaseBlock {
		dscr: string;
		faqDtlList: FaqDetail[];
	}

	// 이미지 블록
	export interface ImageBlock extends BaseBlock {
		moveUrl: string;
		fileKey: string;
	}

	// 문의 블록
	export interface InquiryBlock extends BaseBlock {
		inquiryBtnPstn: InquiryBtnPosition[];
		btnWord: string;
		inquiryChannel: InquiryChannel;
		inquiryChannelUrl: string;
	}

	// 구분선 블록
	export interface DividerBlock extends BaseBlock {
		mltlnLineStyle: LineStyle;
	}

	// 일반 링크 블록
	export interface LinkBlock extends BaseBlock {
		linkStyle: LinkStyle;
		titl: string;
		moveUrl: string;
		fileKey: string;
	}

	// 지도 블록
	export interface MapBlock extends BaseBlock {
		dscr: string;
		addr: string;
		dtlAddr: string;
		mapLinkUrl: string;
	}

	// 검색 블록
	export interface SearchBlock extends BaseBlock {}

	// 텍스트 블록
	export interface TextBlock extends BaseBlock {
		text: string;
		textAlign: TextAlign;
	}

	// 동영상 블록
	export interface VideoBlock extends BaseBlock {
		videoUrl: string;
	}

	// 유니언 타입으로 전체 blockList 정의
	export type BlockItem =
		| FaqBlock
		| ImageBlock
		| InquiryBlock
		| DividerBlock
		| LinkBlock
		| MapBlock
		| SearchBlock
		| TextBlock
		| VideoBlock;

	// 최종 전체 구조
	export interface MltlnData {
		mltlnSeq: number;
		blockList: BlockItem[];
		deleteList: {
			type: 'LINK';
			seq: number;
		}[];
	}

	// 블록 타입 목록
	export interface BlockType {
		blockTypeSeq: number;
		blockNm: string;
		blockDscr: string;
		blockImgPath: string;
		sortOrd: number;
	}

	// 블록들 이미지 모음
	export interface BlockImage {
		file: File;
		fileKey: number;
	}

	/**======= 조회용 링크 블록  데이터 ========*/
	// blockType별 조회 전용 블록들
	export interface BaseBlockRes {
		blockType: 'FAQ' | 'IMAGE' | 'INQUIRY' | 'LINE' | 'LINK' | 'MAP' | 'SEARCH' | 'TEXT' | 'VIDEO';
		sortOrd: number;
		visibleYn: 'Y' | 'N';
		blockSeq?: number | null; // 검색 블록엔 없을 수 있음
		delYn?: 'Y' | 'N';
	}

	/** FAQ 상세 조회 */
	export interface FaqDetailRes {
		seq: number | null; // 신규 등록 시 null
		faqSeq: number;
		sortOrd: number;
		qstn: string;
		answ: string;
	}

	/** FAQ 블록 */
	export interface FaqBlockRes extends BaseBlockRes {
		blockType: 'FAQ';
		dscr: string;
		faqDtlList: FaqDetailRes[];
	}

	/** 이미지 블록 */
	export interface ImageBlockRes extends BaseBlockRes {
		blockType: 'IMAGE';
		mediaImg: number;
		imgUrl: string;
		imgNm: string;
		imgSize: string; // "0.02 MB"
		moveUrl: string | null;
	}

	/** 링크 블록 */
	export interface LinkBlockRes extends BaseBlockRes {
		blockType: 'LINK';
		linkImg: number | null;
		linkStyle: '01' | '02' | '03';
		imgUrl: string | null;
		imgNm: string | null;
		imgSize: string | null; // e.g., "0.81 MB"
		titl: string;
		moveUrl: string;
	}

	/** 텍스트 블록 */
	export interface TextBlockRes extends BaseBlockRes {
		blockType: 'TEXT';
		text: string;
		textAlign: 'L' | 'C' | 'R';
	}

	/** 지도 블록 */
	export interface MapBlockRes extends BaseBlockRes {
		blockType: 'MAP';
		dscr: string;
		addr: string;
		dtlAddr: string;
		mapLinkUrl: string;
	}

	/** 구분선 블록 */
	export interface LineBlockRes extends BaseBlockRes {
		blockType: 'LINE';
		lineStyle: '01' | '02' | '03' | '04' | '05';
	}

	/** 검색 블록 */
	export interface SearchBlockRes extends BaseBlockRes {
		blockType: 'SEARCH';
		// 현재 응답에는 별도 필드 없음
	}

	/** 문의 블록 */
	export interface InquiryBlockRes extends BaseBlockRes {
		blockType: 'INQUIRY';
		inquiryBtnPstn: ('01' | '02' | '03')[];
		btnWord: string;
		inquiryChannel: 'MAIL' | 'LINK';
		inquiryChannelUrl: string;
	}

	/** 동영상 블록 */
	export interface VideoBlockRes extends BaseBlockRes {
		blockType: 'VIDEO';
		videoUrl: string;
		videoTitl: string | null;
	}

	/** 전체 블록 유니언 */
	export type BlockItemRes =
		| FaqBlockRes
		| ImageBlockRes
		| LinkBlockRes
		| TextBlockRes
		| MapBlockRes
		| LineBlockRes
		| SearchBlockRes
		| InquiryBlockRes
		| VideoBlockRes;

	export interface MultiLinkDataRes {
		mltlnSeq: number;
		userKey: string;
		blockList: BlockItemRes[];
	}

	/** 카카오 주소 데이터 */
	export interface AddressData {
		address: string;
		addressEnglish: string;
		addressType: 'R' | 'J';
		apartment: string;
		autoJibunAddress: string;
		autoJibunAddressEnglish: string;
		autoRoadAddress: string;
		autoRoadAddressEnglish: string;
		bcode: string;
		bname: string;
		bname1: string;
		bname1English: string;
		bname2: string;
		bname2English: string;
		bnameEnglish: string;
		buildingCode: string;
		buildingName: string;
		hname: string;
		jibunAddress: string;
		jibunAddressEnglish: string;
		noSelected: string;
		postcode: string;
		postcode1: string;
		postcode2: string;
		postcodeSeq: string;
		query: string;
		roadAddress: string;
		roadAddressEnglish: string;
		roadname: string;
		roadnameCode: string;
		roadnameEnglish: string;
		sido: string;
		sidoEnglish: string;
		sigungu: string;
		sigunguCode: string;
		sigunguEnglish: string;
		userLanguageType: 'K' | 'E';
		userSelectedType: 'R' | 'J';
		zonecode: string;
	}
}
