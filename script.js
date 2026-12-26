/* ==========================================================================
   K Healthcare Clinic — Interactive Script
   - Bilingual EN / KR toggle with localStorage persistence
   - Treatment poster lightbox with keyboard & arrow navigation
   - Clinic booking modal & mobile navigation drawer
   - Today's operating hours highlight (Toronto/Eastern time)
   - One-click KakaoTalk ID copy with toast feedback
   ========================================================================== */

(function () {
  "use strict";

  const TRANSLATIONS = {
    en: {
      "nav.treatments": "Treatments",
      "nav.team": "Our Team",
      "nav.about": "About Us",
      "nav.reviews": "Reviews",
      "nav.clinics": "Clinics & Hours",
      "nav.contact": "Contact",
      "nav.book": "Book Now",
      "cta.bookNorthYork": "Book Now — North York",
      "cta.bookRichmondHill": "Book Now — Richmond Hill",
      "hero.badge": "Osteopathy & Physiotherapy Appointments Now Available · 오스테오 · 물리치료 예약 가능",
      "hero.lead":
        "Evidence-informed Registered Massage Therapy (RMT), Osteopathy, and Physiotherapy in North York & Richmond Hill — restoring movement, relieving pain, and supporting lasting recovery.",
      "trust.conditionsTitle": "80+ Clinical Conditions",
      "trust.conditionsSub": "Neurological & musculoskeletal care",
      "trust.bilingualTitle": "한국어 · English",
      "trust.bilingualSub": "Korean & English speaking team",
      "trust.insuranceTitle": "Insurance & MVA",
      "trust.insuranceSub": "Extended benefits & auto accident claims",
      "trust.parkingTitle": "Free Parking",
      "trust.parkingSub": "North York & Richmond Hill clinics",
      "disciplines.rmtTitle": "Registered Massage Therapy (RMT)",
      "disciplines.rmtDesc":
        "Advanced therapeutic massage combined with clinical physiotherapy principles for lasting pain and tension relief.",
      "disciplines.osteoTitle": "Osteopathy · 오스테오패스 도수치료",
      "disciplines.osteoDesc":
        "Hands-on manual therapy by a Korean-trained physiotherapist & certified Canadian Osteopathic Practitioner. Insurance covered.",
      "disciplines.physioTitle": "Physiotherapy · 물리치료",
      "disciplines.physioDesc":
        "Musculoskeletal & neurological rehabilitation, therapeutic exercise, pelvic health, and post-surgical recovery.",
      "treatments.eyebrow": "Specialized Clinical Programs",
      "treatments.title": "Specialized Treatments / 특수 치료 안내",
      "treatments.subtitle":
        "Registered Massage Therapy (RMT), Osteopath and Physiotherapy in North York (Yonge & Finch) and Richmond Hill (Leslie & West Beaver Creek). 한국어 · English — Korean and English speaking clinic.",
      "treatments.zoom": "Click to enlarge",
      "posters.p1Title": "Posture & Alignment Corrective Care",
      "posters.p1Sub": "Scoliosis · Forward Head · Bow Legs · Pelvis & Facial Asymmetry (Age 4+)",
      "posters.p2Title": "TMJ Pain & Facial Palsy (Bell's Palsy)",
      "posters.p2Sub": "Jaw joint pain · Clicking · Nerve regeneration & facial muscle therapy",
      "posters.p3Title": "Post-Breast Cancer Surgery Rehab",
      "posters.p3Sub": "Anti-adhesion release · Lymphatic massage · Available 1 month post-surgery",
      "posters.p4Title": "Stroke, Brain Hemorrhage & Spinal Rehab",
      "posters.p4Sub": "Integrated neurological rehab · Range of motion · Balance & pain relief",
      "posters.p5Title": "Car Accident (MVA) Auto Insurance Care",
      "posters.p5Sub": "Covered by auto insurance · Assessment, treatment plan & full claim guidance",
      "posters.p6Title": "Osteopathy · 오스테오패스 도수치료",
      "posters.p6Sub": "Insurance covered · Pain, corrective, exercise, CNS & adolescent posture care",
      "team.eyebrow": "Multidisciplinary Clinical Care",
      "team.title": "Our Team",
      "team.subtitle": "Meet Our Experienced Therapists",
      "team.kim.role": "RMT, PTA, Representative Operator",
      "team.kim.expTitle": "Professional Experiences",
      "team.kim.eduTitle": "Education & Certifications",
      "team.lee.role": "Osteopathic Manual Practitioner / PTA",
      "team.ji.role": "RMT",
      "team.kwon.role": "Registered Physiotherapist",
      "about.eyebrow": "Our Clinical Philosophy",
      "about.title": "About Us",
      "about.statLocations": "GTA Locations",
      "about.statTeam": "Integrated Care",
      "reviews.eyebrow": "Verified Patient Testimonials",
      "reviews.title": "Patient Reviews",
      "reviews.subtitle": "Real feedback from our North York and Richmond Hill patients on Setmore & Google.",
      "reviews.verifiedLabel": "Verified Setmore & Google Reviews",
      "reviews.rhPill": "Richmond Hill · 5.0 ★ (63 Reviews)",
      "reviews.nyPill": "North York · 5.0 ★ (9 Reviews)",
      "reviews.viewNy": "Read All North York Reviews on Setmore ↗",
      "reviews.viewRh": "Read All Richmond Hill Reviews on Setmore ↗",
      "clinics.eyebrow": "Visit Us",
      "clinics.title": "Our Clinics",
      "clinics.subtitle": "Two convenient locations in North York and Richmond Hill with complimentary parking.",
      "clinics.nyTitle": "North York Clinic",
      "clinics.rhTitle": "Richmond Hill Clinic",
      "clinics.freeParking": "Free Parking",
      "clinics.hours": "Hours",
      "clinics.closed": "Closed",
      "clinics.parkingVideo": "Parking Video Guide",
      "clinics.directions": "Open in Google Maps",
      "days.mon": "Mon",
      "days.tue": "Tue",
      "days.wed": "Wed",
      "days.thu": "Thu",
      "days.fri": "Fri",
      "days.sat": "Sat",
      "days.sun": "Sun",
      "footer.tagline": "Personalized treatments for stress and pain relief across North York and Richmond Hill.",
      "footer.contactTitle": "Contact Us",
      "footer.bookTitle": "Online Booking",
      "footer.copy": "Copy",
      "mobile.call": "Call",
      "modal.eyebrow": "Online Appointment",
      "modal.title": "Choose Your Clinic Location",
      "modal.desc": "Select a clinic below to view live availability and book directly on Setmore.",
      "toast.kakaoCopied": "KakaoTalk ID (samypt) copied to clipboard!",
    },
    ko: {
      "nav.treatments": "특수 치료",
      "nav.team": "치료사 소개",
      "nav.about": "클리닉 소개",
      "nav.reviews": "환자 후기",
      "nav.clinics": "지점 및 영업시간",
      "nav.contact": "문의",
      "nav.book": "예약하기",
      "cta.bookNorthYork": "노스욕 지점 예약하기",
      "cta.bookRichmondHill": "리치몬드힐 지점 예약하기",
      "hero.badge": "오스테오패스 · 물리치료 예약 가능 · Osteopathy & Physiotherapy Available",
      "hero.lead":
        "노스욕(영&핀치)과 리치몬드힐(레슬리&웨스트 비버 크릭)에서 한국 물리치료 임상 경험과 캐나다 RMT·오스테오패스·물리치료 전문성을 결합한 맞춤형 통증·재활 치료를 제공합니다.",
      "trust.conditionsTitle": "80개 이상 임상 질환 경험",
      "trust.conditionsSub": "신경계 및 근골격계 전문 재활",
      "trust.bilingualTitle": "한국어 · English 진료",
      "trust.bilingualSub": "한국어와 영어로 편안한 상담 및 치료",
      "trust.insuranceTitle": "개인보험 · 교통사고(MVA)",
      "trust.insuranceSub": "보험 커버 가능 및 자동차보험 클레임 안내",
      "trust.parkingTitle": "전 지점 무료 주차",
      "trust.parkingSub": "노스욕 · 리치몬드힐 지점 모두 무료 주차",
      "disciplines.rmtTitle": "등록 마사지 치료 (RMT)",
      "disciplines.rmtDesc":
        "단순한 일시적 완화를 넘어 물리치료 원리를 결합한 전문 마사지 치료로 근본적인 통증과 긴장을 해소합니다.",
      "disciplines.osteoTitle": "오스테오패스 도수치료 (Osteopathy)",
      "disciplines.osteoDesc":
        "한국 물리치료사 출신 캐나다 공인 오스테오패스 선생님의 정교한 도수치료. 개인 보험으로 받으실 수 있습니다.",
      "disciplines.physioTitle": "물리치료 (Physiotherapy)",
      "disciplines.physioDesc":
        "근골격계·신경계 재활, 운동치료, 골반저근(임신·출산 후) 전문 케어 및 수술 후 회복 재활을 제공합니다.",
      "treatments.eyebrow": "전문 임상 프로그램",
      "treatments.title": "특수 치료 안내 · Specialized Treatments",
      "treatments.subtitle":
        "노스욕(Yonge & Finch)과 리치몬드힐(Leslie & West Beaver Creek) 지점에서 RMT 마사지, 오스테오패스, 물리치료 팀이 협진하여 치료합니다. 각 포스터를 클릭하면 크게 보실 수 있습니다.",
      "treatments.zoom": "클릭해서 크게 보기",
      "posters.p1Title": "체형 교정 및 비대칭 치료",
      "posters.p1Sub": "척추측만증 · 거북목 · 라운드 숄더 · O다리 · 골반 및 안면 비대칭 (4세 이상)",
      "posters.p2Title": "턱관절(TMJ) 통증 & 안면마비(구안와사) 치료",
      "posters.p2Sub": "턱 통증·소리·개구 장애 · 전기자극 신경회복 및 안면근육 재활치료",
      "posters.p3Title": "유방암 수술 후 유착 방지 재활치료",
      "posters.p3Sub": "수술 부위 유착 완화 · 림프 순환 마사지 · 수술 1개월 후부터 가능",
      "posters.p4Title": "뇌졸중 · 뇌출혈 · 척수손상 통합 재활",
      "posters.p4Sub": "관절 가동범위 회복 · 마비측 기능 회복 · 균형 및 통증 치료",
      "posters.p5Title": "교통사고(MVA) 자동차보험 치료",
      "posters.p5Sub": "자동차보험 적용 물리치료·마사지 협진 · 클레임 절차 단계별 안내",
      "posters.p6Title": "오스테오패스 도수치료 (Osteopathy)",
      "posters.p6Sub": "보험 적용 · 통증치료 · 교정치료 · 운동치료 · 중추신경계 및 청소년 자세교정",
      "team.eyebrow": "협진 전문 치료팀",
      "team.title": "치료사 소개",
      "team.subtitle": "풍부한 임상 경험을 갖춘 K Healthcare Clinic 치료진을 만나보세요.",
      "team.kim.role": "RMT, PTA · 대표 원장",
      "team.kim.expTitle": "주요 경력",
      "team.kim.eduTitle": "학력 및 자격",
      "team.lee.role": "오스테오패스 도수치료사 / PTA",
      "team.ji.role": "등록 마사지 치료사 (RMT)",
      "team.kwon.role": "등록 물리치료사 (Physiotherapist)",
      "about.eyebrow": "클리닉 철학",
      "about.title": "클리닉 소개",
      "about.statLocations": "GTA 2개 지점",
      "about.statTeam": "RMT · 물리치료 · 오스테오 협진",
      "reviews.eyebrow": "실제 방문 환자 후기",
      "reviews.title": "환자 후기",
      "reviews.subtitle": "노스욕과 리치몬드힐 지점을 방문해 주신 환자분들이 Setmore와 Google에 남겨주신 실제 후기입니다.",
      "reviews.verifiedLabel": "Setmore · Google 실제 인증 후기",
      "reviews.rhPill": "리치몬드힐 · 5.0 ★ (리뷰 63개)",
      "reviews.nyPill": "노스욕 · 5.0 ★ (리뷰 9개)",
      "reviews.viewNy": "노스욕 지점 전체 리뷰 보기 (Setmore) ↗",
      "reviews.viewRh": "리치몬드힐 지점 전체 리뷰 보기 (Setmore) ↗",
      "clinics.eyebrow": "오시는 길",
      "clinics.title": "지점 및 영업시간",
      "clinics.subtitle": "노스욕과 리치몬드힐 2개 지점 모두 편리한 무료 주차가 가능합니다.",
      "clinics.nyTitle": "노스욕 지점 (North York)",
      "clinics.rhTitle": "리치몬드힐 지점 (Richmond Hill)",
      "clinics.freeParking": "무료 주차",
      "clinics.hours": "영업시간",
      "clinics.closed": "휴무",
      "clinics.parkingVideo": "무료 주차 안내 영상 보기",
      "clinics.directions": "구글 지도에서 열기",
      "days.mon": "월",
      "days.tue": "화",
      "days.wed": "수",
      "days.thu": "목",
      "days.fri": "금",
      "days.sat": "토",
      "days.sun": "일",
      "footer.tagline": "노스욕과 리치몬드힐에서 통증 완화와 기능 회복을 위한 맞춤형 치료를 제공합니다.",
      "footer.contactTitle": "문의하기",
      "footer.bookTitle": "온라인 예약",
      "footer.copy": "복사",
      "mobile.call": "전화",
      "modal.eyebrow": "온라인 예약",
      "modal.title": "방문하실 지점을 선택하세요",
      "modal.desc": "지점을 선택하시면 Setmore 실시간 예약 페이지로 바로 연결됩니다.",
      "toast.kakaoCopied": "카카오톡 ID (samypt)가 복사되었습니다!",
    },
  };

  const HTML_TRANSLATIONS = {
    en: {
      "team.kim.bio": `
        <p>Welcome to K Healthcare Clinic (Kim’s Massage Therapy).</p>
        <p>I am a <strong>Registered Massage Therapist in Canada</strong> with a strong clinical background in physiotherapy, having previously worked as a physiotherapist in a major rehabilitation centre in South Korea.</p>
        <p>I specialize in the treatment of <strong>neurological and musculoskeletal conditions</strong>, with clinical experience involving more than <strong>80 different clinical conditions</strong>. My approach goes beyond symptom relief by combining advanced massage therapy techniques with a comprehensive range of therapeutic modalities.</p>
        <p>Drawing on my extensive clinical experience, I take a <strong>personalized, evidence-informed approach</strong> to every treatment—carefully assessing each client, identifying the underlying contributors to pain and dysfunction, and developing a treatment plan tailored to their individual needs.</p>
        <p class="bio-highlight"><strong>My goal is not simply to relieve pain, but to restore movement, improve function, and support lasting recovery.</strong></p>
      `,
      "team.kim.expList": `
        <li>Sinchon Severance Adult Rehabilitation Therapy Intern Completion</li>
        <li>Short-term work at Gangnam St. Mary's Hospital, Department of Pain Medicine</li>
        <li>Full-time Physical Therapist, Department of Rehabilitation, Anam Hospital, Korea University</li>
        <li>Assistant Physical Therapist at Toronto North York Physiotherapy Clinic</li>
        <li>Leader at the Rehabilitation Missionary Team for CNS disorder patients</li>
        <li>Operation of K Healthcare Clinic and Kim's Massage Therapy Clinic</li>
      `,
      "team.kim.eduList": `
        <li>Graduated Korea University Physiotherapy</li>
        <li>Certified Physiotherapist in Korea</li>
        <li>Graduated Oxford College RMT with Honors</li>
        <li>Registered Massage Therapist in Canada</li>
      `,
      "team.lee.bio": `
        <p>Hyunho Lee brings a unique combination of <strong>physiotherapy, osteopathic manual practice, and hands-on rehabilitation experience</strong> to our clinic.</p>
        <p>Originally trained and licensed as a <strong>physiotherapist in Korea</strong>, Hyunho has developed strong expertise in <strong>manual therapy and pain management</strong>. His clinical approach focuses on identifying the underlying causes of pain, reducing muscle and joint tension, improving mobility, and restoring comfortable movement.</p>
        <p>As a <strong>certified Osteopathic Practitioner in Canada</strong>, Hyunho provides personalized, hands-on care tailored to each patient's condition and goals. He also holds a <strong>Level 2 Life Sports Instructor Certification</strong> administered by the Korea Sports Promotion Foundation.</p>
        <p class="bio-highlight">With his extensive clinical knowledge and strong hands-on skills, Hyunho is committed to helping patients <strong>reduce pain, move better, and return to the activities they enjoy.</strong></p>
      `,
      "team.ji.bio": `
        <p>Yoon-Jung Ji is a <strong>Registered Massage Therapist (RMT)</strong> with a physiotherapy assistant background, specializing in pain treatment.</p>
        <p>She has experience in physiotherapy and rehabilitation clinics across the Greater Toronto Area and is skilled in patient exercise programs and mobility support. With a diploma in <strong>Occupational Therapist and Physiotherapist Assistance with honors distinction</strong>, Yoon-Jung brings dedication, strong communication, and compassionate care to every patient she works with.</p>
      `,
      "team.kwon.bio": `
        <p>Subin Kwon is a <strong>Registered Physiotherapist</strong> who holds a Bachelor of Science in Physiotherapy from De La Salle Medical and Health Sciences Institute. She specializes in <strong>musculoskeletal rehabilitation</strong>, with a dedicated focus on restoring strength, mobility, and overall functional movement.</p>
        <p>Guided by a patient-centered approach, Subin integrates therapeutic exercise, movement retraining, manual therapy, and patient education to effectively relieve pain and enhance quality of life. She also holds specialized training in <strong>pelvic health</strong>, offering expert care for pregnancy, postpartum recovery, and urinary incontinence.</p>
      `,
      "about.body": `
        <p>At <strong>K Healthcare Clinic (Kim’s Massage Therapy)</strong>, we take a personalized and comprehensive approach to health and wellness. By combining <strong>advanced manual therapy techniques with physiotherapy principles</strong>, we provide individualized care designed to relieve pain, reduce stress, restore mobility, and support overall well-being.</p>
        <p>Every treatment is thoughtfully tailored to each client’s unique condition, lifestyle, and goals. We look beyond temporary symptom relief to identify contributing factors and support your body’s natural healing process.</p>
        <p class="about-commitment"><strong>Our commitment is to provide professional, compassionate care that helps you move better, feel better, and live better.</strong></p>
      `,
      "reviews.cards": `
        <article class="review-card">
          <div class="review-top">
            <span class="review-stars" aria-label="5 stars">★★★★★</span>
            <span class="review-source">Setmore · Richmond Hill</span>
          </div>
          <p class="review-quote">“Kim is absolutely amazing! My mom was experiencing significant arm pain and had difficulty moving her arm through its normal range of motion... After just two sessions, my mom noticed a huge improvement! I was also struggling with pain in every joint of my fingers... the difference has been incredible. Highly recommend Kim to anyone looking for help with joint pain and mobility issues!”</p>
          <div class="review-author"><strong>M</strong><span>Verified Patient</span></div>
        </article>
        <article class="review-card">
          <div class="review-top">
            <span class="review-stars" aria-label="5 stars">★★★★★</span>
            <span class="review-source">Google · Setmore</span>
          </div>
          <p class="review-quote">“One of the best massages I’ve ever had! This is so much more than just a massage. The practitioner is highly experienced in rehabilitation therapy, so they really understand the body and know exactly what areas need attention. I love that they combine professional rehabilitation techniques with massage.”</p>
          <div class="review-author"><strong>Sungmi AN</strong><span>Verified Patient</span></div>
        </article>
        <article class="review-card">
          <div class="review-top">
            <span class="review-stars" aria-label="5 stars">★★★★★</span>
            <span class="review-source">Google · North York</span>
          </div>
          <p class="review-quote">“I had been struggling for days with sudden back pain and couldn’t even go to work. Kim-ssam fit me in early in the morning and treated me, and I was honestly amazed—my pain was significantly better after just one session. She truly has magic hands. Even more than that, her kindness made me feel healed not only physically, but emotionally as well.”</p>
          <div class="review-author"><strong>M Kang</strong><span>Verified Patient</span></div>
        </article>
        <article class="review-card">
          <div class="review-top">
            <span class="review-stars" aria-label="5 stars">★★★★★</span>
            <span class="review-source">Setmore · Richmond Hill</span>
          </div>
          <p class="review-quote">“Ms. Kim's treatments are really effective. I had extreme lower back pain and she had tools that helped loosen the tension and I felt much better. Thanks Ms Kim!!!”</p>
          <div class="review-author"><strong>Doug</strong><span>Verified Patient</span></div>
        </article>
        <article class="review-card">
          <div class="review-top">
            <span class="review-stars" aria-label="5 stars">★★★★★</span>
            <span class="review-source">Setmore · North York</span>
          </div>
          <p class="review-quote">“Kim is a great massage therapist. A friend recommended her because of her excellent service. Due to my workouts everyday, my body was very sore, and in Kim's hands, I always left her clinic feeling much better and relaxed. I highly recommend her service.”</p>
          <div class="review-author"><strong>LEANDRA</strong><span>Verified Patient</span></div>
        </article>
        <article class="review-card">
          <div class="review-top">
            <span class="review-stars" aria-label="5 stars">★★★★★</span>
            <span class="review-source">Setmore · Richmond Hill</span>
          </div>
          <p class="review-quote">“Sung Ae Kim, you are the BEST and most knowledgeable RMT I've ever met. You are so professional and awesome. I am very happy I found you! You are now my one and only RMT.”</p>
          <div class="review-author"><strong>Arrhenius (Anthony) Alipio</strong><span>Verified Patient</span></div>
        </article>
      `,
    },
    ko: {
      "team.kim.bio": `
        <p>K Healthcare Clinic (김스 마사지 테라피)에 오신 것을 환영합니다.</p>
        <p>한국 대형 병원 재활의학과 물리치료사로서의 풍부한 임상 경험을 바탕으로 활동 중인 <strong>캐나다 공인 등록 마사지 치료사(RMT)</strong>입니다.</p>
        <p><strong>80여 가지 이상의 신경계 및 근골격계 질환</strong> 치료 경험을 바탕으로, 단순한 증상 완화를 넘어 전문 마사지 테크닉과 다양한 재활 치료 기법을 통합하여 접근합니다.</p>
        <p>환자 한 분 한 분을 세밀하게 평가하여 통증과 기능 저하의 근본 원인을 찾고, 개인의 상태에 맞춘 <strong>근거 기반 맞춤형 치료 계획</strong>을 수립합니다.</p>
        <p class="bio-highlight"><strong>단순히 통증만 덜어드리는 것이 아니라, 움직임을 회복하고 기능을 개선해 지속 가능한 회복을 돕는 것이 저의 목표입니다.</strong></p>
      `,
      "team.kim.expList": `
        <li>신촌 세브란스병원 성인재활치료 인턴 수료</li>
        <li>강남성모병원 통증의학과 단기 근무</li>
        <li>고려대학교 안암병원 재활의학과 물리치료실 정규 근무</li>
        <li>토론토 노스욕 물리치료 클리닉 물리치료 보조(PTA) 근무</li>
        <li>중추신경계(CNS) 질환 환자 재활 선교팀 리더</li>
        <li>K Healthcare Clinic 및 Kim's Massage Therapy Clinic 대표 운영</li>
      `,
      "team.kim.eduList": `
        <li>고려대학교 물리치료학과 졸업</li>
        <li>대한민국 물리치료사 면허 취득</li>
        <li>캐나다 Oxford College RMT 우등(Honors) 졸업</li>
        <li>캐나다 공인 등록 마사지 치료사(RMT)</li>
      `,
      "team.lee.bio": `
        <p>이현호 선생님은 <strong>물리치료, 오스테오패스 도수치료, 그리고 현장 재활 경험</strong>을 고루 갖춘 전문 치료사입니다.</p>
        <p><strong>대한민국 물리치료사 면허</strong>를 취득하고 도수치료와 통증 관리 분야에서 탄탄한 전문성을 쌓아왔으며, 통증의 근본 원인을 찾아 근육과 관절의 긴장을 완화하고 편안한 움직임을 되찾는 데 집중합니다.</p>
        <p><strong>캐나다 공인 오스테오패스(Osteopathic Practitioner)</strong>로서 환자별 상태와 목표에 맞춘 정교한 1:1 도수치료를 제공하며, 국민체육진흥공단 주관 <strong>생활스포츠지도사 2급</strong> 자격도 보유하고 있습니다.</p>
        <p class="bio-highlight">풍부한 임상 지식과 섬세한 수기 치료를 통해 환자분들이 <strong>통증을 줄이고, 더 자유롭게 움직이며, 즐거운 일상으로 복귀하실 수 있도록 돕겠습니다.</strong></p>
      `,
      "team.ji.bio": `
        <p>지윤정 선생님은 물리치료 보조(PTA) 경력을 겸비한 <strong>등록 마사지 치료사(RMT)</strong>로 통증 치료에 강점을 가지고 있습니다.</p>
        <p>광역 토론토(GTA) 내 여러 물리치료·재활 클리닉에서 다양한 환자를 돌보며 운동 프로그램과 가동성 회복 지원 경험을 쌓았으며, <strong>작업치료·물리치료 보조(OTA/PTA) 과정을 우등으로 졸업</strong>했습니다. 세심한 소통과 따뜻한 배려로 정성껏 치료합니다.</p>
      `,
      "team.kwon.bio": `
        <p>권수빈 선생님은 De La Salle Medical and Health Sciences Institute에서 물리치료학 학사를 취득한 <strong>등록 물리치료사(Registered Physiotherapist)</strong>입니다. 근력, 관절 가동성 및 전반적인 기능적 움직임 회복을 돕는 <strong>근골격계 재활</strong>을 전문으로 합니다.</p>
        <p>환자 중심의 접근을 바탕으로 치료적 운동, 움직임 재교육, 도수치료, 환자 교육을 통합하여 효과적인 통증 완화와 삶의 질 향상을 돕습니다. 또한 <strong>골반 건강(Pelvic Health) 전문 교육</strong>을 이수하여 임신, 산후 회복, 요실금 등에 대한 전문 물리치료를 제공합니다.</p>
      `,
      "about.body": `
        <p><strong>K Healthcare Clinic (Kim’s Massage Therapy)</strong>는 건강과 회복을 위한 개인 맞춤형 통합 치료를 지향합니다. <strong>전문 도수·마사지 기법과 물리치료 원리를 결합</strong>하여 통증 완화, 스트레스 해소, 가동성 회복 및 전반적인 웰빙을 돕습니다.</p>
        <p>모든 치료는 환자분의 고유한 상태, 생활 습관, 회복 목표에 맞춰 세심하게 설계됩니다. 일시적인 증상 완화에 그치지 않고 통증의 근본 원인을 찾아 우리 몸의 자연 치유력을 회복하도록 돕습니다.</p>
        <p class="about-commitment"><strong>더 잘 움직이고, 더 편안하게 느끼고, 더 건강하게 살아가실 수 있도록 전문적이고 따뜻한 치료를 약속드립니다.</strong></p>
      `,
      "reviews.cards": `
        <article class="review-card">
          <div class="review-top">
            <span class="review-stars" aria-label="5점">★★★★★</span>
            <span class="review-source">Setmore · 리치몬드힐</span>
          </div>
          <p class="review-quote">“스포츠 어깨 부상으로 김 원장님 도움을 엄청 받고 있습니다. 나이가 들수록 개인체조보다 한 단계 높은 스트레칭과 전문가의 도수 근육치료가 필요함을 느낍니다. 김 원장님 치료와 함께 어깨 통증이 현저히 낮아져서 가벼운 피클볼을 다시 시작해야 하겠습니다.”</p>
          <div class="review-author"><strong>Peter</strong><span>인증 후기</span></div>
        </article>
        <article class="review-card">
          <div class="review-top">
            <span class="review-stars" aria-label="5점">★★★★★</span>
            <span class="review-source">Google · Setmore</span>
          </div>
          <p class="review-quote">“정말 제대로 된 치료와 마사지를 받을 수 있는 곳입니다! 전문성과 실력이 정말 뛰어납니다. 단순히 마사지나 통증 완화에 그치는 것이 아니라, 불편한 부위의 원인을 정확히 파악하고 그에 맞는 효과적인 치료를 해주세요. 믿고 꾸준히 다닐 수 있는 정말 좋은 곳입니다!”</p>
          <div class="review-author"><strong>Michelle sungmi AN</strong><span>인증 후기</span></div>
        </article>
        <article class="review-card">
          <div class="review-top">
            <span class="review-stars" aria-label="5점">★★★★★</span>
            <span class="review-source">Setmore · 리치몬드힐</span>
          </div>
          <p class="review-quote">“어릴 때부터 척추측만 때문에 한국에서도 도수치료 전전하고 캐나다에서도 카이로나 RMT 여러 번 받아봤는데 최고 능력자이십니다... 너무 감사합니다...ㅠ”</p>
          <div class="review-author"><strong>앨리슨</strong><span>인증 후기</span></div>
        </article>
        <article class="review-card">
          <div class="review-top">
            <span class="review-stars" aria-label="5점">★★★★★</span>
            <span class="review-source">Setmore · 리치몬드힐</span>
          </div>
          <p class="review-quote">“오십견으로 고생할 때 너무 큰 도움이 되었고, 나의 소개로 많은 친구들이 선생님께 도움을 받았다. 모두 만족하고 다시 또 Kim 선생님께 방문할 것이다.”</p>
          <div class="review-author"><strong>Amy</strong><span>인증 후기</span></div>
        </article>
        <article class="review-card">
          <div class="review-top">
            <span class="review-stars" aria-label="5점">★★★★★</span>
            <span class="review-source">Setmore · 리치몬드힐</span>
          </div>
          <p class="review-quote">“원장님 몸도 아끼지 않으시고 치료해주시니 감동입니다. 또한 집에서도 가능한 운동도 알려주셔서 빠른 회복에 도움됩니다.”</p>
          <div class="review-author"><strong>Grace Lee</strong><span>인증 후기</span></div>
        </article>
        <article class="review-card">
          <div class="review-top">
            <span class="review-stars" aria-label="5점">★★★★★</span>
            <span class="review-source">Setmore · 리치몬드힐</span>
          </div>
          <p class="review-quote">“그동안 골치였던 통증이 갑자기 사라지는 기적 같은 일이 생겼다. 정확하게 통증의 원인이 되는 부분을 짚어주었다. 매우 만족스럽다.”</p>
          <div class="review-author"><strong>Youngae Baik</strong><span>인증 후기</span></div>
        </article>
      `,
    },
  };

  let currentLang = localStorage.getItem("kclinic_lang") || "en";

  function applyLanguage(lang) {
    currentLang = lang === "ko" ? "ko" : "en";
    document.documentElement.lang = currentLang;
    localStorage.setItem("kclinic_lang", currentLang);

    const dict = TRANSLATIONS[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    const htmlDict = HTML_TRANSLATIONS[currentLang];
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (htmlDict[key]) el.innerHTML = htmlDict[key];
    });

    document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-switch") === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang-switch"));
    });
  });

  // Sticky Header Shadow on Scroll
  const siteHeader = document.getElementById("siteHeader");
  function updateHeaderScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Highlight Today's Day in Clinic Hours (Toronto local time)
  function highlightTodayHours() {
    try {
      const torontoDayStr = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Toronto",
        weekday: "short",
      }).format(new Date());
      const map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      const todayIndex = map[torontoDayStr];
      if (todayIndex === undefined) return;

      document.querySelectorAll(`.hours-list li[data-day="${todayIndex}"]`).forEach((li) => {
        li.classList.add("is-today");
      });
    } catch (_) {
      // Fallback safely if timezone API unavailable
    }
  }
  highlightTodayHours();

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  // Copy KakaoTalk ID
  document.querySelectorAll("[data-copy-kakao]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const kakaoId = "samypt";
      try {
        await navigator.clipboard.writeText(kakaoId);
      } catch (_) {
        const tmp = document.createElement("textarea");
        tmp.value = kakaoId;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      showToast(TRANSLATIONS[currentLang]["toast.kakaoCopied"]);
    });
  });

  // Booking Location Modal
  const bookingModal = document.getElementById("bookingModal");
  function openBookingModal() {
    if (!bookingModal) return;
    closeLightbox();
    bookingModal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.hidden = true;
    if (!lightboxModal || lightboxModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll("[data-open-booking]").forEach((btn) => {
    btn.addEventListener("click", openBookingModal);
  });

  if (bookingModal) {
    bookingModal.addEventListener("click", (e) => {
      if (e.target === bookingModal || e.target.closest("[data-close-modal]")) {
        closeBookingModal();
      }
    });
  }

  // Treatment Poster Lightbox
  const posterCards = Array.from(document.querySelectorAll(".poster-card"));
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  let activeIndex = 0;

  function renderLightbox(index) {
    activeIndex = (index + posterCards.length) % posterCards.length;
    const card = posterCards[activeIndex];
    const img = card.querySelector("img");
    const heading = card.querySelector("figcaption h3");
    if (lightboxImg && img) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
    }
    if (lightboxCaption && heading) {
      lightboxCaption.textContent = heading.textContent;
    }
  }

  function openLightbox(index) {
    if (!lightboxModal) return;
    renderLightbox(index);
    lightboxModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.hidden = true;
    if (!bookingModal || bookingModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  posterCards.forEach((card, idx) => {
    card.addEventListener("click", () => openLightbox(idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  const lbClose = document.getElementById("lightboxClose");
  const lbPrev = document.getElementById("lightboxPrev");
  const lbNext = document.getElementById("lightboxNext");

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => renderLightbox(activeIndex - 1));
  if (lbNext) lbNext.addEventListener("click", () => renderLightbox(activeIndex + 1));

  if (lightboxModal) {
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeBookingModal();
      closeLightbox();
    } else if (lightboxModal && !lightboxModal.hidden) {
      if (e.key === "ArrowLeft") renderLightbox(activeIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(activeIndex + 1);
    }
  });

  // Apply saved language on load
  applyLanguage(currentLang);
})();
