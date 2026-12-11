import type { Locale } from "../../i18n/config.ts";
import type { LegalDoc } from "./types.ts";

// The Korean text is the reference version. Keep the four versions in step.

const ko: LegalDoc = {
  title: "개인정보처리방침",
  intro:
    "KONCI(이하 \"서비스\")를 운영하는 {operator}(이하 \"운영자\")는 이용자의 개인정보를 소중히 다루며, 「개인정보 보호법」 등 관련 법령을 따릅니다. 이 방침은 서비스가 어떤 정보를 왜 모으고, 어떻게 쓰고 보관하며, 이용자가 어떤 권리를 갖는지 설명합니다.",
  sections: [
    {
      heading: "1. 수집하는 개인정보와 방법",
      paragraphs: ["서비스는 아래 정보를 이용자가 직접 입력하거나 Google 로그인을 통해 받습니다."],
      items: [
        "로그인할 때(필수): Google 계정으로 로그인하면 이름, 이메일 주소, 프로필 사진을, 이메일로 로그인하면 이메일 주소를 받습니다. Google 계정의 이름은 닉네임의 초기값으로 쓰이고, 이메일 로그인은 임의의 닉네임이 부여됩니다.",
        "프로필(선택): 닉네임, 국적, 연령대, 성별. 입력하지 않아도 서비스를 이용할 수 있습니다. 병원을 저장하면 저장한 병원 목록도 보관하며, 본인만 볼 수 있습니다.",
        "후기를 쓸 때(필수): 진료비 영수증 사진, 영수증에서 읽은 병원명·결제일·결제 금액, 후기 내용·평점·방문일·진료 항목. 영수증에는 진료 내역 등 건강에 관한 정보가 포함될 수 있습니다.",
        "병원 관리자 신청 시: 신청자의 소속·역할 설명과 증빙 서류(사업자등록증, 재직 증명 등).",
        "신고·수정 요청 시: 신고 사유와 제출한 내용. 건의사항 게시판에 글을 쓸 때: 제목과 내용(작성자와 운영자만 볼 수 있습니다).",
        "자동으로 생성되는 정보: 로그인 상태를 유지하는 쿠키, 언어 설정 쿠키, 접속 기록(IP 주소, 접속 시각, 브라우저 정보)이 호스팅·인증 서비스에 남을 수 있습니다. 또한 쿠키 없이 페이지별 방문 수와 대략적인 국가, 기기·브라우저 종류를 통계로 집계합니다(Vercel Web Analytics). 검색어 등 주소의 질의 부분과 로그인·마이페이지·관리자 화면은 집계하지 않습니다.",
      ],
    },
    {
      heading: "2. 이용 목적",
      paragraphs: [
        "로그인할 때 받는 필수 정보는 회원으로서 서비스를 이용하는 계약을 이행하는 데 꼭 필요한 정보라서, 별도의 동의 없이 아래 목적에 처리합니다(개인정보 보호법 제15조 제1항 제4호). 프로필의 선택 정보는 이용자가 직접 입력한 경우에만 처리하며 언제든지 지울 수 있고, 영수증(민감정보)은 아래 3번처럼 따로 동의를 받습니다.",
      ],
      items: [
        "회원 식별과 로그인 유지, 부정 이용 방지",
        "영수증으로 실제 방문을 확인하고 후기를 게시하기 위한 검증(관리자가 영수증을 직접 확인)",
        "후기·병원 정보의 게시, 병원별 평점 집계",
        "신고와 수정 요청의 처리, 병원 관리자 자격 확인",
        "서비스 개선을 위한 통계(개인을 식별할 수 없는 형태)",
        "문의 응대와 공지, 영수증 확인 결과 안내 메일",
      ],
    },
    {
      heading: "3. 영수증 등 민감한 정보의 처리",
      paragraphs: [
        "영수증 사진은 비공개 저장소에 보관되며 다른 이용자에게 공개되지 않습니다. 후기 검증을 위해 관리자가 영수증 사진을 직접 확인합니다.",
        "영수증에는 진료 내역 등 건강에 관한 정보(민감정보)가 포함될 수 있으므로, 영수증을 올릴 때마다 수집·이용 목적, 항목, 보유 기간, 거부할 권리를 화면에 따로 안내하고 별도로 동의를 받으며, 동의한 시각을 기록합니다. 동의하지 않으면 영수증 인증이 필요한 후기는 쓸 수 없으며, 그 밖의 서비스는 그대로 이용할 수 있습니다. 주민등록번호, 카드 번호 등은 가리고 올리시길 권합니다.",
      ],
    },
    {
      heading: "4. 공개되는 정보",
      items: [
        "후기를 올리면 닉네임, 프로필 사진, 후기 내용, 평점, 방문일, 진료 항목이 다른 이용자에게 공개됩니다. 국적·연령대·성별을 입력했다면 후기에 함께 표시될 수 있습니다.",
        "이메일 주소, 영수증 이미지, 관리자 신청 증빙 서류, 신고 내용은 공개되지 않습니다.",
      ],
    },
    {
      heading: "5. 보유 기간과 파기",
      paragraphs: [
        "개인정보는 수집·이용 목적을 이루면 지체 없이 파기합니다. 다만 아래의 경우에는 해당 기간 동안 보관합니다.",
      ],
      items: [
        "회원 정보와 후기: 회원 탈퇴 또는 삭제 요청 시까지",
        "영수증 이미지와 심사 기록: 해당 후기가 게시되어 있는 동안입니다. 후기를 삭제하면 함께 삭제되고, 후기를 쓰지 않은 영수증은 업로드 30일 뒤(심사 중이면 심사가 끝난 뒤) 삭제됩니다. 같은 영수증의 재사용을 막기 위한 식별값(해시)만 더 오래 보관하며, 이 값으로는 영수증 내용을 알 수 없습니다",
        "관리자 신청 증빙 서류: 심사가 끝나고 관리자 자격이 유지되는 동안, 자격이 끝나면 파기",
        "접속 기록(IP 주소, 접속 시각, 브라우저 정보): 운영자가 따로 모아 보관하지 않으며, 호스팅·인증 업체(Vercel, Supabase)가 각자 정한 기간 동안 보관합니다. 그 밖에 법령에 따라 보관해야 하는 정보는 해당 법령이 정한 기간 동안 보관합니다",
      ],
    },
    {
      heading: "6. 제3자 제공",
      paragraphs: [
        "서비스는 이용자의 동의가 있거나 법령에 근거가 있는 경우(수사기관의 적법한 요청 등)를 제외하고 개인정보를 제3자에게 제공하지 않습니다.",
      ],
    },
    {
      heading: "7. 처리 위탁과 국외 이전",
      paragraphs: [
        "서비스 운영을 위해 아래 업체에 개인정보 처리를 맡깁니다. 이 중 일부는 개인정보를 국외에서 처리·보관합니다(국외 이전). 국외 이전은 이용자와의 계약을 이행하기 위한 처리 위탁·보관이며, 「개인정보 보호법」 제28조의8에 따라 아래 사항을 이 방침으로 알립니다.",
      ],
      items: [
        "Supabase Inc.(미국 법인, privacy@supabase.com): 회원 인증, 데이터베이스와 파일(영수증 이미지 등) 저장. 데이터는 대한민국 서울 리전(AWS ap-northeast-2)에 보관하므로 국외로 옮기지 않습니다.",
        "Vercel Inc.(미국, privacy@vercel.com): 웹 호스팅과 방문 통계. 서비스 서버는 서울 리전에서 동작하지만, 접속 기록(IP 주소, 접속 시각, 브라우저 정보)과 방문 통계는 미국 등 Vercel의 서버로 옮겨져 보관될 수 있습니다.",
        "Resend(Plus Five Five, Inc., 미국, support@resend.com): 메일 발송. 받는 분의 이메일 주소와 메일 내용(병원명, 영수증 확인 결과, 관리자 알림)이 미국으로 옮겨집니다.",
        "Google LLC(미국, policies.google.com/privacy의 문의 양식): Google 계정으로 로그인할 때의 인증. 로그인 요청 정보가 미국 등 Google의 서버로 전송됩니다.",
        "국외 이전 공통: 이전 시기와 방법은 서비스를 이용할 때 네트워크를 통한 전송이고, 보유 기간은 위탁 계약이 끝나거나 회원이 탈퇴할 때까지(접속 기록과 메일 발송 기록은 각 업체가 정한 기간)입니다. 국외 이전을 원하지 않으면 회원 탈퇴로 거부할 수 있으며, 이 경우 로그인이 필요한 서비스(후기 작성 등)는 이용할 수 없습니다. 로그인하지 않고 둘러볼 때도 접속 기록은 Vercel에 남습니다.",
      ],
    },
    {
      heading: "8. 이용자의 권리",
      paragraphs: [
        "이용자는 언제든지 자신의 개인정보를 열람·정정·삭제하거나 처리를 멈추도록 요구하고, 동의를 철회할 수 있습니다. 닉네임·국적·연령대·성별은 \"내 정보\" 화면에서 직접 고치고, 작성한 후기는 직접 삭제할 수 있습니다. 회원 탈퇴는 \"내 정보\" 화면의 \"회원 탈퇴\"에서 직접 할 수 있으며, 탈퇴하면 후기·영수증·관리자 신청 서류를 포함한 모든 정보가 즉시 삭제됩니다. 그 밖의 요청은 아래 연락처로 보내 주시면 지체 없이 처리합니다.",
      ],
    },
    {
      heading: "9. 쿠키",
      paragraphs: [
        "서비스는 로그인 상태 유지와 언어 설정을 위한 필수 쿠키만 사용하며, 광고·행태 분석 목적의 쿠키는 사용하지 않습니다. 브라우저 설정에서 쿠키를 막을 수 있으나, 그 경우 로그인이 유지되지 않을 수 있습니다.",
      ],
    },
    {
      heading: "10. 안전성 확보 조치",
      items: [
        "영수증과 증빙 서류는 비공개 저장소에 두고, 접근은 서버와 관리자 권한으로 제한합니다.",
        "데이터베이스에 행 단위 접근 제어를 적용하고, 관리자 계정을 제한합니다.",
        "관리자는 로그인할 때마다 인증 앱으로 2단계 인증을 거쳐야 관리 기능과 영수증 등 개인정보에 접근할 수 있습니다.",
        "관리자가 개인정보를 열람·처리한 기록(관리자 계정, 시각, 접속 IP, 대상, 수행한 업무)을 2년 이상 보관하고 정기적으로 점검합니다. 이 기록은 수정·삭제할 수 없으며, 회원이 탈퇴해도 법령에 따른 보관 의무 때문에 대상 회원의 식별값은 남습니다.",
        "전송 구간은 암호화(HTTPS)합니다.",
      ],
    },
    {
      heading: "11. 어린이의 개인정보",
      paragraphs: ["서비스는 만 14세 미만 어린이를 대상으로 하지 않으며, 만 14세 미만의 가입을 받지 않습니다. 로그인할 때 만 14세 이상임을 직접 확인받으며, 14세 미만의 가입 사실을 알게 되면 해당 정보를 삭제합니다."],
    },
    {
      heading: "12. 문의처와 권리 구제",
      paragraphs: [
        "개인정보 보호책임자: {operator}(운영자), 연락처 {contact}. 개인정보 관련 문의·불만과 열람·정정·삭제·처리정지 요청은 이 연락처로 받으며, 지체 없이 처리합니다.",
        "침해를 받으셨다면 개인정보분쟁조정위원회(1833-6972), 개인정보침해신고센터(privacy.kisa.or.kr, 118), 대검찰청(1301), 경찰청(182)에 도움을 요청할 수 있습니다.",
      ],
    },
    {
      heading: "13. 방침의 변경",
      paragraphs: ["이 방침을 바꿀 때는 시행 7일 전부터 서비스 화면에 알립니다. 이용자에게 불리한 변경은 시행 30일 전부터 서비스 화면에 알리고, 회원에게는 가입한 이메일로도 따로 알립니다."],
    },
  ],
};

const en: LegalDoc = {
  title: "Privacy Policy",
  intro:
    "{operator} (the \"Operator\"), who runs KONCI (the \"Service\"), treats your personal information with care and follows the Personal Information Protection Act of Korea and related laws. This policy explains what we collect and why, how we use and keep it, and what rights you have.",
  sections: [
    {
      heading: "1. What we collect and how",
      paragraphs: ["We receive the following information from you directly or through Google sign-in."],
      items: [
        "When you sign in (required): with Google, the name, email address and profile photo of your Google account; with email, your email address. A Google name becomes your starting nickname; an email sign-in gets a generic one.",
        "Profile (optional): nickname, country, age group and gender. You can use the Service without filling these in. If you save clinics, we also keep your list of saved clinics, which only you can see.",
        "When you write a review (required): a photo of your medical receipt, the clinic name, payment date and amount read from it, and your review text, rating, visit date and treatment. A receipt can contain details of your treatment, which is health-related information.",
        "When you apply as a clinic manager: a description of your role and proof documents (for example a business registration or employment certificate).",
        "When you report or request a correction: the reason and what you submitted. When you post on the suggestion board: the title and text (visible only to you and the operators).",
        "Generated automatically: cookies that keep you signed in and remember your language, and access logs (IP address, time, browser information) that our hosting and authentication providers may keep. We also count page visits, with the approximate country and device and browser type, as statistics without cookies (Vercel Web Analytics). Search words and other query parts of the address, and the sign-in, My page and admin screens, are not counted.",
      ],
    },
    {
      heading: "2. Why we use it",
      paragraphs: [
        "The required information we receive when you sign in is needed to perform our agreement to provide the Service to you as a member, so we process it for the purposes below without asking for separate consent (Personal Information Protection Act, Article 15(1)(4)). Optional profile information is processed only if you enter it yourself, and you can delete it at any time. Receipts (sensitive information) are handled only with separate consent, as described in section 3.",
      ],
      items: [
        "To identify members, keep you signed in and prevent misuse",
        "To confirm that a visit really happened through the receipt before a review is published (an administrator checks the receipt)",
        "To publish reviews and clinic information and to calculate clinic ratings",
        "To handle reports and correction requests and to check clinic manager eligibility",
        "To improve the Service with statistics that do not identify you",
        "To answer questions and send notices, including an email when your receipt has been checked",
      ],
    },
    {
      heading: "3. Receipts and other sensitive information",
      paragraphs: [
        "Receipt photos are stored privately and are never shown to other users. To verify a review, an administrator looks at the receipt photo.",
        "A receipt may show your treatment, which is health-related (sensitive) information. Each time you upload one, we show you the purpose, the items collected, how long they are kept and your right to refuse, ask for your separate consent and record when you gave it. If you do not agree you cannot write a receipt-verified review, but you can still use the rest of the Service. Please cover national ID numbers, card numbers and similar details before uploading.",
      ],
    },
    {
      heading: "4. What is made public",
      items: [
        "When you post a review, your nickname, profile photo, review text, rating, visit date and treatment are visible to others. If you entered a country, age group or gender, they may be shown with your review.",
        "Your email address, receipt images, manager proof documents and reports are not made public.",
      ],
    },
    {
      heading: "5. How long we keep it",
      paragraphs: ["We delete personal information without delay once its purpose is fulfilled. The following are kept for the periods shown."],
      items: [
        "Account details and reviews: until you leave or ask us to delete them",
        "Receipt images and check records: while the related review is published. They are deleted with the review, and receipts that never led to a review are deleted 30 days after upload (once the check is finished, if it was pending). Only a hash that stops the same receipt being reused is kept longer; it does not reveal what the receipt shows",
        "Manager proof documents: while the review is pending and the manager role lasts; deleted when the role ends",
        "Access logs (IP address, time, browser information): we do not collect them ourselves; our hosting and authentication providers (Vercel, Supabase) keep them for the periods they set. Anything else we must keep by law is kept for the period the law sets",
      ],
    },
    {
      heading: "6. Sharing with third parties",
      paragraphs: ["We do not give personal information to third parties unless you agree or the law requires it, such as a lawful request from an investigating authority."],
    },
    {
      heading: "7. Processors and transfers abroad",
      paragraphs: [
        "We rely on the companies below to run the Service. Some of them process or store personal information outside Korea (a transfer abroad). These transfers are processing and storage we entrust to them to provide the Service to you, and as Article 28-8 of the Personal Information Protection Act requires, this policy sets out the details below.",
      ],
      items: [
        "Supabase Inc. (a US company, privacy@supabase.com): sign-in, database and file storage (including receipt images). The data is stored in the Seoul region of Korea (AWS ap-northeast-2) and is not moved abroad.",
        "Vercel Inc. (USA, privacy@vercel.com): web hosting and visit statistics. The Service's server runs in the Seoul region, but access logs (IP address, time, browser information) and visit statistics may be moved to and kept on Vercel's servers in the USA and elsewhere.",
        "Resend (Plus Five Five, Inc., USA, support@resend.com): sending email. The recipient's email address and the content of the mail (clinic name, receipt check result, administrator alerts) are moved to the USA.",
        "Google LLC (USA, contact form at policies.google.com/privacy): authentication when you sign in with Google. The sign-in request is sent to Google's servers in the USA and elsewhere.",
        "For all transfers abroad: the information is sent over the network when you use the Service, and kept until the contract with the company ends or you leave (access logs and email records for the periods each company sets). You can refuse a transfer abroad by deleting your account, but then you cannot use the features that need sign-in, such as writing reviews. Access logs are kept by Vercel even when you browse without signing in.",
      ],
    },
    {
      heading: "8. Your rights",
      paragraphs: [
        "You can at any time ask to see, correct or delete your personal information, ask us to stop processing it, or withdraw your consent. You can edit your nickname, country, age group and gender on the \"My page\" screen and delete your own reviews yourself. You can leave the Service yourself with \"Delete account\" on the \"My page\" screen, which immediately deletes everything, including reviews, receipts and manager proof documents. For anything else, write to the address below and we will act without delay.",
      ],
    },
    {
      heading: "9. Cookies",
      paragraphs: ["We only use essential cookies for keeping you signed in and remembering your language. We do not use cookies for advertising or behavioral tracking. You can block cookies in your browser, but then you may not stay signed in."],
    },
    {
      heading: "10. Security",
      items: [
        "Receipts and proof documents are kept in private storage, and access is limited to the server and administrators.",
        "The database uses row-level access control and administrator accounts are limited.",
        "Administrators must pass two-step verification with an authenticator app each time they sign in before they can use admin features or reach personal information such as receipts.",
        "We keep a record of administrators viewing or handling personal information (account, time, IP address, whose information and what was done) for at least two years and review it regularly. The record cannot be changed or deleted, and because the law requires it to be kept, the member identifier in it remains even after the member leaves.",
        "Data in transit is encrypted (HTTPS).",
      ],
    },
    {
      heading: "11. Children",
      paragraphs: ["The Service is not aimed at children under 14 and does not accept sign-ups from them. You confirm that you are 14 or older when you sign in, and if we learn that a child under 14 has signed up we will delete that information."],
    },
    {
      heading: "12. Contact and remedies",
      paragraphs: [
        "Person responsible for privacy protection: {operator} (the Operator), {contact}. Send privacy questions, complaints and requests to see, correct, delete or stop processing your information to this address; we act on them without delay.",
        "If your rights are violated you can also contact the Personal Information Dispute Mediation Committee (1833-6972), the Personal Information Infringement Report Center (privacy.kisa.or.kr, 118), the Supreme Prosecutors' Office (1301) or the National Police Agency (182).",
      ],
    },
    {
      heading: "13. Changes",
      paragraphs: ["We announce changes in the Service at least 7 days before they take effect. Changes that are less favorable to you are announced at least 30 days before, and members are also told individually at the email address they signed up with."],
    },
  ],
};

const ja: LegalDoc = {
  title: "プライバシーポリシー",
  intro:
    "KONCI(以下「本サービス」)を運営する{operator}(以下「運営者」)は、利用者の個人情報を大切に扱い、韓国の個人情報保護法などの関連法令に従います。本ポリシーでは、どのような情報をなぜ収集し、どのように利用・保管するか、また利用者にどのような権利があるかを説明します。",
  sections: [
    {
      heading: "1. 収集する個人情報と方法",
      paragraphs: ["以下の情報を、利用者の入力またはGoogleログインを通じて取得します。"],
      items: [
        "ログイン時(必須):Googleでログインする場合はGoogleアカウントの名前・メールアドレス・プロフィール写真、メールでログインする場合はメールアドレス。Googleの名前はニックネームの初期値になり、メールログインでは任意のニックネームが付きます。",
        "プロフィール(任意):ニックネーム、国籍、年代、性別。入力しなくても本サービスを利用できます。病院を保存した場合は保存した病院のリストも保管し、本人だけが見られます。",
        "口コミ投稿時(必須):診療費領収書の写真、領収書から読み取った医療機関名・支払日・金額、口コミ本文・評価・受診日・診療内容。領収書には診療内容など健康に関する情報が含まれる場合があります。",
        "医療機関の管理者申請時:役割の説明と証明書類(事業者登録証、在職証明など)。",
        "通報・修正リクエスト時:理由と提出内容。ご意見板への投稿時:タイトルと本文(投稿者本人と運営者のみが閲覧できます)。",
        "自動的に生成される情報:ログイン状態維持用と言語設定用のCookie、およびアクセス記録(IPアドレス、時刻、ブラウザ情報)。ホスティング・認証事業者に残る場合があります。また、Cookieを使わずに、ページごとの訪問数とおおよその国、端末・ブラウザの種類を統計として集計します(Vercel Web Analytics)。検索語などアドレスのクエリ部分と、ログイン・マイページ・管理画面は集計しません。",
      ],
    },
    {
      heading: "2. 利用目的",
      paragraphs: [
        "ログイン時に受け取る必須情報は、会員としてサービスを利用する契約の履行に必要な情報であるため、別途の同意なく以下の目的で処理します(個人情報保護法第15条第1項第4号)。プロフィールの任意情報は利用者が自ら入力した場合にのみ処理し、いつでも削除できます。領収書(センシティブ情報)は、下記3のとおり別途同意を得て処理します。",
      ],
      items: [
        "会員の識別、ログイン状態の維持、不正利用の防止",
        "領収書による実際の受診の確認と口コミ掲載のための検証(管理者が領収書を直接確認)",
        "口コミ・医療機関情報の掲載と、医療機関ごとの評価の集計",
        "通報・修正リクエストの処理、医療機関管理者の資格確認",
        "個人を特定できない形での統計によるサービス改善",
        "お問い合わせ対応とお知らせ(領収書の確認結果のメールを含む)",
      ],
    },
    {
      heading: "3. 領収書などセンシティブな情報の扱い",
      paragraphs: [
        "領収書の写真は非公開のストレージに保管され、他の利用者には表示されません。口コミの検証のため、管理者が領収書の写真を直接確認します。",
        "領収書には診療内容など健康に関する情報(センシティブ情報)が含まれることがあるため、アップロードのたびに利用目的・項目・保有期間・同意を拒否する権利を画面で別途ご案内して個別に同意をいただき、同意した日時を記録します。同意されない場合、領収書認証が必要な口コミは書けませんが、その他の機能は引き続き利用できます。マイナンバー相当の番号やカード番号などは隠してアップロードすることをおすすめします。",
      ],
    },
    {
      heading: "4. 公開される情報",
      items: [
        "口コミを投稿すると、ニックネーム、プロフィール写真、口コミ本文、評価、受診日、診療内容が他の利用者に公開されます。国籍・年代・性別を入力している場合は、口コミと一緒に表示されることがあります。",
        "メールアドレス、領収書画像、管理者申請の証明書類、通報内容は公開されません。",
      ],
    },
    {
      heading: "5. 保有期間と破棄",
      paragraphs: ["個人情報は、利用目的を達成した後、遅滞なく破棄します。ただし次の情報は、記載の期間保管します。"],
      items: [
        "会員情報と口コミ:退会または削除の依頼まで",
        "領収書画像と審査記録:該当の口コミが掲載されている間。口コミを削除すると一緒に削除され、口コミを書かなかった領収書はアップロードの30日後(審査中の場合は審査の終了後)に削除されます。同じ領収書の再利用を防ぐ識別値(ハッシュ)のみ、より長く保管します。この値から領収書の内容は分かりません",
        "管理者申請の証明書類:審査中および管理者資格が続く間。資格が終了したら破棄",
        "アクセス記録(IPアドレス、時刻、ブラウザ情報):運営者が独自に収集・保管することはなく、ホスティング・認証事業者(Vercel、Supabase)がそれぞれ定める期間保管します。その他、法令により保管が必要な情報は法令が定める期間保管します",
      ],
    },
    {
      heading: "6. 第三者への提供",
      paragraphs: ["利用者の同意がある場合、または捜査機関からの適法な要請など法令に根拠がある場合を除き、個人情報を第三者に提供しません。"],
    },
    {
      heading: "7. 処理の委託と国外への移転",
      paragraphs: [
        "サービス運営のため、以下の事業者に個人情報の処理を委託します。このうち一部は個人情報を国外で処理・保管します(国外移転)。国外移転は利用者との契約を履行するための処理の委託・保管であり、韓国の個人情報保護法第28条の8に基づき、以下の事項を本ポリシーでお知らせします。",
      ],
      items: [
        "Supabase Inc.(米国法人、privacy@supabase.com):会員認証、データベースとファイル(領収書画像など)の保管。データは韓国ソウルリージョン(AWS ap-northeast-2)に保管し、国外には移転しません。",
        "Vercel Inc.(米国、privacy@vercel.com):Webホスティングと訪問統計。サービスのサーバーはソウルリージョンで動作しますが、アクセス記録(IPアドレス、時刻、ブラウザ情報)と訪問統計は米国などのVercelのサーバーに移転・保管されることがあります。",
        "Resend(Plus Five Five, Inc.、米国、support@resend.com):メール送信。受信者のメールアドレスとメールの内容(医療機関名、領収書の確認結果、管理者への通知)が米国に移転されます。",
        "Google LLC(米国、policies.google.com/privacy の問い合わせフォーム):Googleアカウントでログインする際の認証。ログインのリクエストが米国などのGoogleのサーバーに送信されます。",
        "国外移転の共通事項:移転の時期と方法はサービス利用時のネットワークを通じた送信で、保有期間は委託契約の終了または退会までです(アクセス記録とメール送信記録は各社が定める期間)。国外移転を望まない場合は退会により拒否できますが、その場合ログインが必要な機能(口コミの投稿など)は利用できません。ログインせずに閲覧する場合も、アクセス記録はVercelに残ります。",
      ],
    },
    {
      heading: "8. 利用者の権利",
      paragraphs: [
        "利用者はいつでも、自身の個人情報の閲覧・訂正・削除、処理の停止、同意の撤回を求めることができます。ニックネーム・国籍・年代・性別は「マイページ」で自分で編集でき、投稿した口コミも自分で削除できます。退会は「マイページ」の「退会」から自分で行え、口コミ・領収書・管理者申請の書類を含むすべての情報が直ちに削除されます。その他のご依頼は、下記の連絡先までお送りください。遅滞なく対応します。",
      ],
    },
    {
      heading: "9. Cookie",
      paragraphs: ["本サービスは、ログイン状態の維持と言語設定のための必須Cookieのみを使用し、広告や行動分析目的のCookieは使用しません。ブラウザでCookieを無効にできますが、その場合ログインが維持されないことがあります。"],
    },
    {
      heading: "10. 安全管理措置",
      items: [
        "領収書と証明書類は非公開ストレージに置き、アクセスをサーバーと管理者権限に限定します。",
        "データベースに行単位のアクセス制御を適用し、管理者アカウントを限定します。",
        "管理者はログインのたびに認証アプリによる2段階認証を経なければ、管理機能や領収書などの個人情報にアクセスできません。",
        "管理者が個人情報を閲覧・処理した記録(管理者アカウント、日時、接続IP、対象、行った業務)を2年以上保管し、定期的に点検します。この記録は変更・削除できず、法令上の保管義務のため、会員が退会しても対象会員の識別値は残ります。",
        "通信経路を暗号化(HTTPS)します。",
      ],
    },
    {
      heading: "11. 子どもの個人情報",
      paragraphs: ["本サービスは14歳未満の子どもを対象とせず、14歳未満の登録を受け付けません。ログイン時に14歳以上であることをご自身で確認していただき、14歳未満の登録が判明した場合は、その情報を削除します。"],
    },
    {
      heading: "12. お問い合わせ先と救済手段",
      paragraphs: [
        "個人情報保護責任者:{operator}(運営者)、連絡先 {contact}。個人情報に関するお問い合わせ・苦情、閲覧・訂正・削除・処理停止のご依頼はこの連絡先で受け付け、遅滞なく対応します。",
        "権利の侵害を受けた場合は、個人情報紛争調停委員会(1833-6972)、個人情報侵害申告センター(privacy.kisa.or.kr、118)、最高検察庁(1301)、警察庁(182)にも相談できます。",
      ],
    },
    {
      heading: "13. ポリシーの変更",
      paragraphs: ["本ポリシーを変更する場合は、施行の7日前からサービス上でお知らせします。利用者に不利な変更は施行の30日前からサービス上でお知らせし、会員には登録したメールアドレスにも個別にお知らせします。"],
    },
  ],
};

const zh: LegalDoc = {
  title: "隐私政策",
  intro:
    "运营 KONCI(以下简称“本服务”)的{operator}(以下简称“运营者”)重视用户的个人信息,并遵守韩国《个人信息保护法》等相关法律。本政策说明我们收集哪些信息、为何收集、如何使用和保存,以及您享有哪些权利。",
  sections: [
    {
      heading: "1. 收集的个人信息与方式",
      paragraphs: ["我们通过您的直接填写或 Google 登录获取以下信息。"],
      items: [
        "登录时(必填):使用 Google 登录时为 Google 账号的姓名、电子邮箱和头像;使用电子邮箱登录时为电子邮箱。Google 姓名将作为昵称的初始值,电子邮箱登录则会分配一个随机昵称。",
        "个人资料(选填):昵称、国籍、年龄段、性别。不填写也可使用本服务。如果收藏诊所，我们也会保存你的收藏列表，只有你本人可以查看。",
        "撰写评价时(必填):医疗收据照片,从中识别出的医院名称、付款日期和金额,以及评价内容、评分、就诊日期和诊疗项目。收据可能包含诊疗明细等与健康有关的信息。",
        "申请成为医院管理员时:对职责的说明和证明文件(如营业执照、在职证明)。",
        "举报或提交更正请求时:理由和所提交的内容。在建议留言板发帖时:标题和内容(仅您本人和运营者可见)。",
        "自动生成的信息:用于保持登录状态和记住语言的 Cookie,以及访问记录(IP 地址、访问时间、浏览器信息),托管和认证服务商可能会保留这些记录。此外,我们在不使用 Cookie 的情况下统计各页面的访问量、大致国家以及设备和浏览器类型(Vercel Web Analytics)。搜索词等网址中的查询部分,以及登录、我的页面和管理页面不计入统计。",
      ],
    },
    {
      heading: "2. 使用目的",
      paragraphs: [
        "登录时收到的必填信息是履行会员服务使用合同所必需的信息,因此无需另行同意即用于以下目的(《个人信息保护法》第15条第1款第4项)。个人资料中的选填信息仅在用户自行填写时处理,并可随时删除。收据(敏感信息)按下文第3条另行取得同意后处理。",
      ],
      items: [
        "识别会员、保持登录状态、防止滥用",
        "通过收据确认确实到访,并在发布评价前进行核验(由管理员直接查看收据)",
        "发布评价和医院信息,统计各医院的评分",
        "处理举报和更正请求,确认医院管理员资格",
        "以无法识别个人的统计数据改进服务",
        "答复咨询和发送通知(包括收据审核结果邮件)",
      ],
    },
    {
      heading: "3. 收据等敏感信息的处理",
      paragraphs: [
        "收据照片保存在非公开的存储中,不会向其他用户显示。为核验评价,管理员会直接查看收据照片。",
        "收据可能包含诊疗内容等与健康有关的信息(敏感信息),因此每次上传时,我们都会在页面上单独告知收集和使用的目的、项目、保存期限以及您拒绝同意的权利,另行征得您的同意,并记录同意的时间。如不同意,则无法撰写需要收据认证的评价,但仍可使用其他功能。建议上传前遮盖身份证号、银行卡号等信息。",
      ],
    },
    {
      heading: "4. 会公开的信息",
      items: [
        "发布评价后,您的昵称、头像、评价内容、评分、就诊日期和诊疗项目会向其他用户公开。如果您填写了国籍、年龄段或性别,它们可能与评价一同显示。",
        "您的电子邮箱、收据图片、管理员申请的证明文件和举报内容不会公开。",
      ],
    },
    {
      heading: "5. 保存期限与销毁",
      paragraphs: ["个人信息在达成使用目的后会立即销毁。以下信息按所列期限保存。"],
      items: [
        "会员信息与评价:直至您退出或要求删除",
        "收据图片与审核记录:在相关评价发布期间。删除评价时一并删除;未用于撰写评价的收据在上传 30 天后删除(审核中的在审核结束后)。仅保留用于防止同一收据重复使用的标识值(哈希),保存时间更长,无法据此得知收据内容",
        "管理员申请的证明文件:审核期间及管理员资格持续期间,资格终止后销毁",
        "访问记录(IP 地址、访问时间、浏览器信息):运营者不另行收集保存,由托管和认证服务商(Vercel、Supabase)按各自规定的期限保存。其他依法必须保存的信息按法律规定的期限保存",
      ],
    },
    {
      heading: "6. 向第三方提供",
      paragraphs: ["除非经您同意或法律有规定(如侦查机关的合法要求),我们不会向第三方提供个人信息。"],
    },
    {
      heading: "7. 委托处理与向境外传输",
      paragraphs: [
        "为运营本服务,我们委托以下公司处理个人信息,其中部分公司会在韩国境外处理和保存个人信息(向境外传输)。这些传输是为履行与您的合同而进行的委托处理和保存,我们根据韩国《个人信息保护法》第28条之8,在本政策中告知以下事项。",
      ],
      items: [
        "Supabase Inc.(美国公司,privacy@supabase.com):会员认证、数据库与文件(含收据图片)存储。数据保存在韩国首尔区域(AWS ap-northeast-2),不会传输到境外。",
        "Vercel Inc.(美国,privacy@vercel.com):网站托管和访问统计。本服务的服务器在首尔区域运行,但访问记录(IP 地址、访问时间、浏览器信息)和访问统计可能会传输并保存在 Vercel 位于美国等地的服务器上。",
        "Resend(Plus Five Five, Inc.,美国,support@resend.com):发送邮件。收件人的邮箱地址和邮件内容(医院名称、收据审核结果、管理员通知)会传输到美国。",
        "Google LLC(美国,policies.google.com/privacy 中的联系表单):使用 Google 账号登录时的认证。登录请求会发送到 Google 位于美国等地的服务器。",
        "境外传输的共同事项:传输时间和方式为使用本服务时通过网络传送,保存期限至委托合同终止或您注销账号为止(访问记录和邮件发送记录按各公司规定的期限)。如不希望向境外传输,可通过注销账号拒绝,但此后将无法使用需要登录的功能(如撰写评价)。未登录浏览时,访问记录也会保存在 Vercel。",
      ],
    },
    {
      heading: "8. 您的权利",
      paragraphs: [
        "您可以随时要求查阅、更正或删除您的个人信息,要求停止处理,或撤回同意。昵称、国籍、年龄段和性别可在“我的页面”自行修改,您发布的评价也可自行删除。注销账号可在“我的页面”的“注销账号”中自行完成,包括评价、收据和管理员申请文件在内的所有信息会立即删除。其他请求请发送至下方联系方式,我们会及时处理。",
      ],
    },
    {
      heading: "9. Cookie",
      paragraphs: ["本服务仅使用保持登录状态和记住语言所必需的 Cookie,不使用用于广告或行为分析的 Cookie。您可以在浏览器中禁用 Cookie,但这样可能无法保持登录。"],
    },
    {
      heading: "10. 安全措施",
      items: [
        "收据和证明文件存放在非公开存储中,访问仅限服务器和管理员权限。",
        "数据库采用行级访问控制,并限制管理员账号。",
        "管理员每次登录时都必须通过身份验证器应用完成两步验证,才能使用管理功能或访问收据等个人信息。",
        "管理员查阅和处理个人信息的记录(管理员账号、时间、访问 IP、对象、执行的操作)至少保存两年并定期检查。该记录无法修改或删除;由于法律规定的保存义务,即使会员注销账号,记录中的会员标识值仍会保留。",
        "传输过程加密(HTTPS)。",
      ],
    },
    {
      heading: "11. 儿童的个人信息",
      paragraphs: ["本服务不面向未满 14 周岁的儿童,也不接受其注册。登录时需由您自行确认已年满 14 周岁;如发现有未满 14 周岁者注册,我们将删除相关信息。"],
    },
    {
      heading: "12. 联系方式与救济途径",
      paragraphs: [
        "个人信息保护负责人:{operator}(运营者),联系方式 {contact}。有关个人信息的咨询、投诉以及查阅、更正、删除、停止处理的请求,请发送至该联系方式,我们会及时处理。",
        "如权益受到侵害,您还可以向个人信息纠纷调解委员会(1833-6972)、个人信息侵权举报中心(privacy.kisa.or.kr,118)、最高检察厅(1301)、警察厅(182)寻求帮助。",
      ],
    },
    {
      heading: "13. 政策的变更",
      paragraphs: ["修改本政策时,我们会在生效前至少 7 天在服务中公告;对用户不利的修改,将提前至少 30 天在服务中公告,并另行发送邮件至会员注册时的邮箱。"],
    },
  ],
};

export const PRIVACY: Record<Locale, LegalDoc> = { ko, en, ja, zh };
