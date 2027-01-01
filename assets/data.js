/* =========================================================
   이세웅 과장 상담 홈페이지 — 데이터 파일 (이 파일만 수정하면 됩니다)
   - 화면 코드(app.js)는 건드리지 않고 이 값만 바꿔 업데이트합니다.
   - status: "확인됨" | "확인 필요"  → "확인 필요"는 화면에 표시됩니다.
   - 날짜 형식: "YYYY-MM-DD"
   ========================================================= */

window.SITE = {
  /* ---------- 1. 담당자·연결 설정 (미확인 값은 빈칸 유지) ---------- */
  config: {
    advisorName: "이세웅",
    advisorTitle: "과장",
    showroom: "HS효성더클래스 구리전시장",
    showroomAddress: "경기도 구리시 한다리길 13", // 확인됨 2026-11-18
    phone: "010-4748-9977",        // 2026-11-10 과장님 확인
    kakaoUrl: "https://pf.kakao.com/_xfxfNFX/chat", // 2026-11-10 과장님 확인
    blogUrl: "https://blog.naver.com/dokcar", // 2026-11-16 과장님 확인 (네이버 블로그)
    siteUrl: "https://benz-guri.com/", // 아임웹 사용 종료 (2026-11-10)
    profilePhoto: "assets/img/profile.jpg",
    logoLight: "assets/img/logo-light.png",
    heroPhoto: "assets/img/hero-gle-coupe.jpg",
    heroCaption: "실제 출고 차량 · GLE 450 4MATIC Coupé AMG Line (구리)",
    regions: ["구리", "남양주", "다산", "서울 동북권", "전국 상담 가능"],

    /* 상담 접수 연결: 비어 있으면 저장·전송하지 않음 (운영 화면=전화·카카오 안내, 미리보기=테스트 표시)
       연결 방법: backend/apps-script/SETUP.md → 받은 웹앱 주소(…/exec)를 아래 따옴표 안에 */
    formEndpoint: "https://script.google.com/macros/s/AKfycbwWQ7xsM9Wt82Kx-p5KvbNeJR44bSx01MIWvT7KtpAoX-rGfzxNj3POCWBw1HTrDQM/exec", // 2026-11-11 연결 · 접수 시트 "벤츠 상담 접수"
    privacyOwner: "이세웅 (HS효성더클래스 구리전시장)", // 개인정보 처리 담당
    retentionText: "수집일로부터 1개월 보관 후 파기 (수신 동의 철회·삭제 요청 시 즉시 파기)", // 2026-11-11 과장님 결정 · 접수 시트에서 매일 자동 삭제

    /* 성과 측정: ID를 넣으면 자동으로 연결됩니다. 없는 ID는 넣지 마세요.
       ga4Id: GA4 측정 ID (예: "G-XXXXXXX") / naverWaId: 네이버 광고 '프리미엄 로그분석' 공통 인증키 (예: "s_xxxxxxxx") */
    ga4Id: "",
    naverWaId: "",
    ga4Installed: true,  // 2026-11-28 Google 태그 GTM-PMVVRZRL 전체 페이지 head에 직접 설치 (ga4Id는 비워둠: 중복 로드 방지)
    metaPixelInstalled: true,  // 2026-11-10 픽셀 2103643920279636 설치
    naverWcsInstalled: false
  },

  /* ---------- 2. 가격 기준 ---------- */
  priceBasis: {
    date: "2026-11-16",           // 가격표 기준일 (화면의 '가격표 OOOO.OO.OO 기준' 표기에 사용)
    label: "차량가: 메르세데스-벤츠 권장 소비자 가격표 (2026.11.16) · 27년식 기준",
    checkedAt: "2026-11-23",
    status: "확인됨",
    note: "27년식 가격이 없는 모델(GLE 등)은 26년식 재고 가격으로 표시. 탁송료·등록비 별도."
  },

  /* ---------- 3. 모델 ---------- */
  models: [
    /* main:true = 홈 핵심 차종·차종 가이드에 표시 / ev:true = 전기차 사전계약 */
    {
      id: "e-class", main: true, image: "assets/img/cat-e-pair.jpg", coreImage: "assets/img/cat-e-side.jpg", name: "E-Class", kind: "세단", page: "e-class.html",
      tagline: "가장 많이 비교되는 비즈니스 세단",
      trims: ["E 200 Exclusive", "E 200 AMG Line", "E 300 4MATIC", "E 350 e 4MATIC", "E 450 4MATIC"],
      priceFrom: 77500000, priceStatus: "27년식",
      fit: "출퇴근·업무 이동이 많고, 편안함과 품격을 함께 원하는 분"
    },
    {
      id: "s-class", main: true, image: "assets/img/cat-s-front.jpg", coreImage: "assets/img/cat-s-amg.jpg", name: "S-Class", kind: "세단", page: "s-class.html",
      tagline: "The New S-Class 27년식 · 재구매·법인 상담",
      trims: ["S 350 d 4MATIC", "S 450 4MATIC", "S 450 4MATIC Long", "S 500 4MATIC Long", "S 580 4MATIC Long"],
      priceFrom: 154000000, priceStatus: "27년식",
      fit: "뒷좌석 탑승이 잦은 대표·임원, 장거리 이동이 많은 분"
    },
    {
      id: "glc", main: true, image: "assets/img/cat-glc-pair.jpg", coreImage: "assets/img/cat-glc-coupe.jpg", name: "GLC", kind: "SUV · Coupé", page: "glc.html",
      tagline: "도심형 중형 SUV · SUV와 쿠페 선택",
      trims: ["GLC 220 d 4MATIC", "GLC 300 4MATIC", "GLC 300 4MATIC Coupé"],
      priceFrom: 82200000, priceStatus: "27년식",
      fit: "가족 1~3인, 도심 주행 위주, 적당한 차체를 원하는 분"
    },
    {
      id: "gle", main: true, image: "assets/img/new/gle-hero.jpg", coreImage: "assets/img/new/gle-coupe.jpg", name: "GLE", kind: "SUV · Coupé", page: "gle.html",
      tagline: "넉넉한 공간의 대형 SUV",
      trims: ["GLE 300 d 4MATIC", "GLE 350 4MATIC", "GLE 450 4MATIC", "GLE 450 4MATIC Coupé"],
      priceFrom: 118000000, priceStatus: "26년식",
      fit: "가족 여행·장거리, 넉넉한 2열과 적재공간이 필요한 분"
    },
    { id: "c-class", page: "c-class.html", name: "C-Class", kind: "세단", image: "assets/img/cat-c.jpg" },
    { id: "glb", page: "glb.html", name: "GLB", kind: "SUV", image: "assets/img/cat-glb.jpg" },
    { id: "gls", main: true, page: "gls.html", name: "GLS", kind: "대형 SUV", image: "assets/img/new/gls-hero.jpg",
      tagline: "3열까지 편안한 플래그십 SUV",
      trims: ["The new GLS 450 4MATIC", "The new GLS 450 4MATIC AMG Line", "GLS 580 4MATIC", "Mercedes-AMG GLS 63 4MATIC+"],
      priceFrom: 155100000, priceStatus: "27년식",
      fit: "6~7인 가족·의전, 3열까지 넉넉한 공간이 필요한 분" },
    { id: "eq", page: "eqs-eqe.html", name: "EQE · EQS", kind: "전기차", image: "assets/img/cat-eqs.jpg" },
    { id: "g-class", page: "g-class.html", name: "G-Class", kind: "SUV", image: "assets/img/cat-g.jpg" },
    { id: "glc-ev", ev: true, name: "GLC electric", kind: "전기 SUV", image: "assets/img/cat-glc-ev.jpg" },
    { id: "glb-ev", ev: true, name: "GLB electric", kind: "전기 SUV", image: "assets/img/cat-glb-ev.jpg" },
    { id: "cla-ev", ev: true, name: "CLA electric", kind: "전기 세단", image: "assets/img/cat-cla-ev.jpg" }
  ],

  /* ---------- 4. 이달의 프로모션 ----------
     출처: MBK 12월 고객 리테일 프로모션·MBM 프로모션(2026.12.01) / 11월 자료(2026.11.20)와 비교
     base=현금 기본할인, mbm=MBM 금융 특별할인, ret=재구매(Cash Retention), trade=Trade-in, conquest=타 프리미엄 브랜드 보유
     ※ 재구매(+Trade-in)와 Conquest는 둘 중 하나만 적용 → 최대값은 큰 쪽으로 자동 계산
     validTo가 지나면 자동으로 '현재 혜택'에서 내려갑니다. */
  promoMeta: {
    month: "2026년 12월",
    basisDate: "2026-12-05",      // 프로모션 자료 기준일
    validFrom: "2026-12-01", validTo: "2026-12-31",   // 적용 기간: 이 기간이 지나면 혜택 카드·첫 화면 슬라이드가 자동으로 내려갑니다
    compareLabel: "11월",         // 'O월보다 좋아진 조건' 표기용 (지난달)
    source: "메르세데스-벤츠 코리아 12월 리테일 프로모션 (2026.12.05 추가 업데이트) · 벤츠파이낸셜·벤츠모빌리티 12월 금융 프로모션",
    compareWith: "11월 자료 (2026.11.20 기준)",
    common: "화면의 할인은 현금 할인과 금융(MBM) 이용 시 추가 할인만 더한 값입니다. 재구매·Trade-in·타 브랜드 보유·MOU 혜택은 견적 계산기에서 해당되는 것만 골라 더해 보세요. 재고·출고 시점에 따라 달라질 수 있습니다."
  },
  promotions: [
    /* base=현금 할인, mbm=금융(MBM) 이용 시 추가 → 화면의 '할인'은 base+mbm만 사용
       ret/trade/conquest(재구매·Trade-in·타 브랜드)는 견적 계산기에서 고객이 선택 */
    /* ----- E-Class 27년식 ----- */
    { model:"e-class", trim:"E 200 Exclusive", my:"MY27", price:77500000, base:14, mbm:4, ret:1, trade:1, conquest:0,
      finance:"24개월 무이자 할부 (선수금 75%) · 일반할부 연 5.80% · 특별 리스", better:[] },
    { model:"e-class", trim:"E 200 AMG Line", my:"MY27", price:81000000, base:14, mbm:3, ret:1, trade:1, conquest:0,
      finance:"24개월 무이자 할부 (선수금 75%) · 일반할부 연 5.82% · 특별 리스", better:[] },
    { model:"e-class", trim:"E 300 4MATIC Exclusive", my:"MY27", price:94800000, base:10, mbm:4, ret:1, trade:1, conquest:0,
      finance:"24개월 무이자 할부 · 특별할부 연 5.23% (60개월·선수금 30%) · E 300 특별 저금리 리스 (12/31까지)",
      extraText:"12월부터 위탁·전시 차량 한정 없이 전체 재고 현금 10% + 벤츠 금융 4% = 최대 14%",
      better:["전체 재고 현금 10%","특별할부 연 5.23%"] },
    { model:"e-class", trim:"E 300 4MATIC AMG Line", my:"MY27", price:100100000, base:10, mbm:4, ret:1, trade:1, conquest:0,
      finance:"24개월 무이자 할부 · 특별할부 연 5.23% (60개월·선수금 30%) · E 300 특별 저금리 리스 (12/31까지)",
      extraText:"12월부터 위탁·전시 차량 한정 없이 전체 재고 현금 10% + 벤츠 금융 4% = 최대 14%",
      better:["전체 재고 현금 10%","특별할부 연 5.23%"] },
    { model:"e-class", trim:"E 450 4MATIC AMG Line", my:"MY27", price:117200000, base:10, mbm:0, ret:1, trade:1, conquest:0,
      finance:"일반할부 연 7.43% (60개월·선수금 30%)", better:[] },
    { model:"e-class", trim:"E 450 4MATIC Exclusive", my:"MY27", price:129500000, base:10, mbm:0, ret:1, trade:1, conquest:0,
      finance:"일반할부 연 7.43% (60개월·선수금 30%)", better:[] },
    /* E-Class 26년식 재고 */
    { model:"e-class", trim:"E 300 4MATIC Exclusive", my:"MY26", stock:true, price:94800000, base:10, mbm:4, ret:1, trade:1, conquest:0,
      finance:"24개월 무이자 할부 (선수금 65%) · 일반할부 연 5.33%", better:[] },
    { model:"e-class", trim:"E 300 4MATIC AMG Line", my:"MY26", stock:true, price:99000000, base:10, mbm:4, ret:1, trade:1, conquest:0,
      finance:"24개월 무이자 할부 (선수금 65%) · 일반할부 연 5.33%", better:[] },
    { model:"e-class", trim:"E 350 e 4MATIC Exclusive", my:"MY26", stock:true, price:100000000, base:14, mbm:0, ret:1, trade:1, conquest:0, finance:"일반할부 연 7.43% (60개월·선수금 30%)", better:[] },
    { model:"e-class", trim:"E 450 4MATIC AMG Line", my:"MY26", stock:true, price:116000000, base:11, mbm:0, ret:1, trade:1, conquest:0, finance:"일반할부 연 7.43% (60개월·선수금 30%)", better:[] },
    { model:"e-class", trim:"E 450 4MATIC Exclusive", my:"MY26", stock:true, price:129600000, base:11, mbm:0, ret:1, trade:1, conquest:0, finance:"일반할부 연 7.43% (60개월·선수금 30%)", better:[] },


    /* ----- S-Class 27년식 (기본 현금 할인 없음 · S-Class 보유 고객 재구매 시 현금 4%(sOwner) · S 보유 고객 Trade-in 3%(sTrade, 일반 1% 대신)) ----- */
    { model:"s-class", trim:"S 350 d 4MATIC", my:"MY27", price:154000000, base:0, sOwner:4, sTrade:3, mbm:0, ret:2, trade:1, conquest:2,
      finance:"일반할부 연 6.75% · S-Class 재구매 고객 특별할부 연 5.01%·저금리 리스·렌트 (12/31까지)",
      extraText:"S-Class 보유 고객 재구매 시 현금 4% · S-Class 재구매 고객: 주유 바우처 50만원 · 재구매 저금리 할부·리스·렌트 · 운용리스/장기렌트 재구매 시 여행상품권 100만원 · S-Class 보유 고객이 기존 차량을 인증중고차로 매각하면 Trade-in +3% (일반 +1% 대신) · 재구매+ : 보유 E-Class 이상 고객은 재구매 횟수에 따라 보증연장 최대 +2년/+7만km · 타 프리미엄 브랜드 보유 고객 보증연장 +1년/+3만km",
      better:["일반할부 7.43% → 6.75%"] },
    { model:"s-class", trim:"S 450 4MATIC", my:"MY27", price:162400000, base:0, sOwner:4, sTrade:3, mbm:0, ret:2, trade:1, conquest:2, finance:"일반할부 연 6.75% · S-Class 재구매 고객 특별할부 연 5.01%·저금리 리스·렌트 (12/31까지)", extraText:"S-Class 보유 고객 재구매 시 현금 4% · S-Class 재구매 고객: 주유 바우처 50만원 · 재구매 저금리 할부·리스·렌트 · 운용리스/장기렌트 재구매 시 여행상품권 100만원 · S-Class 보유 고객이 기존 차량을 인증중고차로 매각하면 Trade-in +3% (일반 +1% 대신)", better:["일반할부 7.43% → 6.75%"] },
    { model:"s-class", trim:"S 450 4MATIC Long Exclusive", my:"MY27", price:175400000, base:0, sOwner:4, sTrade:3, mbm:0, ret:2, trade:1, conquest:2, finance:"일반할부 연 6.75% · S-Class 재구매 고객 특별할부 연 5.01%·저금리 리스·렌트 (12/31까지)", extraText:"S-Class 보유 고객 재구매 시 현금 4% · S-Class 재구매 고객: 주유 바우처 50만원 · 재구매 저금리 할부·리스·렌트 · 운용리스/장기렌트 재구매 시 여행상품권 100만원 · S-Class 보유 고객이 기존 차량을 인증중고차로 매각하면 Trade-in +3% (일반 +1% 대신)", better:["일반할부 7.43% → 6.75%"] },
    { model:"s-class", trim:"S 450 4MATIC Long AMG Line", my:"MY27", price:195400000, base:0, sOwner:4, sTrade:3, mbm:0, ret:2, trade:1, conquest:2, finance:"일반할부 연 6.75% · S-Class 재구매 고객 특별할부 연 5.01%·저금리 리스·렌트 (12/31까지)", extraText:"S-Class 보유 고객 재구매 시 현금 4% · S-Class 재구매 고객: 주유 바우처 50만원 · 재구매 저금리 할부·리스·렌트 · 운용리스/장기렌트 재구매 시 여행상품권 100만원 · S-Class 보유 고객이 기존 차량을 인증중고차로 매각하면 Trade-in +3% (일반 +1% 대신)", better:["일반할부 7.43% → 6.75%"] },
    { model:"s-class", trim:"S 500 4MATIC Long", my:"MY27", price:220000000, base:0, sOwner:4, sTrade:3, mbm:0, ret:2, trade:1, conquest:2, finance:"일반할부 연 6.75% · S-Class 재구매 고객 특별할부 연 5.01%·저금리 리스·렌트 (12/31까지)", extraText:"S-Class 보유 고객 재구매 시 현금 4% · S-Class 재구매 고객: 주유 바우처 50만원 · 재구매 저금리 할부·리스·렌트 · 운용리스/장기렌트 재구매 시 여행상품권 100만원 · S-Class 보유 고객이 기존 차량을 인증중고차로 매각하면 Trade-in +3% (일반 +1% 대신)", better:["일반할부 7.43% → 6.75%"] },
    { model:"s-class", trim:"S 580 4MATIC Long", my:"MY27", price:270000000, base:0, sOwner:4, sTrade:3, mbm:0, ret:2, trade:1, conquest:2, finance:"일반할부 연 6.75% · S-Class 재구매 고객 특별할부 연 5.01%·저금리 리스·렌트 (12/31까지)", extraText:"S-Class 보유 고객 재구매 시 현금 4% · S-Class 재구매 고객: 주유 바우처 50만원 · 재구매 저금리 할부·리스·렌트 · 운용리스/장기렌트 재구매 시 여행상품권 100만원 · S-Class 보유 고객이 기존 차량을 인증중고차로 매각하면 Trade-in +3% (일반 +1% 대신)", better:["일반할부 7.43% → 6.75%"] },
    /* ----- GLC 27년식 ----- */
    { model:"glc", trim:"GLC 300 4MATIC Coupé AVANTGARDE", my:"MY27", price:86600000, base:11, mbm:1, ret:1, trade:1, conquest:1,
      finance:"24개월 무이자 할부 (선수금 65%) · 일반할부 연 5.65% · 특별 리스", extraText:"12월부터 위탁·전시 차량 한정 없이 전체 재고 현금 11% + 벤츠 금융 1% = 최대 12% · 12/31까지 출고 시 2027년 GLC 전기차 우선 배정권", better:["전체 재고 현금 11%"] },
    { model:"glc", trim:"GLC 300 4MATIC Coupé AMG Line", my:"MY27", price:97900000, base:11, mbm:1, ret:1, trade:1, conquest:1,
      finance:"24개월 무이자 할부 (선수금 65%) · 일반할부 연 5.65% · 특별 리스", extraText:"11/16 가격표부터 9,790만원 (MY27 초기 생산분 재고는 9,690만원) · 12월부터 위탁·전시 차량 한정 없이 전체 재고 현금 11% + 벤츠 금융 1% = 최대 12% · 12/31까지 출고 시 2027년 GLC 전기차 우선 배정권", better:["전체 재고 현금 11%"] },
    { model:"glc", trim:"GLC 300 4MATIC AVANTGARDE", my:"MY27", price:82500000, base:11, mbm:1, ret:1, trade:1, conquest:1, finance:"일반할부 연 6.60% (60개월·선수금 30%)", extraText:"12월부터 위탁·전시 차량 한정 없이 전체 재고 현금 11% + 벤츠 금융 1% = 최대 12% · 12/31까지 출고 시 2027년 GLC 전기차 우선 배정권", better:["전체 재고 현금 11%"] },
    { model:"glc", trim:"GLC 300 4MATIC AMG Line", my:"MY27", price:95500000, base:11, mbm:1, ret:1, trade:1, conquest:1, finance:"일반할부 연 6.60% (60개월·선수금 30%)", extraText:"12월부터 위탁·전시 차량 한정 없이 전체 재고 현금 11% + 벤츠 금융 1% = 최대 12% · 12/31까지 출고 시 2027년 GLC 전기차 우선 배정권", better:["전체 재고 현금 11%"] },
    { model:"glc", trim:"GLC 300 4MATIC", my:"MY27", price:77000000, base:11, mbm:1, ret:1, trade:1, conquest:1, finance:"일반할부 (60개월·선수금 30%) · 특별 리스 상담",
      extraText:"12월부터 위탁·전시 차량 한정 없이 전체 재고 현금 11% + 벤츠 금융 1% = 최대 12% · 12/31까지 출고 시 2027년 GLC 전기차 우선 배정권", better:["전체 재고 현금 11%"] },
    /* GLC 26년식 재고 */
    { model:"glc", trim:"GLC 300 4MATIC AMG Line", my:"MY26", stock:true, price:92500000, base:12, mbm:4, ret:1, trade:1, conquest:1,
      finance:"24개월 무이자 할부 (선수금 65%) · 일반할부 연 5.28%", extraText:"12/31까지 출고 시 2027년 GLC 전기차 우선 배정권", better:[] },
    { model:"glc", trim:"GLC 300 4MATIC AVANTGARDE", my:"MY26", stock:true, price:82500000, base:7, mbm:4, ret:1, trade:1, conquest:1,
      finance:"24개월 무이자 할부 (선수금 65%) · 일반할부 연 5.39%", extraText:"12/31까지 출고 시 2027년 GLC 전기차 우선 배정권", better:[] },
    { model:"glc", trim:"GLC 300 4MATIC Coupé AMG Line", my:"MY26", stock:true, price:96900000, base:9, mbm:4, ret:1, trade:1, conquest:1,
      finance:"24개월 무이자 할부 (선수금 65%) · 일반할부 연 5.28%", extraText:"12/31까지 출고 시 2027년 GLC 전기차 우선 배정권", better:[] },

    /* ----- GLE (27년식 가격 미발표 → 26년식 재고 기준) ----- */
    { model:"gle", trim:"GLE 450 4MATIC Coupé AMG Line", my:"MY26", stock:true, price:142500000, base:15, mbm:4, ret:1, trade:1, conquest:1,
      finance:"24개월 무이자 할부 · 특별할부 연 4.28% (60개월·선수금 30%)",
      better:[] },
    { model:"gle", trim:"GLE 450 4MATIC", my:"MY26", stock:true, price:129000000, base:12, mbm:5, ret:1, trade:1, conquest:1,
      finance:"일반할부 연 6.60% (60개월·선수금 30%)", better:["금융 할인 +4% → +5%"] },
    { model:"gle", trim:"GLE 450 4MATIC AMG Line", my:"MY26", stock:true, price:139000000, base:12, mbm:5, ret:1, trade:1, conquest:1,
      finance:"일반할부 연 6.60% (60개월·선수금 30%)", better:["금융 할인 +4% → +5%"] },
    { model:"gle", trim:"GLE 450 d 4MATIC Coupé AMG Line", my:"MY26", stock:true, price:134000000, base:19, mbm:0, ret:1, trade:1, conquest:1,
      finance:"24개월 무이자 할부 · 특별할부 연 4.52% · 특별 리스", better:["12/5 현금 할인 12% → 19%"] },
    { model:"gle", trim:"GLE 300 d 4MATIC", my:"MY26", stock:true, price:119200000, base:8, mbm:0, ret:1, trade:1, conquest:1, finance:"일반할부 연 7.43% (60개월·선수금 30%)", better:[] },
    /* ----- 벤츠파이낸셜 요약표로 추가된 무이자 모델 (26년식 재고) ----- */
    { model:"e-class", trim:"Mercedes-AMG E 53 4MATIC+", my:"MY26", stock:true, price:148400000, base:10, mbm:0, ret:2, trade:1, conquest:0,
      finance:"24·36·48개월 무이자 할부 · 특별할부 연 3.27% · 특별 리스", better:["48개월 무이자 확대","할부 금리 3.27%"] },
    { model:"glc", trim:"GLC 300 4MATIC Coupé AVANTGARDE", my:"MY26", stock:true, price:86600000, base:7, mbm:4, ret:1, trade:1, conquest:1,
      finance:"24개월 무이자 할부 (선수금 65%) · 일반할부 연 5.39%", extraText:"12/31까지 출고 시 2027년 GLC 전기차 우선 배정권", better:[] },
    { model:"gle", trim:"GLE 350 4MATIC", my:"MY26", stock:true, price:118000000, base:14, mbm:0, ret:1, trade:1, conquest:1,
      finance:"24개월 무이자 할부 · 특별할부 연 4.52% · 특별 리스", better:["12/5 현금 할인 10% → 14%"] },
    { model:"gle", trim:"Mercedes-AMG GLE 53 4MATIC+", my:"MY26", stock:true, price:166000000, base:14, mbm:0, ret:2, trade:1, conquest:1,
      finance:"24·36·48개월 무이자 할부 · 특별할부 연 3.33% · 특별 리스", better:["12/5 현금 할인 8% → 14%","48개월 무이자 확대","할부 금리 3.33%"] },
    { model:"gle", trim:"Mercedes-AMG GLE 53 4MATIC+ Coupé", my:"MY26", stock:true, price:170000000, base:14, mbm:0, ret:2, trade:1, conquest:1,
      finance:"24·36·48개월 무이자 할부 · 특별할부 연 3.33% · 특별 리스", better:["12/5 현금 할인 5% → 14%","48개월 무이자 확대","할부 금리 3.33%"] },
    { model:"gle", trim:"The new GLE 450 4MATIC AMG Line", my:"MY27", price:136700000, base:5, mbm:0, ret:1, trade:1, conquest:1,
      finance:"", link:"new-gle-gls.html", better:["즉시 출고 가능"] },
    { model:"gle", trim:"The new GLE 450 4MATIC Coupé", my:"MY27", price:140800000, base:0, mbm:0, ret:1, trade:1, conquest:1,
      finance:"", extraText:"사전계약 중 · 출고 일정은 배정 확정 시 안내", better:["사전계약 중"] },
    /* ----- 그 외 무이자 모델 (벤츠파이낸셜 요약표 · 가격은 요약표/가격표 기준) ----- */
    { model:"c-class", trim:"C 200 AVANTGARDE", my:"MY26", stock:true, price:65100000, base:10, mbm:5, ret:1, trade:1, conquest:0,
      finance:"일반할부 연 6.60% (60개월·선수금 30%) · 특별 리스", better:["금융 할인 +4% → +5%"] },
    { model:"c-class", trim:"C 200 AMG Line", my:"MY26", stock:true, price:68300000, base:10, mbm:5, ret:1, trade:1, conquest:0,
      finance:"일반할부 연 6.60% (60개월·선수금 30%) · 특별 리스", better:["금융 할인 +4% → +5%"] },
    { model:"glb", trim:"GLB 250 4MATIC", my:"MY26", stock:true, price:72000000, base:13, mbm:5, ret:1, trade:1, conquest:0,
      finance:"일반할부 연 6.60% (60개월·선수금 30%)", better:["금융 할인 +4% → +5%"] },
    { model:"glb", trim:"Mercedes-AMG GLB 35 4MATIC", my:"MY26", stock:true, price:79500000, base:9, mbm:4, ret:2, trade:1, conquest:0,
      finance:"24·36·48개월 무이자 할부 · 특별할부 연 3.16% · 특별 리스", better:["48개월 무이자 확대","할부 금리 3.16%"] },
    { model:"gls", trim:"GLS 450 4MATIC (7인승)", my:"MY27", price:155100000, base:0, mbm:0, ret:2, trade:1, conquest:0,
      finance:"", extraText:"6인승 1억 5,200만원 · 사전계약 중, 출고 일정은 배정 확정 시 안내", better:["사전계약 중"] },
    { model:"gls", trim:"GLS 450 4MATIC AMG Line (7인승)", my:"MY27", price:161200000, base:0, mbm:0, ret:2, trade:1, conquest:0,
      finance:"", extraText:"6인승 1억 5,810만원 · 즉시 출고 가능 (색상·시트 구성은 재고 확인)", better:["즉시 출고 가능"] },
    { model:"gls", trim:"GLS 450 4MATIC", my:"MY26", stock:true, price:154000000, base:12, mbm:0, ret:2, trade:1, conquest:0,
      finance:"24개월 무이자 할부 · 특별할부 연 4.52% · 특별 리스", better:["12/5 현금 할인 8% → 12%"] },
    { model:"gls", trim:"GLS 580 4MATIC", my:"MY26", stock:true, price:193400000, base:13, mbm:0, ret:2, trade:1, conquest:0,
      finance:"24개월 무이자 할부 · 특별할부 연 4.52% · 특별 리스", better:["12/5 현금 할인 9% → 13%"] },
    { model:"gls", trim:"Mercedes-AMG GLS 63 4MATIC+", my:"MY26", stock:true, price:210000000, base:5, mbm:0, ret:2, trade:1, conquest:0,
      finance:"24·36·48개월 무이자 할부 · 특별할부 연 3.54% · 특별 리스", better:["12/5 현금 할인 1% → 5%","48개월 무이자 확대","할부 금리 3.54%"] },
    { model:"eq", trim:"EQS 400", my:"MY27", price:null, image:"assets/img/cat-eqs.jpg", base:0, mbm:0, ret:2, trade:1, conquest:0,
      finance:"할부·리스 조건은 상담 시 안내", better:[] },
    { model:"eq", trim:"EQS 450 4MATIC SUV", my:"MY26", stock:true, price:166000000, image:"assets/img/cat-eqs-suv.jpg", base:10, mbm:1, ret:2, trade:1, conquest:0,
      finance:"일반할부 연 6.60% (60개월·선수금 30%)", better:["금융 할인 +1% 신설"] },
    { model:"eq", trim:"EQS 580 4MATIC SUV", my:"MY26", stock:true, price:192000000, image:"assets/img/cat-eqs-suv.jpg", base:10, mbm:1, ret:2, trade:1, conquest:0,
      finance:"일반할부 연 6.60% (60개월·선수금 30%)", better:["금융 할인 +1% 신설"] },
    { model:"eq", trim:"EQE 350+", my:"MY26", stock:true, price:110000000, image:"assets/img/cat-eqe.jpg", base:10, mbm:1, ret:1, trade:1, conquest:0,
      finance:"일반할부 연 6.60% (60개월·선수금 30%)", better:["금융 할인 +1% 신설"] },
    { model:"g-class", trim:"Mercedes-AMG G 63", my:"MY26", stock:true, price:262600000, image:"assets/img/cat-g63.jpg", base:0, mbm:0, ret:2, trade:1, conquest:0,
      finance:"24·36·48개월 무이자 할부 · 특별할부 연 3.57% · 특별 리스", better:["48개월 무이자 확대","할부 금리 3.57%"] },
  ],

  /* ---------- 1월 MBF 금융 변동사항 (2027.01.01~01.31) ----------
     출처: 2027년 1월 MBF 변동사항 안내. 현금 할인율은 자료에 없어 12월 할인율을 연장하지 않음. */
  januaryFinance: {
    validFrom: "2027-01-01", validTo: "2027-01-31",
    title: "2027년 1월 금융 프로모션",
    period: "2027.01.01 ~ 2027.01.31",
    cards: [
      { h: "The New S-Class 재구매 특별 저금리 (K2K)", lines: [
        "기존 보유 차량 E-Class 이상 고객이 신규 MY27 S-Class(F/L, Maybach 포함)로 재구매 시 적용",
        "특별할부 연 5.40% · 저금리 안심보장할부(MB-Sure) 연 5.82% · 24개월 무이자 할부 · 특별 리스",
        "저금리 운용리스·보증금형 운용리스·장기렌트도 가능",
        "운용리스·장기렌트 실행 시 고객 여행상품권 100만원 증정 (K2K 또는 MBM 리텐션)"
      ]},
      { h: "SUV & S-Class 운용리스 · 장기렌트", lines: [
        "대상: 전 연식 SUV(GLC·GLE·GLS·G-Class) 및 S-Class (AMG·Maybach 포함)",
        "1월 한 달 운용리스·장기렌트 프로그램 운영 중 — 차종별 조건은 상담 시 확인해 드립니다"
      ]},
      { h: "무이자 할부 대상 차종", lines: [
        "24~48개월 무이자 (MY26): Mercedes-AMG GLE 53 4MATIC+(Coupé 포함) · Mercedes-AMG GLS 63 4MATIC+ · Mercedes-AMG GLB 35 4MATIC · Mercedes-AMG S 63 E PERFORMANCE",
        "24·36개월 무이자 (MY26·MY27): Mercedes-AMG G 63",
        "24개월 무이자: E 300 AMG Line·Exclusive(MY26·MY27) · S 450 SWB(MY26) · K2K S-Class(MY27, Maybach 포함) · GLC 300 AMG Line(MY26, Coupé 포함) · GLE 350 4MATIC(MY26) · GLE 450 4MATIC Coupé·GLE 450 d Coupé(MY26) · GLS 450·GLS 580 · Maybach GLS 600"
      ]}
    ],
    note: "금융 상품은 심사 결과와 재고·계약 조건에 따라 이용이 제한될 수 있으며, 선수금 등 세부 조건은 상담 시 확인해 드립니다. 1월 현금 할인 조건은 차종별로 상담 시 안내해 드립니다."
  },

  /* ---------- 4-1. MOU · 제휴(Affinity) 혜택 ----------
     출처: MBK Fleet Corporate & Affinity Sales Program 업데이트 (MBFU_2607_1, 2026.07.01 시행)
     ※ 제휴 기업 목록(2025.11.27판)은 계약기간이 2026.04.12로 끝나 있어 화면에 회사명을 싣지 않고, 회사명을 받아 직접 확인 */
  mou: {
    basis: "메르세데스-벤츠 코리아 Fleet Corporate & Affinity Sales Program (2026.07.01 시행)",
    cards: [
      { title: "제휴사 임직원·회원", rate: "+2%", desc: "MOU를 맺은 기업의 임직원 또는 협회 회원", note: "정규직·계약직 대상 (위촉직 제외)" },
      { title: "제휴사 CEO", rate: "+5%", desc: "MOU를 맺은 기업·협회의 대표", note: "사업자등록증상 대표 또는 최대주주·등기 임원 증빙" },
      { title: "법인 구매", rate: "최대 15%", desc: "VIP 기업 목록 법인 13%(1~5대), 6대 이상 15% · 중소법인 2대 이상 +3%", note: "이달 프로모션이 더 높으면 프로모션 적용" }
    ],
    rules: [
      "본인 또는 가족(부모·형제자매·자녀·배우자·배우자의 부모·형제자매) 명의로 단독·공동 구매 가능",
      "제휴 혜택은 회계연도 내 1대, 차량 등록일로부터 6개월 보유 조건",
      "재직·회원 증빙 서류를 차량 대금 완납 전에 제출해야 적용",
      "이달 프로모션에 추가로 적용되며, 다른 혜택과의 중복 여부는 차종·조건별로 확인해 드립니다"
    ]
  },

  /* ---------- 전기차 사전계약 (카탈로그 2026.10 · 12월 프로모션 기준) ---------- */
  /* offer(이달 혜택 문구)는 프로모션 적용 기간(promoMeta)이 지나면 자동으로 숨겨집니다. 다른 기간이면 offerValidFrom/offerValidTo를 추가 */
  ev: [
    { id:"glc-ev", name:"The all-new electric GLC", tag:"판매 시작 · 구리전시장 실차 입고", cta:"구매 상담 신청", prefix:"GLC 전기차", link:"news-glc-electric.html", linkText:"입고 실차 사진", image:"assets/img/cat-glc-ev.jpg", image2:"assets/img/cat-glc-ev-city.jpg",
      trims:["GLC 300 4MATIC electric AMG Line (Launch Edition)", "GLC 300 4MATIC electric AMG Line+ (Launch Edition)"],
      specs:[["가격 (11/16 가격표)","AMG Line 9,000만원 · AMG Line+ 9,480만원 (Launch Edition)"],["1회 충전 주행거리","448km (복합, GLC 300 4MATIC electric)"],["모터 최고출력","310kW (GLC 300 4MATIC electric)"],["구동","사륜구동 4MATIC"],["급속 충전","800V · 최대 320kW (GLC 400: 330kW), 10→80% 약 22분"]],
      offer:"12월: 기존 벤츠 재구매 +1%, Trade-in +1%", lead:"GLC의 공간과 실용성을 그대로, 완전 전동화로 새로 나온 중형 전기 SUV" },
    { id:"glb-ev", name:"The all-new electric GLB", tag:"사전계약 상담 중", image:"assets/img/cat-glb-ev.jpg", image2:"assets/img/cat-glb-ev-front.jpg",
      trims:["GLB 200 electric", "GLB 250+ electric"],
      specs:[["가격 (11/16 가격표)","GLB 250+ electric 6,990만원"],["급속 충전","800V · 최대 320kW, 10→80% 약 22분"],["트림","GLB 200 electric · GLB 250+ electric"],["주행거리·제원","트림별 인증 제원 상담 시 안내"]],
      offer:"12월: GLB 250+ electric 현금 100만원 할인, 재구매 +1%, Trade-in +1% · 12/31까지 출고 시 2027년 GLC 전기차 우선 배정권", lead:"각진 SUV 디자인과 넉넉한 실내, 가족용 전기 SUV" },
    { id:"cla-ev", name:"The all-new electric CLA", tag:"사전계약 상담 중", image:"assets/img/cat-cla-ev.jpg", image2:"assets/img/cat-cla-ev-side.jpg",
      trims:["CLA 200 electric Essential", "CLA 200 electric Advanced", "CLA 200 electric AMG Line", "CLA 250+ electric", "CLA 250+ electric AMG Line"],
      specs:[["가격 (11/16 가격표)","CLA 200 electric 5,290만~5,890만원 · CLA 250+ electric 6,370만~6,770만원"],["1회 충전 주행거리","474km (복합, CLA 250+ electric)"],["모터 최고출력","200kW (CLA 250+ electric)"],["구동","후륜구동"],["급속 충전","800V · 최대 320kW, 10→80% 약 22분"]],
      offer:"12월: CLA 200·CLA 250+ electric 현금 100만원 할인, 재구매 +1%, Trade-in +1%", lead:"벤츠 전기 세단의 새 기준, 쿠페형 실루엣의 엔트리 전기 세단" }
  ],

  /* 10월 대비 좋아진 점 (홈 요약) */
  improvements: [
    { model:"gle", text:"(12/5 추가) GLE 재고(MY26) 현금 할인 상향: GLE 450 d 쿠페 12% → 19%, GLE 350 10% → 14%, AMG GLE 53 8% → 14%, AMG GLE 53 쿠페 5% → 14%" },
    { model:"gls", text:"(12/5 추가) GLS 재고(MY26) 현금 할인 상향: GLS 450 8% → 12%, GLS 580 9% → 13%, AMG GLS 63 1% → 5%" },
    { model:"e-class", text:"(12/5 신설) 8월 1일 이전 입고된 장기 위탁·전시 차량은 추가 현금 할인 (위탁 +2%, 전시 +3%) · 12/31까지" },
    { model:"e-class", text:"E 300 4MATIC(MY27) 현금 10% 할인이 위탁·전시 차량에서 전체 재고로 확대 · 특별할부 연 5.23%" },
    { model:"glc", text:"GLC·GLC 쿠페(MY27) 현금 11% 할인이 위탁·전시 차량에서 전체 재고로 확대" },
    { model:"c-class", text:"C 200(MY26) 벤츠 금융 이용 시 추가 할인 +4% → +5%" },
    { model:"glb", text:"GLB 250(MY26) 벤츠 금융 이용 시 추가 할인 +4% → +5% · AMG GLB 35 48개월 무이자" },
    { model:"gle", text:"GLE 450 SUV(MY26) 벤츠 금융 이용 시 추가 할인 +4% → +5% · AMG GLE 53 48개월 무이자·연 3.33%" },
    { model:"eq", text:"EQE·EQS SUV(MY26) 벤츠 금융 이용 시 추가 할인 +1% 신설" },
    { model:"s-class", text:"신형 S-Class(MY27) 일반할부 7.43% → 6.75%, S-Class 재구매 고객 특별할부 연 5.01%" },
    { model:"e-class", text:"AMG E 53·GLS 63·G 63 무이자 할부 48개월까지 확대, 특별할부 연 3%대" }
  ],


  /* 사은품(골든타임) — 재고 소진 시 대체 가능 */
  goldenTime: {
    validFrom:"2026-12-01", validTo:"2026-12-31",
    text:"같은 달 안에 계약금 입금부터 잔금 납입까지 7일 이내로 진행하면 차량 유형별 사은품 1개 선택 (골프백·여행용 백·캠핑 용품 등, 재고 소진 시 대체품)"
  },

  /* ---------- 4-2. 첫 화면 혜택 슬라이드 (promotions에서 model+trim+my로 찾아 계산) ---------- */
  heroOffers: [
    { model:"gle", trim:"The new GLE 450 4MATIC AMG Line", my:"MY27", label:"The new GLE · 즉시 출고", cond:"즉시 출고 가능", image:"assets/img/new/gle-hero.jpg" },
    { model:"gls", trim:"GLS 450 4MATIC AMG Line (7인승)", my:"MY27", label:"The new GLS · 즉시 출고", headline:"즉시 출고 가능", cond:"신형 GLS 450 4MATIC AMG Line · 6인승 1억 5,810만원 · 재구매·Trade-in 해당 시 추가 혜택", image:"assets/img/new/gls-hero.jpg" },
    { model:"e-class", trim:"E 200 Exclusive", my:"MY27", label:"E-Class 27년식", image:"assets/img/cat-e-blue.jpg" },
    { model:"gle", trim:"GLE 450 4MATIC Coupé AMG Line", my:"MY26", label:"GLE 쿠페 · 무이자 24·36개월", image:"assets/img/cat-gle-coupe.jpg" },
    { model:"glc", trim:"GLC 300 4MATIC Coupé AVANTGARDE", my:"MY27", label:"GLC 쿠페 27년식 할인 상향", image:"assets/img/cat-glc-coupe-front.jpg" },
    { model:"e-class", trim:"E 300 4MATIC AMG Line", my:"MY27", label:"E 300 4MATIC 27년식", image:"assets/img/cat-e-pair.jpg" }
  ],

  /* ---------- 4-3. 신차·사전계약 소식 ---------- */
  news: [
    { tag:"1월 금융", title:"The New S-Class 재구매 특별 저금리 (K2K)", text:"기존 E-Class 이상 보유 고객이 MY27 S-Class로 재구매하시면 특별할부 연 5.40%, 안심보장할부 연 5.82%, 24개월 무이자, 특별 리스 중 선택할 수 있습니다. 운용리스·장기렌트 실행 시 여행상품권 100만원을 드립니다. 1월 31일까지.", model:"s-class", validFrom:"2027-01-01", validTo:"2027-01-31" },
    { tag:"1월 무이자", title:"1월 무이자 할부 대상 차종", text:"AMG GLE 53·GLS 63·GLB 35·S 63 E PERFORMANCE는 24~48개월, AMG G 63은 24·36개월, E 300·GLC 300 AMG Line·GLE 350·GLS 450/580 등은 24개월 무이자 대상입니다. 연식·트림별 적용 여부는 상담 시 확인해 드립니다.", model:"other", link:"promotion.html#jan-mbf", linkText:"1월 금융 조건 보기", validFrom:"2027-01-01", validTo:"2027-01-31" },
    { tag:"12/5 할인 상향", title:"GLE·GLS 26년식 재고 할인 확대", text:"GLE 450 d 쿠페 19%, GLE 350·AMG GLE 53·AMG GLE 53 쿠페 14%, GLS 450 12%, GLS 580 13%로 현금 할인이 올랐습니다. 8월 이전 입고된 장기 재고 차량은 추가 현금 2~3%가 더해질 수 있어 차량별로 확인해 드립니다.", model:"gle", validFrom:"2026-12-05", validTo:"2026-12-31" },
    { tag:"신형 출시 · 즉시 출고", title:"The new GLE · The new GLS", text:"신형 GLE 450 4MATIC AMG Line과 GLS 450 4MATIC AMG Line의 출고 상황과 이달 조건은 상담 시 확인해 드립니다. GLE 쿠페와 GLS 450(기본형)은 사전계약 중입니다.", model:"gle", image:"assets/img/new/gle-hero.jpg", link:"new-gle-gls.html", linkText:"신형 GLE·GLS 보기", validFrom:"2026-11-23" },
    { tag:"12월 계속", title:"GLC 사면 2027년 GLC 전기차 우선 배정", text:"12월 31일까지 GLC·GLC 쿠페(26·27년식) 또는 GLB 250+ electric을 출고하시면, 2027년에 원하시는 시기에 GLC 전기차를 우선 배정받을 수 있습니다. GLC 27년식은 이달 최대 12% 할인입니다.", model:"glc", validFrom:"2026-11-20", validTo:"2026-12-31" },
    { tag:"판매 시작", title:"GLC 전기차 · 구리전시장 실차 입고", text:"The all-new electric GLC(GLC 300 4MATIC electric)가 출고 차량으로 구리전시장에 들어왔습니다. 이제 판매가 시작됐습니다. 실차 사진과 주행거리·충전 정보를 확인해 보세요.", model:"glc-ev", image:"assets/img/news/glc-ev-side.jpg", link:"news-glc-electric.html", linkText:"실차 사진 보기", validFrom:"2026-11-19" },
    /* link가 있으면 '상담 받기' 대신 해당 페이지로 연결. 전시 종료 시 validTo를 종료일로 바꾸면 자동으로 내려갑니다 */
    { tag:"잠실 롯데몰 전시 중", title:"CLA 200 electric AMG Line · 시어 블루", text:"잠실 롯데몰 전시 차량이 전기 CLA로 바뀌었습니다. CLA 200 electric AMG Line(시어 블루)을 직접 보실 수 있고, 이달 조건은 상담 시 확인해 드립니다. 현장 QR로 상담신청하시면 벤츠 머그컵과 수제 쿠키를 드립니다.", model:"other", image:"assets/img/event/jamsil-cla-front.jpg", link:"event-jamsil.html", linkText:"전시·이벤트 보기", validFrom:"2026-12-18" },
    { tag:"사전계약 재구매 혜택", title:"The New S-Class (MY27)", text:"기존 E-Class 이상 보유 고객은 재구매 횟수에 따라 보증연장이 최대 +2년/+7만km까지 늘어납니다. 타 프리미엄 브랜드 보유 고객도 보증연장 +1년/+3만km.", model:"s-class", image:"assets/img/cat-s-news.jpg" },
    { tag:"12월 계속", title:"Electric CLA · GLB 250+ electric", text:"전기 CLA(CLA 200·CLA 250+)와 GLB 250+ electric의 100만원 현금 할인이 12월에도 이어집니다. 보조금은 지역·시점에 따라 달라 함께 확인해 드립니다.", model:"other" },
    { tag:"E 200 연식 변경", title:"E 200은 MY27로", text:"E 200 MY26 판매가 끝나 MY27로 진행합니다. MY27 E 200도 24개월 무이자 대상이며 금융 이용 시 Exclusive +4%, AMG Line +3%가 더해집니다.", model:"e-class" }
  ],

  /* ---------- 4-4. 이달의 구매전략 (직접 작성) ---------- */
  report: {
    month: "2026년 12월",
    title: "12월, 이렇게 사면 유리합니다",
    points: [
      { h:"E 300·GLC 27년식은 전체 재고로 할인 확대", p:"11월에는 위탁·전시 차량에만 주던 할인이 12월에는 전체 재고로 넓어졌습니다. E 300 4MATIC은 현금 10% + 금융 4% = 14%에 24개월 무이자·특별할부 연 5.23%, GLC는 현금 11% + 금융 1% = 12%입니다." },
      { h:"GLE는 쿠페 재고가 가장 유리", p:"26년식 GLE 450 쿠페는 현금 15% + 금융 4% = 19%에 24개월 무이자(연 4.28% 할부도 가능)입니다. GLE 450 SUV는 금융 할인이 +5%로 올랐지만 무이자는 끝나 일반할부 연 6.60%입니다." },
      { h:"AMG는 48개월 무이자", p:"AMG E 53·GLE 53·GLS 63·G 63·GLB 35는 24·36·48개월 무이자를 고를 수 있고, 일반 특별할부도 연 3%대입니다." },
      { h:"신형 S-Class는 재구매 고객 중심", p:"신형 S-Class 일반할부는 연 6.75%로 내려갔고, 기존 S-Class 보유 고객은 현금 4% + 특별할부 연 5.01%·주유 바우처 50만원까지 받을 수 있습니다." },
      { h:"기존 벤츠·MOU·계약 속도도 확인", p:"벤츠 재구매 +1~2%, Trade-in +1%, 타 브랜드 보유 시 GLC·GLE +1%, MOU 제휴사 +2%. 같은 달 안에 계약금부터 잔금까지 7일 안에 마치면 골든타임 사은품도 받을 수 있습니다." }
    ]
  },

  /* ---------- 4-5. 구매 전 확인할 혜택 ---------- */
  checks: [
    { t:"금융 프로그램", d:"무이자(선수금 65~75%)·저금리 할부, 특별 리스, 장기렌트를 같은 차로 나란히 비교" },
    { t:"벤츠 금융 재이용", d:"기존 벤츠파이낸셜·벤츠모빌리티 이용 고객은 할부 금리 약 0.4% 인하 (리텐션)" },
    { t:"장기렌트 (벤츠모빌리티)", d:"대부분 모델에서 장기렌트 이용 시 3% 할인 · 조건은 상담 시 확인" },
    { t:"재구매 · Trade-in", d:"기존 벤츠 보유 +1%, 인증중고차로 매각 시 +1%" },
    { t:"타 브랜드 보유", d:"GLC·GLE 구매 시 BMW·아우디·제네시스·볼보·포르쉐·랜드로버·렉서스 보유 +1%" },
    { t:"MOU 제휴사", d:"임직원·회원 +2%, 대표 +5% · 가족 명의 가능" },
    { t:"장기 재고 추가 할인 (12월)", d:"8월 1일 이전 전시장에 도착한 위탁 차량 +2%, 전시 차량 +3% 현금 추가 할인 · 해당 차량 여부는 상담 시 확인" },
    { t:"골든타임 사은품", d:"계약금~잔금 7일 이내 완료 시 사은품 1개 선택" },
    { t:"벤츠 신한카드", d:"카드 종류별 혜택은 구매 시점 기준으로 상담 시 안내" }
  ],

  /* ---------- 5. 출고 후기 (실제 고객 사례만 · 공개 동의 확인) ----------
     여기 한 곳만 고치면 홈·출고 이야기 목록·광고 상담 페이지·모델별 후기에 함께 반영됩니다.
     새 후기 추가: 맨 위에 한 덩어리를 복사해 넣고, 상세 글(story-번호.html)과 사진은 별도로 올립니다. */
  reviews: [
    { model:"e-class", car:"E 200 Exclusive", color:"화이트 · 베이지 시트", region:"구리전시장 출고", tag:"법인리스 · 재구매",
      worry:"화이트·베이지 조합을 구할 수 있을지, 할부와 리스 중 무엇이 맞을지",
      reason:"원하던 화이트·베이지 조합을 2일 만에 확보, 세금까지 고려해 법인 리스가 합리적",
      process:"서비스센터 방문 계기로 상담 → 기존 차량 정리 → 최대 할인·재구매 조건 → 할부·리스 비교 후 법인 리스 → 출고",
      photo:"assets/img/stories/st-e200ex-white-beige-1.jpg", date:"2026-12-30",
      link:"story-e200ex-white-beige.html",
      title:"E 200 Exclusive 화이트·베이지 | 원하던 조합을 2일 만에, 법인 리스 재구매 출고 이야기",
      thumb:"assets/img/stories/st-e200ex-white-beige-1.jpg", excerpt:"서비스센터 방문을 계기로 기존 차량을 정리하고 E 200 Exclusive를 재구매하신 법인 고객님. 구하기 어려울까 걱정하셨던 화이트·베이지 조합을 2일 안에 잡아드렸습니다.…" },
    { model:"gle", car:"GLE 350 4MATIC", color:"화이트 · 브라운 시트", region:"남양주 진접", tag:"전시차 · 벤츠파이낸셜 할부",
      worry:"주행거리가 많아 리스와 할부 중 무엇이 맞을지",
      reason:"전시차 할인으로 1억 1,800만원 차량을 9,500만원대에, 넉넉한 실내와 4MATIC",
      process:"전시장 방문·실차 확인 → 전시차 할인 최대 적용 → 벤츠파이낸셜 할부, 선수금 신한카드 결제로 캐시백 → 출고",
      photo:"assets/img/stories/st-gle350-white-1.jpg", date:"2026-12-18",
      link:"story-gle350-white-brown.html",
      title:"GLE 350 4MATIC 화이트 · 브라운 시트 | 남양주 진접 고객님, 전시차 할인 + 벤츠파이낸셜 할부로 출고한 이야기",
      thumb:"assets/img/stories/st-gle350-white-1.jpg", excerpt:"남양주 진접에서 전시장을 직접 찾아 주신 고객님께 출고해 드린 GLE 350 4MATIC입니다. 전시차 할인을 최대로 적용해 1억 1,800만원 차량을 9,500만원대에 계약하셨고, 주행거리가 많으셔서 리스 대신 벤츠파이낸셜 할부로 진행했습니다.…" },
    { model:"s-class", car:"S 450 4MATIC Long Exclusive", color:"블랙 · 브라운 시트", region:"인천", tag:"소개 · 리스 출고",
      worry:"플래그십 구매, 믿고 맡길 수 있는 담당자 찾기",
      reason:"Long 바디의 여유로운 뒷좌석, 블랙 외장과 브라운 가죽 실내",
      process:"출고 고객 소개로 상담 → 리스 조건(선납·기간·약정 거리) 비교 → 견적 만족 후 인천 출고",
      photo:"assets/img/stories/st-s450l-black-1.jpg", date:"2026-12-11",
      link:"story-s450l-black-brown.html",
      title:"S 450 4MATIC Long Exclusive 블랙 · 브라운 시트 | 소개로 오신 인천 고객님, 리스로 출고한 이야기",
      thumb:"assets/img/stories/st-s450l-black-1.jpg", excerpt:"출고 고객님의 소개로 인연이 닿은 인천 고객님께 리스로 출고해 드린 S 450 4MATIC Long Exclusive입니다. 블랙 외장에 브라운 나파 가죽 실내, 뒷좌석까지 여유로운 롱바디 플래그십입니다.…" },
    { model:"e-class", car:"E 300 4MATIC AMG Line", color:"블랙 · 브라운 시트", region:"인천", tag:"소개 · 리스 출고",
      worry:"소개받은 곳에서 리스 조건이 정말 괜찮은지 확인",
      reason:"블랙 외장 + 브라운 실내, AMG Line 디자인과 4MATIC",
      process:"출고 고객 소개로 상담 → 리스 조건 비교 → 견적 만족 후 인천 출고",
      photo:"assets/img/stories/st-e300amg-black-1.jpg", date:"2026-12-11",
      link:"story-e300amg-black-brown.html",
      title:"E 300 4MATIC AMG Line 블랙 · 브라운 시트 | 소개로 오신 인천 고객님, 리스로 출고한 이야기",
      thumb:"assets/img/stories/st-e300amg-black-1.jpg", excerpt:"먼저 출고해 드린 고객님의 소개로 인연이 닿은 인천 고객님께 리스로 출고해 드린 E 300 4MATIC AMG Line입니다. 블랙 외장에 브라운 가죽 실내, 사계절 든든한 4MATIC까지 고르신 조합입니다.…" },
    { model:"e-class", car:"E 200 AMG Line", color:"블랙 · 브라운 시트", region:"서울 은평구", tag:"리스 출고",
      worry:"블랙 외장에 어울리는 실내 색상 고르기",
      reason:"단정한 블랙 외장과 따뜻한 브라운 가죽 실내 조합, AMG Line 디자인",
      process:"원하는 색상 조합으로 재고 확인 → 리스 조건(선납·기간·약정 거리) 비교 → 리스로 출고",
      photo:"assets/img/stories/st-e200amg-black-1.jpg", date:"2026-12-04",
      link:"story-e200amg-black-brown.html",
      title:"E 200 AMG Line 블랙 · 브라운 시트 | 서울 은평구 고객님, 리스로 출고한 이야기",
      thumb:"assets/img/stories/st-e200amg-black-1.jpg", excerpt:"서울 은평구 고객님께 리스로 출고해 드린 차량입니다. 깊은 블랙 외장에 브라운 가죽 실내를 고르신 E 200 AMG Line. 겉은 단정하고 문을 열면 따뜻한 분위기가 살아나는 조합입니다.…" },
    { model:"e-class", car:"E 200 AMG Line (27년식)", color:"화이트 · 베이지 시트", region:"구리전시장 출고", tag:"27년식 · 24개월 무이자 (선수금 75%)",
      worry:"26년식으로 알아보던 중, 원하는 화이트·베이지 조합 찾기",
      reason:"원하던 색상 조합과 AMG Line의 스포티한 디자인",
      process:"26년식 대신 원하는 색상의 27년식으로 비교 상담 → 벤츠파이낸셜 24개월 무이자 할부(선수금 75%) → 출고",
      photo:"assets/img/rv-e200amg-white.jpg", date:"2026-11-15",
      link:"story-e200amg-white-27.html",
      title:"E 200 AMG Line 화이트 | 26년식 대신 원하던 색상으로, 27년식 무이자 할부 출고 이야기",
      thumb:"assets/img/stories/st-e200amg-white-1.jpg", excerpt:"처음에는 26년식으로 진행을 알아보고 계셨던 고객님께서, 꼭 원하시던 색상 조합을 위해 27년식을 선택하신 출고였습니다.…" },
    { model:"e-class", car:"E 200 Exclusive", color:"화이트 · 베이지 시트", region:"경기 안양 · 소개 고객", tag:"소개 고객 · 리스 출고",
      worry:"여러 리스 조건 가운데 어떤 견적이 유리한지 비교",
      reason:"클래식한 Exclusive 디자인과 화이트·베이지 조합",
      process:"기존 고객 소개로 상담 → 리스 조건 비교 → 산은캐피탈 리스 견적으로 결정 → 출고",
      photo:"assets/img/stories/st-anyang-2.jpg", date:"2026-11-11",
      link:"story-anyang-e200.html",
      title:"E 200 Exclusive 화이트 | 소개로 만난 안양 대표님, 리스 견적에 믿고 맡겨주신 출고 이야기",
      thumb:"assets/img/stories/st-anyang-1.jpg", excerpt:"이번 출고는 기존 고객님의 소개로 시작된 인연이었고, 경기도 안양에 거주하시는 대표님께서 저를 믿고 차량을 맡겨주셨습니다.…" },
    { model:"s-class", car:"S 450 4MATIC Long Exclusive", color:"블랙", region:"남양주 다산 · 소개 고객", tag:"S-Class 재구매 · 법인리스",
      worry:"오래 타던 S-Class의 교체 시기, 다른 차로는 바꾸기 어렵다는 고민",
      reason:"새로 바뀐 S-Class의 실내 디자인과 익숙한 승차감",
      process:"기존 출고 고객의 소개로 상담 → 법인리스로 진행 → 블랙 컬러 출고",
      photo:"assets/img/rv-s450-black.jpg", date:"2026-10-30",
      link:"story-175339397.html",
      title:"S450 4MATIC Long Exclusive 블랙 | S클래스 오너가 다시 S클래스를 선택한 이유",
      thumb:"assets/img/stories/st-175339397-1.jpg", excerpt:"오늘 소개해 드릴 차량은 메르세데스-벤츠의 플래그십 세단, S450 4MATIC Long Exclusive 블랙 모델입니다.…" },
    { model:"s-class", car:"S 450 4MATIC Long Exclusive", color:"웜그레이", region:"인천 송도 · 소개 고객", tag:"비대면 상담 · 개인사업자 리스",
      worry:"사업 운영 상황과 자금 계획에 맞는 구매 방식 선택",
      reason:"새로 나온 웜그레이 컬러와 S-Class의 품격",
      process:"상담·계약 비대면 진행 → 개인사업자 리스 → 송도로 직접 찾아가 출고",
      photo:"assets/img/rv-s450-grey.jpg", date:"2026-10-30",
      link:"story-175339181.html",
      title:"S450 4MATIC Long Exclusive | 새로운 웜그레이 컬러, 인천 송도 출고 이야기",
      thumb:"assets/img/stories/st-175339181-1.jpg", excerpt:"오늘 소개해 드릴 차량은 메르세데스-벤츠의 플래그십 세단, S450 4MATIC Long Exclusive 모델입니다.…" },
    { model:"e-class", car:"E 200 AMG Line", color:"화이트", region:"울산 · 원거리 고객", tag:"카톡 상담 하루 만에 계약 · 1주일 출고",
      worry:"울산 거주·해외 출장으로 전시장 방문이 어려운 상황",
      reason:"선물용 차량으로 스포티한 AMG Line 디자인",
      process:"카카오톡으로 할인·법인리스 견적 안내 → 하루 만에 계약 → 울산까지 직접 방문 출고",
      photo:"assets/img/rv-e200-ulsan.jpg", date:"2026-10-30",
      link:"story-175338884.html",
      title:"AI가 연결해 준 특별한 인연 김*준 대표님, 서울에서 울산까지 직접 찾아간 감동의 출고 이야기",
      thumb:"assets/img/stories/st-175338884-1.jpg", excerpt:"오늘 소개해 드릴 출고 이야기는 저에게도 오랫동안 기억에 남을 특별한 인연입니다.…" },
    { model:"gle", car:"GLE 450 4MATIC Coupé AMG Line", color:"화이트", region:"구리 · 전시장 방문 고객", tag:"방문부터 1주일 만에 출고",
      worry:"기존 소형 전기차의 주행 가능 거리가 아쉬움",
      reason:"SUV의 여유와 쿠페 디자인을 함께 갖춘 GLE 쿠페",
      process:"전시장 방문 상담 → 프로모션·실구매 견적 비교 → 계약 1주일 만에 출고",
      photo:"assets/img/rv-gle-coupe.jpg", date:"2026-10-30",
      link:"story-175338499.html",
      title:"[구리 벤츠 출고 후기] GLE 450 4MATIC Coupe AMG Line, 전시장 방문부터 단 1주일 만의 출고까지!",
      thumb:"assets/img/stories/st-175338499-1.jpg", excerpt:"오늘 소개해 드릴 차량은 세련된 쿠페 디자인과 SUV의 존재감을 동시에 갖춘 프리미엄 모델,…" },
    { model:"e-class", car:"E 200 AMG Line", color:"블랙", region:"구리 · 전시장 방문 고객", tag:"방문 당일 계약",
      worry:"E-Class 디자인·주요 사양과 구매 조건 비교",
      reason:"AMG Line의 스포티한 외관과 실내",
      process:"전시장 상담 → 당일 계약 → 배정·출고 일정 안내 → 기능 설명 후 인도",
      photo:"assets/img/rv-e200-black.jpg", date:"2026-10-16",
      link:"story-175125600.html",
      title:"메르세데스-벤츠 E200 AMG Line 최대할인으로 출고 후기",
      thumb:"assets/img/stories/st-175125600-1.jpg", excerpt:"오늘 소개해 드릴 차량은 메르세데스-벤츠 E200 AMG Line입니다.…" },
    { model:"gle", car:"GLE 350", color:"블랙", region:"구리전시장 출고 준비", tag:"출고 준비 완료",
      worry:"", reason:"블랙 외장·블랙 실내 조합의 프리미엄 SUV", process:"인도 전 외관·실내 점검과 출고 준비",
      photo:"assets/img/rv-gle450d.jpg", date:"2026-10-12",
      link:"story-175066766.html",
      title:"벤츠 GLE 350 출고 준비 완료 | 블랙 컬러의 품격 있는 프리미엄 SUV",
      thumb:"assets/img/stories/st-175066766-1.jpg", excerpt:"Mercedes-Benz GLE 350 | Black…" }
  ],
  /* E-Class 상세 페이지 실제 사진 (구리전시장 출고·출고 준비 차량) */
  eclassGallery: [
    { src:"assets/img/ec-1.jpg", cap:"E-Class 화이트 · 출고 준비" },
    { src:"assets/img/ec-4.jpg", cap:"E 200 AMG Line 블랙 · 정면" },
    { src:"assets/img/ec-3.jpg", cap:"E 200 AMG Line 블랙 · 측면" },
    { src:"assets/img/ec-2.jpg", cap:"E 200 AMG Line 블랙 · 후면" },
    { src:"assets/img/ec-5.jpg", cap:"E 200 AMG Line 실내" },
    { src:"assets/img/ec-6.jpg", cap:"E 200 AMG Line 운전석" }
  ],

  /* ---------- 6. E-Class 상세 ---------- */
  eclass: {
    trims: [
      { name: "E 200 Exclusive", my: "27년식", price: 77500000, power: "4기통 가솔린 · 204 ps", drive: "후륜", point: "클래식한 디자인 · 편안한 승차감" },
      { name: "E 200 AMG Line", my: "27년식", price: 81000000, power: "4기통 가솔린 · 204 ps", drive: "후륜", point: "스포티한 내·외관 디자인" },
      { name: "E 300 4MATIC Exclusive", my: "27년식", price: 94800000, power: "4기통 가솔린 · 258 ps", drive: "4MATIC", point: "출력 여유 · 사계절 안정감" },
      { name: "E 300 4MATIC AMG Line", my: "27년식", price: 100100000, power: "4기통 가솔린 · 258 ps", drive: "4MATIC", point: "4MATIC + AMG Line 디자인" },
      { name: "E 350 e 4MATIC Exclusive", my: "26년식", price: 100000000, power: "플러그인 하이브리드 · 313 ps", drive: "4MATIC", point: "충전 환경이 있으면 전기 주행" },
      { name: "E 450 4MATIC AMG Line", my: "27년식", price: 117200000, power: "6기통 가솔린 · 381 ps", drive: "4MATIC", point: "6기통 + AMG Line" },
      { name: "E 450 4MATIC Exclusive", my: "27년식", price: 129500000, power: "6기통 가솔린 · 381 ps", drive: "4MATIC", point: "E-Class 상위 가솔린" }
    ],
    faq: [
      ["E 200과 E 300 4MATIC, 무엇을 기준으로 고르나요?", "도심 위주·합리적인 가격이 우선이면 E 200, 출력 여유와 겨울철·고속 안정감(사륜구동)을 원하면 E 300 4MATIC을 비교해 보세요. 할인율과 재고가 트림·연식마다 달라 실제 구매가는 상담 시 함께 계산해 드립니다."],
      ["Exclusive와 AMG Line은 성능 차이가 있나요?", "같은 파워트레인 기준으로는 주로 디자인 구성(그릴·범퍼·휠·실내 마감)의 차이입니다. 세부 사양은 연식별로 달라질 수 있어 상담 시 사양표로 비교해 드립니다."],
      ["E 350 e는 충전이 꼭 필요한가요?", "충전 없이도 하이브리드로 주행할 수 있지만, 전기 주행의 장점을 살리려면 자택·직장 충전 환경이 있는 편이 좋습니다."],
      ["할인율과 월 납입금은 어떻게 다른가요?", "할인율은 차량가에서 빠지는 금액이고, 월 납입금은 선수금·기간·금리·잔존가치에 따라 정해지는 금융 조건입니다. 할인이 크다고 월 납입금이 항상 낮은 것은 아니어서 두 가지를 따로 비교해 드립니다."],
      ["원하는 색상 재고가 있는지 알 수 있나요?", "희망 트림·외장·내장 색상을 남겨주시면 확인 가능한 재고와 예상 출고 시점을 안내해 드립니다."]
    ]
  },

  /* ---------- 7. 홈 FAQ ---------- */
  faq: [
    ["표시된 최대 할인은 누구나 받을 수 있나요?", "아닙니다. 최대 할인은 금융상품 이용, 재구매, 법인, 타 브랜드 보유 등 조건을 모두 충족한 경우입니다. 고객님 조건에서 실제 적용되는 항목만 골라 견적을 드립니다."],
    ["현금·할부·리스·렌트 중 무엇이 유리한가요?", "명의(개인·개인사업자·법인), 이용 기간, 비용 처리 여부, 보유 자금에 따라 달라집니다. 같은 차량으로 2~3가지 방식을 나란히 비교해 드립니다. 세금 관련 판단은 담당 세무사 확인을 권해 드립니다."],
    ["구리 전시장에 방문해야 하나요?", "견적·계약 안내는 전화·카카오로도 가능하며, 시승과 차량 확인은 방문 일정을 맞춰 드립니다. 원거리 고객 출고도 상담 가능합니다."],
    ["상담 신청하면 바로 계약해야 하나요?", "아닙니다. 견적 확인만으로도 충분히 상담 가능합니다."]
  ]
};
