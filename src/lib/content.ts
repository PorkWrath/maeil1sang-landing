export const COPY = {
  brand: "매일한상",
  contactBtn: "문의하기",
  menuAria: "메뉴",
  heroBadge: "대구 프리미엄 도시락",
  heroTitle1: "공장에서 나온 도시락 말고,",
  heroTitleHighlight: "사장이 직접 만든",
  heroTitle2: "도시락",
  heroSubtitle: "대구 직장인 200곳이 선택한 이유가 있습니다",
  heroCta: "전화 문의",
  heroScroll: "더 알아보기",
  statsTitle: "숫자로 보는 신뢰",
  statsPartners: "식자재 파트너: 삼성웰스토리 · 현대그린푸드 · 동원홈푸드",
  statsDelivery:
    "에서 매일 아침 신선한 식재료를 받습니다",
  storyPhoto: "사장님 사진",
  storyTitle: "저는 매일 새벽에 일어납니다",
  storyP1: "대기업 급식회사의 공장식 도시락이 싫었습니다.",
  storyP2: "직접 먹고 싶은 도시락을 만들기 위해 시작했습니다.",
  storyP3: "삼성웰스토리, 현대그린푸드, 동원홈푸드에서",
  storyP4: "매일 아침 신선한 식재료를 받아 직접 조리합니다.",
  storyHighlight: "사장이 직접 만들고, 사장이 직접 책임집니다.",
  compareTitle: "대기업 급식 vs 매일한상",
  compareSubtitle: "왜 대구 직장인 200곳이 매일한상을 선택했을까요?",
  compareColItem: "항목",
  compareColCorp: "대기업 급식",
  compareColUs: "매일한상",
  vague: "애매",
  featuresTitle: "매일한상만의 강점",
  lineupTitle: "매일한상의 메뉴 라인업",
  lineupSubtitle:
    "직장인 점심부터 행사·위탁급식까지, 한 곳에서 해결하세요",
  lunchboxTitle: "한상도시락",
  lunchboxDesc:
    "매일 바뀌는 메뉴, 영양사가 설계한 균형 잡힌 한 끼. 오븐 요리로 더 건강하게.",
  saladTitle: "샐러밀",
  saladDesc:
    "신선한 재료로 만든 프리미엄 샐러드. 건강한 다이어트 식단을 책임집니다.",
  menuExamples: "오늘의 메뉴 예시",
  reviewsTitle: "고객 후기",
  inquiryTitle: "무료 상담 신청",
  inquirySubtitle:
    "점심 도시락, 메뉴, 인원 등 궁금한 점을 남겨주시면 빠르게 답변드립니다.",
  ctaTitle: "전화 한 통이면 내일 점심부터 시작됩니다",
  businessHours: "영업시간",
  businessHoursValue: "평일 09:00 - 18:00",
  callNow: "지금 전화하기",
  footerTagline1: "사장이 직접 만들고 직접 배달하는",
  footerTagline2: "대구 프리미엄 도시락",
  footerContact: "연락처",
  footerAddress: "주소",
  footerAddressValue: "대구광역시 (상세 주소 문의 시 안내)",
  footerWeekday: "평일",
  heroImageAlt: "한국 음식",
} as const;

export const NAV_LINKS = [
  { href: "#story", label: "스토리" },
  { href: "#compare", label: "비교" },
  { href: "#features", label: "강점" },
  { href: "#lineup", label: "메뉴" },
  { href: "#reviews", label: "후기" },
  { href: "#inquiry", label: "상담" },
  { href: "#contact", label: "문의" },
] as const;

export const MENU_IMAGES = [
  {
    name: "비빔밥",
    url: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&q=80",
  },
  {
    name: "불고기",
    url: "https://images.unsplash.com/photo-1590301157893-4a02d1e22ae2?w=600&q=80",
  },
  {
    name: "김치찌개",
    url: "https://images.unsplash.com/photo-1563379903777-16fc1216bcb0?w=600&q=80",
  },
  {
    name: "한정식",
    url: "https://images.unsplash.com/photo-1588168333286-c03aecfdbfcb?w=600&q=80",
  },
  {
    name: "반찬",
    url: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=600&q=80",
  },
  {
    name: "국밥",
    url: "https://images.unsplash.com/photo-1504328345606-1c5c771cde54?w=600&q=80",
  },
] as const;

export const COMPARISON_ROWS = [
  { label: "공장식 대량생산", corp: true, us: false },
  { label: "사장이 직접 조리", corp: false, us: true },
  { label: "매일 바뀌는 메뉴", corp: false, us: true },
  { label: "오븐 요리", corp: false, us: true },
  { label: "대기업 식자재", corp: true, us: true },
  { label: "정시 배달 100%", corp: "vague" as const, us: true },
  { label: "전화하면 사장 직접 받음", corp: false, us: true },
] as const;

export const FEATURES = [
  {
    title: "오븐 요리",
    subtitle: "경쟁사 없음",
    desc: "튀기지 않고 구워서 더 건강하게",
  },
  {
    title: "매일 바뀌는 메뉴",
    subtitle: "1년 365일",
    desc: "같은 메뉴 없음",
  },
  {
    title: "대기업 식자재",
    subtitle: "직거래",
    desc: "삼성웰스토리 · 현대그린푸드 · 동원홈푸드",
  },
] as const;

export const REVIEWS = [
  {
    text: "전화하면 사장님이 직접 받아요. 이게 다함푸드랑 다른 점",
    author: "IT회사 마케터",
  },
  {
    text: "배달 한 번도 안 늦은 집은 여기뿐",
    author: "스타트업 대표",
  },
  {
    text: "매일 메뉴가 달라서 질릴 틈이 없어요",
    author: "법인 담당자",
  },
] as const;

export const STATS = [
  { value: 100, suffix: "%", label: "배달 정시 도착률" },
  { value: 200, suffix: "곳+", label: "거래 업체" },
  { value: 300, suffix: "가지+", label: "연간 메뉴" },
] as const;

export const TEXT_CARDS = [
  {
    title: "간식",
    desc: "오후 허기를 달래는 건강한 간식. 단체 주문 가능합니다.",
  },
  {
    title: "행사도시락",
    desc: "회사 행사, 워크샵, 세미나 등 특별한 날을 위한 프리미엄 도시락.",
  },
  {
    title: "위탁급식",
    desc: "사내 식당 운영이 부담스러우신가요? 매일한상이 직접 운영해 드립니다.",
  },
] as const;

export const PARTNERS = ["삼성웰스토리", "현대그린푸드", "동원홈푸드"] as const;
