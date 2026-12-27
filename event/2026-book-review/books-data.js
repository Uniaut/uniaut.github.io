/* ==========================================================================
   2026 Book Reviews — 완독 도서 데이터 (시간순 · 총 14권)
   quote(한 줄 평)는 직접 작성할 수 있도록 placeholder로 두고,
   memo(review detail)에 작성하신 평을 반영했습니다.
   ========================================================================== */

window.SITE_COPY = {
  introTitle: '2026 독서 연말결산',
  introCredit: 'read / reviewed by Geonwoo Choi',
  introBody: [
    '2026년, 제가 읽은 책을 소개하는 시간을 가져보겠습니다.',
    '그냥 읽고 기록한 것뿐, 추천하는 것이 아님을 밝힙니다.'
  ],
  stackNote: [
    '2026년 돌이켜보니 책을 꽤 많이 읽었더라고요.',
    '한 해를 되짚어볼 겸 해서 소개해봅니다.',
    '이번에는 정말 다양하게 많이 읽었습니다. 캐주얼한 소설도 읽고, 비문학, 자계서, 에세이, 불쏘시개 등 가리지 않고 읽었는데, 덕분에 이야깃거리가 많은 것 같습니다.',
    '멘사 독서모임(멘부커 - 분명 가입할 땐 난독증이었는데 ㅋㅋㅎ) 좋은 책을 소개받아서 기쁩니다.',
    '같이 교환독서 하자고 했을 때 흔쾌히 추진해준 짜감자들에게도 감사의 말 전합니다.',
    '내년에는 경제 책이랑, 장편 소설을 좀 더 많이 읽어봐야겠습니다.'
  ],
  outroAwards: [
    {
      label: '올해의 책',
      title: '거인의 어깨 1',
      author: '홍진채',
      cover: './assets/covers/02.jpg'
    },
    {
      label: '올해의 불쏘시개',
      title: '나는 나로 살기로 했다',
      author: '김수현',
      cover: './assets/covers/13.jpg'
    }
  ],
  outroClosing: '2027년도 많이 읽고, 재밌게 읽자!',
  outroEnd: '-끝-'
};

window.PARTIAL_BOOKS_2026 = [
  {
    bookNumber: 15,
    status: '절반 정도 읽음',
    title: '국가는 왜 실패하는가',
    author: '대런 애쓰모글루, 제임스 A. 로빈슨',
    cover: './assets/covers/p01.jpg',
    quote: null,
    memo: [
      '흥미로운데 너무 길어요. 마저 읽는게 목표임'
    ],
    design: {
      mode: 'split',
      primary: '#9D9736',
      secondary: '#2B2722',
      splitAt: 68,
      ink: '#FFFFFF',
      inkMuted: 'rgba(255, 255, 255, 0.8)',
      border: 'rgba(255, 255, 255, 0.34)'
    }
  },
  {
    bookNumber: 16,
    status: '1장까지 읽음',
    title: '고통의 문제',
    author: 'C. S. 루이스',
    cover: './assets/covers/p02.jpg',
    quote: null,
    memo: [
      '기독교인들끼리 대화하는 장소에 난입한 불청객이 된 기분. 1장 읽고 포기함',
      '교회 다니는 친구 피셜, 변증법적 기독교 철학에 대해 굳이 알아보고 싶다면 스크루테이프의 편지를 추천한다고 한다.'
    ],
    design: {
      mode: 'gradient',
      primary: '#F5F5F4',
      mid: '#DCDCD9',
      secondary: '#9E9D9B',
      ink: '#232322',
      inkMuted: 'rgba(35, 35, 34, 0.64)',
      border: 'rgba(35, 35, 34, 0.22)'
    }
  },
  {
    bookNumber: 17,
    status: null,
    title: '무라카미 T',
    author: '무라카미 하루키',
    cover: './assets/covers/p03.jpg',
    quote: null,
    memo: [
      '그냥 제주도 갔을 때 북카페 있길래 가서 읽었음',
      '노잼. 하루키의 에세이에 대한 안좋은 인상이 생김'
    ],
    design: {
      mode: 'solid',
      primary: '#F7F1F1',
      ink: '#3D2628',
      inkMuted: 'rgba(61, 38, 40, 0.64)',
      border: 'rgba(61, 38, 40, 0.22)'
    }
  },
  {
    bookNumber: 18,
    status: null,
    title: '시지프 신화',
    author: '알베르 카뮈',
    cover: './assets/covers/p04.jpg',
    quote: null,
    memo: [
      '독서모임 가려고 읽었음. 2회차.',
      '과거에 읽었을 땐 진짜 뭔내용인지 1도 이해 못하고 헤맸는데, 두 번째 읽으니까 좀 읽을 만하더이다? AI 도움 받아서 독해하니까 남는것도 더 많은 느낌임.'
    ],
    design: {
      mode: 'split',
      primary: '#A59A8B',
      secondary: '#F8F8F7',
      splitAt: 66,
      ink: '#FFFFFF',
      inkMuted: 'rgba(255, 255, 255, 0.82)',
      inkBottom: '#35302A',
      border: 'rgba(255, 255, 255, 0.36)'
    }
  }
];

window.BOOKS_2026 = [
  {
    chapter: 1,
    month: '1월',
    title: '실패를 통과하는 일',
    author: '박소령',
    cover: './assets/covers/01.jpg',
    quote: '사업병 걸렸을 때 한번 읽어보고 다시 생각해봐라',
    memo: [
      '사업이 잘 안풀렸다. 울었다. 이케이케 했어야 했다. 반복',
      '근데 재밌음 그리고 사업하면 진짜 얼마나 어떻게 힘들지 간접체험시켜주는게 유익했다'
    ],
    design: {
      mode: 'gradient',
      primary: '#0D437A',
      mid: '#5B7A9B',
      secondary: '#CCD4DD',
      ink: '#FFFFFF',
      inkMuted: 'rgba(255, 255, 255, 0.78)',
      inkBottom: '#163556',
      border: 'rgba(255, 255, 255, 0.34)'
    }
  },
  {
    chapter: 2,
    month: '1월',
    title: '거인의 어깨 1',
    author: '홍진채',
    cover: './assets/covers/02.jpg',
    quote: '가치투자 하라고 조가치투자 말고',
    memo: [
      '주식 투자에 접근하는 자세에 대한, 내가 생각하기에 가장 읽기 좋은 바이블임',
      '이거 못읽을거면 걍 바이낸스에서 단타쳐라. 어쭙잖게 주식시장에서 설치지 말고…'
    ],
    design: {
      mode: 'split',
      primary: '#B5B2AE',
      secondary: '#3D2E26',
      splitAt: 34,
      ink: '#F8F4EE',
      inkMuted: 'rgba(248, 244, 238, 0.72)',
      inkTop: '#2C221D',
      border: 'rgba(248, 244, 238, 0.28)'
    }
  },
  {
    chapter: 3,
    month: '2월',
    title: '거리의 현대사상',
    author: '우치다 타츠루',
    cover: './assets/covers/03.jpg',
    quote: '현대(2004년)',
    memo: [
      '2019년 출간으로 알고있었는데 알고보니 일본에서는 2004년에 출간한 책이더라?',
      '옛날 책이라 그런지 사상적으로도 옛날맛이 남. 특히 결혼이라든가, 비혼 이런거에 대해서',
      '"문화자본"에 대한 칼럼은 지금 봐도 굉장히 수려한듯. 문화의 계급별 수용 / 전파에 대한 사회적 분석은 많지만 개인의 경험 차원에서도 분명히 고찰할 지점이 있다.'
    ],
    design: {
      mode: 'solid',
      primary: '#F3F2ED',
      ink: '#1F211E',
      inkMuted: 'rgba(31, 33, 30, 0.62)',
      border: 'rgba(31, 33, 30, 0.2)'
    }
  },
  {
    chapter: 4,
    month: '2월',
    title: '브레이크넥',
    author: '댄 왕',
    cover: './assets/covers/04.jpg',
    quote: '중국공산당 놈들은 뭔 생각일까? 그것이 궁금할 때',
    memo: [
      '중국은 뭔 생각으로 경제/사회정책을 펼칠까?에 대한 대답',
      '저자는 중국 정부의 태도에 공정성을 포기한 극한의 탑-다운 효율주의가 근간에 있다고 답한다.'
    ],
    design: {
      mode: 'gradient',
      primary: '#BA2C1C',
      mid: '#8C3528',
      secondary: '#261514',
      ink: '#FFF7F4',
      inkMuted: 'rgba(255, 247, 244, 0.76)',
      border: 'rgba(255, 247, 244, 0.3)'
    }
  },
  {
    chapter: 5,
    month: '5월',
    title: '우리가 지혜라고 부르는 것의 비밀',
    author: '딜립 제스테, 스콧 라피',
    cover: './assets/covers/05.jpg',
    quote: '첫째, 똑똑하고도 어리석을 수 있다. 둘째, 당신은 그 예외가 아니다.',
    memo: [
      '지혜는 단순히 IQ나 다중지능으로 정의되는 것이 아님. 감정의 통제 수준, 가끔은 영적 동화력, 경험의 축적 등이 조합되어 형성됨.',
      '각 지혜의 요소를 개발하기 위해서는 어떤 훈련이 필요한가.. 같은것도 나오는데, 이건 가치관에 따라 받아들이는 것이 좀 다를 것 같음'
    ],
    design: {
      mode: 'gradient',
      primary: '#D7EAF4',
      mid: '#DEDFE8',
      secondary: '#E4D4E5',
      ink: '#282E3D',
      inkMuted: 'rgba(40, 46, 61, 0.66)',
      border: 'rgba(40, 46, 61, 0.22)'
    }
  },
  {
    chapter: 6,
    month: '8월',
    title: '급류',
    author: '정대건',
    cover: './assets/covers/06.jpg',
    quote: '고등학교 백일장에도 이것보다 좋은 글이 많음',
    memo: [
      '이런게 순문학이라고 생각하는 사람이 생길까봐 두렵다. 문장력 실화인가 싶음'
    ],
    design: {
      mode: 'split',
      primary: '#8DA2AA',
      secondary: '#37474D',
      splitAt: 66,
      ink: '#FFFFFF',
      inkMuted: 'rgba(255, 255, 255, 0.78)',
      inkBottom: '#E6EFF2',
      border: 'rgba(255, 255, 255, 0.34)'
    }
  },
  {
    chapter: 7,
    month: '9월',
    title: '쓸모 있는 사고를 위한 최소한의 철학',
    author: '이충녕',
    cover: './assets/covers/07.jpg',
    quote: '내용은 좋은데 너무 맥주 샘플러마냥 겉핥기로 다룬다',
    memo: [
      '사상이 테마별로 겉핥기로 소개되어 있는 롯데프리미엄아울렛 같은 책임',
      '이것보다는 적은 테마를 꾸준히 밀었으면 재밌게 읽었을 것 같음.'
    ],
    design: {
      mode: 'gradient',
      primary: '#5C4A6E',
      mid: '#6E7A8E',
      secondary: '#B28F61',
      ink: '#FFFFFF',
      inkMuted: 'rgba(255, 255, 255, 0.78)',
      border: 'rgba(255, 255, 255, 0.34)'
    }
  },
  {
    chapter: 8,
    month: '9월',
    title: '나의 첫 번째 부동산 교과서',
    author: '송희구',
    cover: './assets/covers/08.jpg',
    quote: '진짜로 첫 부동산 교과서임. 거의 아파트에 대해 다루긴 함',
    memo: [
      '매우 유익했습니다. 부동산 공부 하긴 해야지…'
    ],
    design: {
      mode: 'solid',
      primary: '#F2ECE4',
      ink: '#2A2724',
      inkMuted: 'rgba(42, 39, 36, 0.62)',
      border: 'rgba(42, 39, 36, 0.2)'
    }
  },
  {
    chapter: 9,
    month: '9월',
    title: '럭키드로우',
    author: '드로우앤드류',
    cover: './assets/covers/09.jpg',
    quote: '썩드류 나가라',
    memo: [
      '대기업 직원 혐오증있음? 뭐 대겹 다니면 자아실현 못하고 다 기계부품으로 생각하는 느낌이 좀 역하다. 그리고 똑같은 말 반복하는게 너무 심함. 책 뒷부분 50%정도는 날려도 될듯',
      '어렸을 때는 못느꼈는데 지금보니 성공팔이가 굉장히 심하더라.'
    ],
    design: {
      mode: 'split',
      primary: '#147842',
      secondary: '#2E2A24',
      splitAt: 68,
      ink: '#FFFFFF',
      inkMuted: 'rgba(255, 255, 255, 0.78)',
      border: 'rgba(255, 255, 255, 0.32)'
    }
  },
  {
    chapter: 10,
    month: '10월',
    title: '가면산장 살인사건',
    author: '히가시노 게이고',
    cover: './assets/covers/10.jpg',
    quote: '히가시노 게이고가 편차가 심하다고는 들었으나... 흠',
    memo: [
      '난 추리물 잘 안읽어서 그런지 괜찮았는데 다들 싫어하더라? 등장인물 하나가 너무 천박하긴 했음'
    ],
    design: {
      mode: 'split',
      primary: '#2F4832',
      secondary: '#B6231D',
      splitAt: 68,
      ink: '#FFFFFF',
      inkMuted: 'rgba(255, 255, 255, 0.78)',
      border: 'rgba(255, 255, 255, 0.32)'
    }
  },
  {
    chapter: 11,
    month: '10월',
    title: '나의 돈 많은 고등학교 친구',
    author: '송희구',
    cover: './assets/covers/11.jpg',
    quote: '난 그냥 이런거 참고 보는 편인데 싫어하는 사람은 매우 싫어했음',
    memo: [
      '그냥 뭐… 웹소설틱함… 별로 영양가는 없었고'
    ],
    design: {
      mode: 'solid',
      primary: '#ECE1CE',
      ink: '#2D2720',
      inkMuted: 'rgba(45, 39, 32, 0.64)',
      border: 'rgba(45, 39, 32, 0.22)'
    }
  },
  {
    chapter: 12,
    month: '10월',
    title: '맥베스',
    author: '윌리엄 셰익스피어',
    cover: './assets/covers/14.jpg',
    quote: '슬립노모어 보려고 예습함',
    memo: [
      '슬립노모어 보려고 예습함',
      '메인 콘텐츠인 공연에 대해서 후기 남기자면, 내돈주고는 안봤을 것 같음. 하지만 굉장히 강렬하고 긴장감있게 3시간을 보냈기 때문에 매우 기억에 남는다고 볼 수가 있겠다. 누군가 그 공연을 보고 싶다면 나처럼 원서 읽는다고 깝치지 말고 맥베스 유튜브 요약본을 읽고 가셈'
    ],
    design: {
      mode: 'split',
      primary: '#9D6E71',
      secondary: '#F8F7F6',
      splitAt: 66,
      ink: '#FFFFFF',
      inkMuted: 'rgba(255, 255, 255, 0.8)',
      inkBottom: '#3B282A',
      border: 'rgba(255, 255, 255, 0.36)'
    }
  },
  {
    chapter: 13,
    month: '11월',
    title: '보이지 않는 여자들',
    author: '캐럴라인 크리아도 페레스',
    cover: './assets/covers/12.jpg',
    quote: '좋은 주제, 편집증적인 내용, 스스로에 대한 의심이 없는 작가',
    memo: [
      '주제의식은 상당히 가치가 높다고 생각함. 일부 공감하고 적극적으로 시정이 필요하다고 느꼈던 부분도 있음.',
      '근데 좀 힘있는 근거에 집중하면 좋았을걸, 옆에 편집증적이고 편의적인 서술로 차별을 주장하는 내용이 있으니까 좋은 메시지가 퇴색되는 느낌. 남자가 허락하는 페미니즘 아니냐고? 어쩌라고요.'
    ],
    design: {
      mode: 'split',
      primary: '#1A84AE',
      secondary: '#2A1D1A',
      splitAt: 68,
      ink: '#FFFFFF',
      inkMuted: 'rgba(255, 255, 255, 0.78)',
      border: 'rgba(255, 255, 255, 0.32)'
    }
  },
  {
    chapter: 14,
    month: '12월',
    title: '나는 나로 살기로 했다',
    author: '김수현',
    cover: './assets/covers/13.jpg',
    quote: '출판계의 빚과 속음',
    memo: [
      '출판계의 빚과 속음입니다. 이런 책으로 돈 많이 벌어서 좋겠다.'
    ],
    design: {
      mode: 'split',
      primary: '#F8F7FA',
      secondary: '#9B6FA8',
      splitAt: 68,
      ink: '#35243D',
      inkMuted: 'rgba(53, 36, 61, 0.64)',
      inkBottom: '#FFFFFF',
      border: 'rgba(53, 36, 61, 0.22)'
    }
  }
];
