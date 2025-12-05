// 별빛 효과 생성
function createStars() {
    const starsContainer = document.querySelector('.stars');
    const stars2Container = document.querySelector('.stars2');
    const stars3Container = document.querySelector('.stars3');
    
    // 큰 별들
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (Math.random() * 2 + 1) + 's';
        starsContainer.appendChild(star);
    }
    
    // 중간 별들
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star star-small';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (Math.random() * 2 + 1) + 's';
        stars2Container.appendChild(star);
    }
    
    // 작은 별들
    for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.className = 'star star-tiny';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (Math.random() * 2 + 1) + 's';
        stars3Container.appendChild(star);
    }
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    createStars();
    initializeEventListeners();
});

// 2026년 말씀카드 성경 구절 데이터 (개역개정)
const bibleVerses = [
    {
        verse: "평안을 너희에게 끼치노니 곧 나의 평안을 너희에게 주노라 내가 너희에게 주는 것은 세상이 주는 것과 같지 아니하니라 너희는 마음에 근심하지도 말고 두려워하지도 말라",
        reference: "요한복음 14:27"
    },
    {
        verse: "내가 진실로 진실로 너희에게 이르노니 내 말을 듣고 또 나 보내신 이를 믿는 자는 영생을 얻었고 심판에 이르지 아니하나니 사망에서 생명으로 옮겼느니라",
        reference: "요한복음 5:24"
    },
    {
        verse: "너희는 먼저 그의 나라와 그의 의를 구하라 그리하면 이 모든 것을 너희에게 더하시리라",
        reference: "마태복음 6:33"
    },
    {
        verse: "내가 네게 명령한 것이 아니냐 강하고 담대하라 두려워하지 말며 놀라지 말라 네가 어디로 가든지 네 하나님 여호와가 너와 함께 하느니라 하시니라",
        reference: "여호수아 1:9"
    },
    {
        verse: "여호와는 네게 복을 주시고 너를 지키시기를 원하며 여호와는 그의 얼굴을 네게 비추사 은혜 베푸시기를 원하며 여호와는 그 얼굴을 네게로 향하여 드사 평강 주시기를 원하노라",
        reference: "민수기 6:24-26"
    },
    {
        verse: "너희 염려를 다 주께 맡기라 이는 그가 너희를 돌보심이라",
        reference: "베드로전서 5:7"
    },
    {
        verse: "내가 주의 말씀을 주야로 묵상함이여이다",
        reference: "시편 119:97"
    },
    {
        verse: "여호와는 나의 목자시니 내가 부족함이 없으리로다",
        reference: "시편 23:1"
    },
    {
        verse: "너희는 세상을 이기었느니라 이기는 것은 이것이니 곧 우리의 믿음이니라",
        reference: "요한일서 5:4"
    },
    {
        verse: "모든 일에 감사하라 이것이 그리스도 예수 안에서 너희를 향하신 하나님의 뜻이니라",
        reference: "데살로니가전서 5:18"
    },
    {
        verse: "내가 능히 모든 것을 자기를 강하게 하시는 그리스도 안에서 할 수 있느니라",
        reference: "빌립보서 4:13"
    },
    {
        verse: "너희는 하나님의 사랑하시는 자녀들처럼 그를 본받는 자가 되고",
        reference: "에베소서 5:1"
    },
    {
        verse: "하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니 이는 그를 믿는 자마다 멸망하지 않고 영생을 얻게 하려 하심이라",
        reference: "요한복음 3:16"
    },
    {
        verse: "우리가 알거니와 하나님을 사랑하는 자 곧 그의 뜻대로 부르심을 입은 자들에게는 모든 것이 합력하여 선을 이루느니라",
        reference: "로마서 8:28"
    },
    {
        verse: "너희는 세상의 빛이라 산 위에 있는 동네가 숨겨지지 못할 것이요",
        reference: "마태복음 5:14"
    },
    {
        verse: "여호와는 나의 빛이요 나의 구원이시니 내가 누구를 두려워하리요 여호와는 내 생명의 능력이시니 내가 누구를 무서워하리요",
        reference: "시편 27:1"
    },
    {
        verse: "너희는 마음을 새롭게 함으로 변화를 받아 하나님의 선하시고 기뻐하시고 온전하신 뜻이 무엇인지 분별하도록 하라",
        reference: "로마서 12:2"
    },
    {
        verse: "내가 주의 법을 사랑하나이다 그것을 종일 묵상하나이다",
        reference: "시편 119:97"
    },
    {
        verse: "너희는 그 은혜에 의하여 믿음으로 말미암아 구원을 받았으니 이것은 너희에게서 난 것이 아니요 하나님의 선물이라",
        reference: "에베소서 2:8"
    },
    {
        verse: "여호와를 경외하는 것이 지식의 근본이어늘 미련한 자는 지혜와 훈계를 멸시하느니라",
        reference: "잠언 1:7"
    },
    {
        verse: "너희는 내가 너희에게 명령한 모든 것을 지켜 행하라 그리하면 복이 너희에게 임하리라",
        reference: "신명기 11:27"
    },
    {
        verse: "여호와는 네게 복을 주시고 너를 지키시기를 원하며",
        reference: "민수기 6:24"
    },
    {
        verse: "내가 주의 말씀을 주야로 묵상함이여이다",
        reference: "시편 119:148"
    },
    {
        verse: "너희는 먼저 그의 나라와 그의 의를 구하라",
        reference: "마태복음 6:33"
    },
    {
        verse: "하나님은 우리의 피난처시요 힘이시니 환난 중에 만나 큰 도움이시라",
        reference: "시편 46:1"
    },
    {
        verse: "너희는 내 안에 거하고 내가 너희 안에 거하라 가지가 포도나무에 붙어 있지 아니하면 절로 과실을 맺을 수 없음 같이 너희도 내 안에 있지 아니하면 그러하리라",
        reference: "요한복음 15:4"
    },
    {
        verse: "여호와는 나의 목자시니 내가 부족함이 없으리로다 그가 나를 푸른 풀밭에 누이시며 쉴 만한 물가로 인도하시는도다",
        reference: "시편 23:1-2"
    },
    {
        verse: "너희는 세상의 소금이니 소금이 만일 그 맛을 잃으면 무엇으로 짜게 하리요 후에는 아무 쓸 데 없어 다만 밖에 버려져 사람에게 밟힐 뿐이니라",
        reference: "마태복음 5:13"
    },
    {
        verse: "내가 주의 말씀을 주야로 묵상함이여이다",
        reference: "시편 119:97"
    },
    {
        verse: "여호와는 나의 빛이요 나의 구원이시니 내가 누구를 두려워하리요",
        reference: "시편 27:1"
    },
    {
        verse: "너희는 마음을 새롭게 함으로 변화를 받아 하나님의 선하시고 기뻐하시고 온전하신 뜻이 무엇인지 분별하도록 하라",
        reference: "로마서 12:2"
    }
];

// MBTI 테스트 데이터 (성경 키워드를 포함한 일상적 상황)
const mbtiQuestions = [
    { 
        question: "배가 고픈 상태로 부엌에 가보니 보리떡 5개와 물고기 2개가 있다. 그것을 보고 든 생각은?",
        type: "SN",
        options: [
            { text: "양이 너무 적다. 이걸로는 부족해", value: "S" },
            { text: "오병이어 기적이 일어나겠는걸", value: "N" }
        ]
    },
    {
        question: "길을 가다가 다친 사람을 발견했다. 다른 사람들은 그냥 지나가고 있다. 당신은?",
        type: "TF",
        options: [
            { text: "상황을 파악하고 가장 효율적인 도움 방법을 찾는다", value: "T" },
            { text: "일단 가서 도와야 해. 그 사람이 가장 중요해", value: "F" }
        ]
    },
    {
        question: "새로운 모임에 처음 참석했는데, 우물가에서 혼자 있는 사람을 발견했다. 당신은?",
        type: "EI",
        options: [
            { text: "먼저 다가가서 인사하고 대화를 시작한다", value: "E" },
            { text: "조용히 옆에 앉아 기다리며 분위기를 파악한다", value: "I" }
        ]
    },
    {
        question: "큰 배를 타고 여행을 가는데, 갑자기 거센 폭풍이 몰아친다. 당신의 생각은?",
        type: "JP",
        options: [
            { text: "비상 계획을 세우고 안전한 곳을 찾아 대비한다", value: "J" },
            { text: "상황을 지켜보며 유연하게 대응한다", value: "P" }
        ]
    },
    {
        question: "형들이 당신을 배신하고 떠났다. 오랜 시간이 지나 그들이 도움을 청하러 왔을 때, 당신은?",
        type: "TF",
        options: [
            { text: "과거를 분석하고 공정하게 판단해야 한다", value: "T" },
            { text: "지금 그들이 필요하니 도와주는 게 맞아", value: "F" }
        ]
    },
    {
        question: "거대한 벽 같은 장애물 앞에 서 있다. 뒤에는 쫓아오는 적이 있다. 당신의 마음은?",
        type: "SN",
        options: [
            { text: "지금 당장 벽을 넘을 방법을 찾아야 해", value: "S" },
            { text: "분명 길이 열릴 거야. 믿고 기다리자", value: "N" }
        ]
    },
    {
        question: "40일 동안 황야 같은 곳에서 준비해야 할 일이 있다. 당신의 계획은?",
        type: "JP",
        options: [
            { text: "날짜별로 세부 계획을 세워 체계적으로 준비한다", value: "J" },
            { text: "대략적인 방향만 정하고 하루하루 유연하게 진행한다", value: "P" }
        ]
    },
    {
        question: "큰 모임이나 행사에서 당신의 모습은?",
        type: "EI",
        options: [
            { text: "많은 사람들과 어울리며 활발하게 참여한다", value: "E" },
            { text: "조용한 곳에서 소수의 사람들과 깊이 있는 대화를 나눈다", value: "I" }
        ]
    },
    {
        question: "사자 굴 같은 어둡고 위험한 곳에 들어가야 한다. 당신의 생각은?",
        type: "SN",
        options: [
            { text: "위험 요소를 분석하고 대비책을 마련해야 해", value: "S" },
            { text: "무언가 보이지 않는 힘이 도와줄 거야", value: "N" }
        ]
    },
    {
        question: "작은 돌멩이 하나만 가지고 거대한 적과 맞서야 한다. 당신의 마음은?",
        type: "SN",
        options: [
            { text: "현실적으로 보면 불가능해. 다른 방법을 찾아야 해", value: "S" },
            { text: "작은 것도 때로는 충분할 수 있어", value: "N" }
        ]
    },
    {
        question: "누군가가 당신에게 큰 상처를 주었는데, 그 사람이 사과하러 왔다. 당신은?",
        type: "TF",
        options: [
            { text: "왜 그렇게 했는지 이유를 듣고 판단한다", value: "T" },
            { text: "상처는 있지만 용서하고 화해한다", value: "F" }
        ]
    },
    {
        question: "큰 집을 짓기 시작했는데, 주변 사람들이 조롱한다. 당신은?",
        type: "JP",
        options: [
            { text: "설계도대로 정확히 계획에 따라 진행한다", value: "J" },
            { text: "내면의 소리를 듣며 유연하게 작업한다", value: "P" }
        ]
    },
    {
        question: "열 명의 처녀처럼 중요한 순간을 기다려야 한다. 당신은?",
        type: "JP",
        options: [
            { text: "미리 준비를 완벽하게 해두고 기다린다", value: "J" },
            { text: "대략 준비만 하고 상황에 맞춰 대응한다", value: "P" }
        ]
    },
    {
        question: "스트레스가 많고 힘든 하루를 보낸 후, 당신은?",
        type: "EI",
        options: [
            { text: "친구나 가족과 만나 이야기하며 푼다", value: "E" },
            { text: "혼자만의 시간을 가지며 휴식을 취한다", value: "I" }
        ]
    },
    {
        question: "돈을 맡겨서 더 불려오라는 임무를 받았다. 당신은?",
        type: "SN",
        options: [
            { text: "안전한 방법으로 조금씩 꾸준히 불린다", value: "S" },
            { text: "새로운 기회를 찾아 크게 투자한다", value: "N" }
        ]
    }
];

// 성경 인물 MBTI 매칭
const bibleCharacters = {
    "ESTJ": { name: "모세", emoji: "🪄", description: "체계적이고 리더십이 강한 모세처럼, 당신은 목표를 향해 확고하게 나아가는 리더형입니다.", verse: "모세가 여호와의 모든 말씀을 기록하고 이른 아침에 일어나 산 아래에 제단을 쌓고 이스라엘 열두 지파대로 열두 기둥을 세우고" },
    "ESTP": { name: "베드로", emoji: "🗝️", description: "행동력이 뛰어난 베드로처럼, 당신은 즉각적인 행동으로 상황을 해결하는 실천가입니다.", verse: "베드로가 배에서 내려 물 위로 걸어서 예수께로 가되" },
    "ESFJ": { name: "마리아 (예수의 어머니)", emoji: "⭐", description: "따뜻하고 배려심 깊은 마리아처럼, 당신은 다른 사람을 돌보는 데 헌신하는 사람입니다.", verse: "마리아는 이 모든 말을 마음에 두고 생각하더라" },
    "ESFP": { name: "다윗", emoji: "👑", description: "열정적이고 표현력이 풍부한 다윗처럼, 당신은 삶을 즐기며 감정을 솔직하게 표현합니다.", verse: "다윗이 온 힘을 다하여 여호와 앞에서 춤추니라" },
    "ENTJ": { name: "바울", emoji: "📜", description: "비전이 크고 전략적인 바울처럼, 당신은 목표를 달성하기 위해 체계적으로 계획하는 지도자입니다.", verse: "내가 달려갈 길을 마치고 나의 믿음을 지켰으니" },
    "ENTP": { name: "솔로몬", emoji: "💎", description: "지혜롭고 호기심 많은 솔로몬처럼, 당신은 새로운 아이디어와 가능성을 탐구하는 혁신가입니다.", verse: "지혜를 얻고 명철을 얻으라 그것을 놓치지 말라" },
    "ENFJ": { name: "예수님", emoji: "✝️", description: "사람들을 이끌고 변화시키는 예수님처럼, 당신은 다른 사람의 성장을 돕는 영감을 주는 리더입니다.", verse: "내가 온 것은 양으로 생명을 얻게 하고 더 풍성히 얻게 하려 함이라" },
    "ENFP": { name: "요한", emoji: "❤️", description: "열정적이고 이상주의적인 요한처럼, 당신은 가능성을 보고 사람들을 격려하는 영감가입니다.", verse: "우리가 사랑함은 그가 먼저 우리를 사랑하셨음이라" },
    "ISTJ": { name: "요셉 (야곱의 아들)", emoji: "🌙", description: "신뢰할 수 있고 책임감 강한 요셉처럼, 당신은 약속을 지키고 체계적으로 일을 처리합니다.", verse: "요셉이 그들에게 이르되 두려워하지 마소서 내가 하나님을 대신하리이까" },
    "ISTP": { name: "기드온", emoji: "🐑", description: "실용적이고 독립적인 기드온처럼, 당신은 문제를 효율적으로 해결하는 실무자입니다.", verse: "기드온이 이르되 주여 내가 무엇으로 이스라엘을 구원하리이까" },
    "ISFJ": { name: "룻", emoji: "🌾", description: "충성스럽고 배려심 깊은 룻처럼, 당신은 다른 사람을 위해 헌신하는 보호자입니다.", verse: "네가 어디로 가든지 나도 가고 네가 어디서 유숙하든지 나도 유숙하리라" },
    "ISFP": { name: "마리아 (마르다의 동생)", emoji: "🕯️", description: "평화롭고 예술적인 마리아처럼, 당신은 아름다움을 추구하며 조용히 헌신합니다.", verse: "마리아는 좋은 편을 택하였으니 빼앗기지 아니하리라" },
    "INTJ": { name: "다니엘", emoji: "🦁", description: "전략적이고 독립적인 다니엘처럼, 당신은 장기적인 비전을 가지고 체계적으로 계획합니다.", verse: "다니엘은 뜻을 정하여 자기를 더럽히지 아니하리라 하고" },
    "INTP": { name: "도마", emoji: "👆", description: "논리적이고 분석적인 도마처럼, 당신은 진리를 탐구하고 이해하려는 사색가입니다.", verse: "내 손가락을 그 자리에 넣어 보라 내 손도 그 옆에 넣어 보라 그리하지 아니하고는 믿지 아니하리라" },
    "INFJ": { name: "예레미야", emoji: "📖", description: "이상주의적이고 통찰력 있는 예레미야처럼, 당신은 깊은 이해와 비전을 가진 조언자입니다.", verse: "여호와의 말씀이 내게 임하니라 이르시되" },
    "INFP": { name: "요셉 (예수의 아버지)", emoji: "🛠️", description: "이상주의적이고 충성스러운 요셉처럼, 당신은 가치를 중시하며 조용히 헌신합니다.", verse: "요셉은 의로운 사람이라..." }
};

// MBTI 테스트 상태
let mbtiState = {
    currentQuestion: 0,
    scores: { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 }
};

// MBTI 테스트 초기화
function initMBTITest() {
    mbtiState.currentQuestion = 0;
    mbtiState.scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    showMBTIQuestion();
}

// MBTI 질문 표시
function showMBTIQuestion() {
    const contentArea = document.getElementById('mbtiContent');
    const buttonArea = document.getElementById('mbtiButtonArea');
    
    if (mbtiState.currentQuestion >= mbtiQuestions.length) {
        showMBTIResult();
        return;
    }
    
    const question = mbtiQuestions[mbtiState.currentQuestion];
    const progress = ((mbtiState.currentQuestion + 1) / mbtiQuestions.length * 100).toFixed(0);
    
    contentArea.innerHTML = `
        <div class="mbti-question-container">
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${progress}%"></div>
            </div>
            <div class="question-number">질문 ${mbtiState.currentQuestion + 1} / ${mbtiQuestions.length}</div>
            <div class="mbti-question">${question.question}</div>
            <div class="mbti-options">
                ${question.options.map((option, index) => `
                    <button class="mbti-option-btn" onclick="selectMBTIOption('${option.value}', '${question.type}')">
                        ${option.text}
                    </button>
                `).join('')}
            </div>
        </div>
    `;
    
    buttonArea.innerHTML = '<button id="backToMenuBtn2" class="back-btn">홈으로</button>';
    document.getElementById('backToMenuBtn2').addEventListener('click', function() {
        showScreen('menuScreen');
    });
}

// MBTI 옵션 선택
function selectMBTIOption(value, type) {
    mbtiState.scores[value]++;
    mbtiState.currentQuestion++;
    
    // 다음 질문으로 이동 (약간의 딜레이로 부드러운 전환)
    setTimeout(() => {
        showMBTIQuestion();
    }, 300);
}

// MBTI 결과 표시
function showMBTIResult() {
    const contentArea = document.getElementById('mbtiContent');
    const buttonArea = document.getElementById('mbtiButtonArea');
    
    // MBTI 타입 계산
    const mbtiType = 
        (mbtiState.scores.E >= mbtiState.scores.I ? 'E' : 'I') +
        (mbtiState.scores.S >= mbtiState.scores.N ? 'S' : 'N') +
        (mbtiState.scores.T >= mbtiState.scores.F ? 'T' : 'F') +
        (mbtiState.scores.J >= mbtiState.scores.P ? 'J' : 'P');
    
    const character = bibleCharacters[mbtiType];
    
    contentArea.innerHTML = `
        <div class="mbti-result-container">
            <div class="result-title">당신의 성경 인물은...</div>
            <div class="character-illustration">
                <div class="character-emoji">${character.emoji}</div>
            </div>
            <div class="character-name">${character.name}</div>
            <div class="mbti-type-badge">${mbtiType}</div>
            <div class="character-description">${character.description}</div>
            <div class="character-verse">
                <div class="verse-label">관련 말씀</div>
                <div class="verse-text-small">${character.verse}</div>
            </div>
        </div>
    `;
    
    buttonArea.innerHTML = `
        <button id="retakeMBTI" class="draw-btn">다시 테스트</button>
        <button id="backToMenuBtn2" class="back-btn">홈으로</button>
    `;
    
    document.getElementById('retakeMBTI').addEventListener('click', function() {
        initMBTITest();
    });
    
    document.getElementById('backToMenuBtn2').addEventListener('click', function() {
        showScreen('menuScreen');
    });
}

// 성경퀴즈 데이터 (개역개정)
const bibleQuiz = [
    {
        question: "하나님이 천지를 창조하신 날은 며칠이 걸렸나요?",
        options: ["3일", "6일", "7일", "10일"],
        correct: 1,
        verse: "(창 2:2)",
        verseText: "하나님이 그가 하시던 일을 일곱째 날에 마치시니 그가 하시던 모든 일을 쉬시니라"
    },
    {
        question: "노아의 방주에 들어간 동물은 각각 몇 마리씩이었나요?",
        options: ["1쌍씩", "2쌍씩", "3쌍씩", "7쌍씩"],
        correct: 1,
        verse: "(창 7:2)",
        verseText: "너는 모든 정결한 짐승은 암수 일곱씩"
    },
    {
        question: "다윗이 골리앗을 쓰러뜨린 무기는 무엇인가요?",
        options: ["검", "창", "물맷돌", "활"],
        correct: 2,
        verse: "(삼상 17:49)",
        verseText: "다윗이 손을 주머니에 넣어 돌을 가져다가 물매를 던져"
    },
    {
        question: "요셉이 형들에게 팔려간 나라는 어디인가요?",
        options: ["바벨론", "애굽", "앗수르", "페르시아"],
        correct: 1,
        verse: "(창 37:28)",
        verseText: "미디안 상인들이 지나가는데 그들이 요셉을 구덩이에서 끌어올려서 이스마엘 사람들에게 은 이십에 팔았더니 그들이 요셉을 애굽으로 데려갔더라"
    },
    {
        question: "모세가 백성들을 이끌고 건넌 바다는 무엇인가요?",
        options: ["홍해", "지중해", "사해", "갈릴리 바다"],
        correct: 0,
        verse: "(출 14:21)",
        verseText: "모세가 바다 위로 손을 내밀매 여호와가 큰 바람으로 밤새도록 바닷물을 물러가게 하시니 바다가 마른 땅이 된지라"
    },
    {
        question: "예수님이 물을 포도주로 바꾸신 첫 번째 기적은 어디서 일어났나요?",
        options: ["갈릴리", "가나", "나사렛", "베들레헴"],
        correct: 1,
        verse: "(요 2:1)",
        verseText: "사흘째 되는 날에 갈릴리 가나에 혼례가 있어서 예수의 어머니도 거기 계시더니"
    },
    {
        question: "예수님의 열두 제자 중 예수님을 세 번 부인한 사람은?",
        options: ["요한", "베드로", "야고보", "안드레"],
        correct: 1,
        verse: "(마 26:75)",
        verseText: "베드로가 예수의 말씀에 닭이 울기 전에 네가 세 번 나를 부인하리라 하심이 기억나서 밖에 나가서 심히 통곡하니라"
    },
    {
        question: "예수님이 십자가에 달리시기 전에 기도하신 곳은?",
        options: ["감람산", "시내산", "갈보리", "시온산"],
        correct: 0,
        verse: "(마 26:36)",
        verseText: "예수께서 제자들과 함께 겟세마네라는 곳에 이르러 제자들에게 이르시되 내가 저기 가서 기도할 동안에 너희는 여기 앉아 있으라 하시고"
    },
    {
        question: "사도 바울의 원래 이름은 무엇인가요?",
        options: ["시몬", "사울", "스데반", "바나바"],
        correct: 1,
        verse: "(행 13:9)",
        verseText: "그런데 사울은 또 바울이라 하는데 성령이 충만하여"
    },
    {
        question: "다니엘이 사자 굴에 던져진 이유는?",
        options: ["왕의 명령을 거부했기 때문", "다른 신에게 기도했기 때문", "반역을 꾀했기 때문", "도망쳤기 때문"],
        correct: 0,
        verse: "(단 6:10)",
        verseText: "다니엘이 이 조서에 서명된 것을 알고도 자기 집에 돌아가서는 이전과 같이 하루에 세 번씩 무릎을 꿇고 기도하며 자기 하나님께 감사하였더라"
    },
    {
        question: "예수님이 오병이어의 기적을 베푸신 곳은?",
        options: ["갈릴리 바다", "베데스다 못", "벳세다 들", "가버나움"],
        correct: 2,
        verse: "(마 14:15)",
        verseText: "저녁이 되매 제자들이 예수께 나아와 이르되 이 곳은 광야요 때도 이미 저물었으니 무리를 보내어 마을에 들어가 각자 음식을 사 먹게 하소서"
    },
    {
        question: "예수님이 부활하신 후 처음 나타나신 사람은?",
        options: ["베드로", "요한", "마리아", "도마"],
        correct: 2,
        verse: "(요 20:14)",
        verseText: "이 말을 하고 뒤로 돌이켜 예수께서 서 계신 것을 보니 예수이신 줄을 알지 못하더라"
    },
    {
        question: "솔로몬이 하나님께 구한 것은?",
        options: ["부", "명예", "지혜", "장수"],
        correct: 2,
        verse: "(왕상 3:9)",
        verseText: "지혜로운 마음을 종에게 주사 주의 백성을 재판하여 선악을 분별하게 하옵소서"
    },
    {
        question: "예수님이 태어나신 곳은?",
        options: ["나사렛", "베들레헴", "예루살렘", "가버나움"],
        correct: 1,
        verse: "(마 2:1)",
        verseText: "예수께서 헤롯 왕 때에 유대 베들레헴에서 나시매 동방에서 박사들이 예루살렘에 이르러 말하되"
    },
    {
        question: "요나가 하나님의 말씀을 거부하고 도망가려 했던 도시는?",
        options: ["다시스", "니느웨", "바벨론", "소돔"],
        correct: 0,
        verse: "(욘 1:3)",
        verseText: "요나가 여호와의 낯을 피하여 다시스로 도망하려고 욥바로 내려가서"
    }
];

// 성경퀴즈 상태
let quizState = {
    currentQuestion: 0,
    score: 0,
    selectedAnswer: null,
    showResult: false
};

// 성경퀴즈 초기화
function initQuiz() {
    quizState.currentQuestion = 0;
    quizState.score = 0;
    quizState.selectedAnswer = null;
    quizState.showResult = false;
    showQuizQuestion();
}

// 퀴즈 문제 표시
function showQuizQuestion() {
    const quizContent = document.getElementById('quizContent');
    const quizButtonArea = document.getElementById('quizButtonArea');
    
    if (quizState.currentQuestion >= bibleQuiz.length) {
        showQuizResult();
        return;
    }
    
    const question = bibleQuiz[quizState.currentQuestion];
    const progress = ((quizState.currentQuestion + 1) / bibleQuiz.length * 100).toFixed(0);
    
    quizContent.innerHTML = `
        <div class="quiz-question-container">
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${progress}%"></div>
            </div>
            <div class="question-number">문제 ${quizState.currentQuestion + 1} / ${bibleQuiz.length}</div>
            <div class="quiz-question">${question.question}</div>
            <div class="quiz-options">
                ${question.options.map((option, index) => `
                    <button class="quiz-option-btn" onclick="selectQuizAnswer(${index})" id="option-${index}">
                        ${option}
                    </button>
                `).join('')}
            </div>
            ${quizState.showResult ? `
                <div class="quiz-result-message ${quizState.selectedAnswer === question.correct ? 'correct' : 'incorrect'}">
                    ${quizState.selectedAnswer === question.correct ? '정답!' : '오답'}
                    ${quizState.selectedAnswer !== question.correct ? `<div class="correct-answer"><span>✓</span> 정답: ${question.options[question.correct]}</div>` : ''}
                    <div class="verse-reference">
                        <div class="verse-text-quiz">${question.verseText}</div>
                        <div class="verse-ref">${question.verse}</div>
                    </div>
                </div>
            ` : ''}
        </div>
    `;
    
    quizButtonArea.innerHTML = `
        ${quizState.showResult ? `<button id="nextQuizBtn" class="draw-btn">${quizState.currentQuestion + 1 >= bibleQuiz.length ? '결과 보기' : '다음 문제'}</button>` : ''}
        <button id="backToMenuBtn3" class="back-btn">홈으로</button>
    `;
    
    if (quizState.showResult) {
        document.getElementById('nextQuizBtn').addEventListener('click', function() {
            quizState.currentQuestion++;
            quizState.showResult = false;
            quizState.selectedAnswer = null;
            showQuizQuestion();
        });
    }
    
    document.getElementById('backToMenuBtn3').addEventListener('click', function() {
        showScreen('menuScreen');
    });
}

// 퀴즈 답변 선택
function selectQuizAnswer(answerIndex) {
    if (quizState.showResult) return;
    
    const question = bibleQuiz[quizState.currentQuestion];
    quizState.selectedAnswer = answerIndex;
    quizState.showResult = true;
    
    if (answerIndex === question.correct) {
        quizState.score++;
    }
    
    // 선택한 버튼에 스타일 적용
    const buttons = document.querySelectorAll('.quiz-option-btn');
    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === question.correct) {
            btn.classList.add('correct-option');
        } else if (index === answerIndex && index !== question.correct) {
            btn.classList.add('incorrect-option');
        }
    });
    
    showQuizQuestion();
}

// 퀴즈 결과 표시
function showQuizResult() {
    const quizContent = document.getElementById('quizContent');
    const quizButtonArea = document.getElementById('quizButtonArea');
    
    const percentage = Math.round((quizState.score / bibleQuiz.length) * 100);
    
    quizContent.innerHTML = `
        <div class="quiz-result-container">
            <div class="result-title">퀴즈 결과</div>
            <div class="quiz-score">
                <div class="score-number">${quizState.score} / ${bibleQuiz.length}</div>
                <div class="score-percentage">${percentage}점</div>
            </div>
            <div class="score-message">
                ${percentage >= 90 ? '훌륭해요! 성경을 정말 잘 알고 계시네요! 🌟' : 
                  percentage >= 70 ? '잘했어요! 성경 지식이 풍부하시네요! 👍' :
                  percentage >= 50 ? '좋아요! 조금 더 공부하면 더 좋아질 거예요! 💪' :
                  '괜찮아요! 성경을 더 읽어보시면 좋을 것 같아요! 📖'}
            </div>
        </div>
    `;
    
    quizButtonArea.innerHTML = `
        <button id="retakeQuiz" class="draw-btn">다시 풀기</button>
        <button id="backToMenuBtn3" class="back-btn">홈으로</button>
    `;
    
    document.getElementById('retakeQuiz').addEventListener('click', function() {
        initQuiz();
    });
    
    document.getElementById('backToMenuBtn3').addEventListener('click', function() {
        showScreen('menuScreen');
    });
}

// 화면 전환 함수
function showScreen(screenId) {
    // 모든 화면 숨기기
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // 선택한 화면 보이기
    document.getElementById(screenId).classList.add('active');
    
    // MBTI 화면으로 전환 시 테스트 초기화
    if (screenId === 'mbtiScreen') {
        initMBTITest();
    }
    
    // 퀴즈 화면으로 전환 시 퀴즈 초기화
    if (screenId === 'quizScreen') {
        initQuiz();
    }
}

// 카드 뽑기 함수
function drawCard() {
    const cardArea = document.querySelector('#wordCardScreen .card-area');
    const drawBtn = document.getElementById('drawCardBtn');
    
    // 랜덤으로 성경 구절 선택
    const randomIndex = Math.floor(Math.random() * bibleVerses.length);
    const selectedVerse = bibleVerses[randomIndex];
    
    // 카드 영역에 말씀 표시
    cardArea.innerHTML = `
        <div class="verse-card">
            <div class="card-decoration-top">✨</div>
            <div class="quote-icon quote-left">"</div>
            <div class="verse-text">${selectedVerse.verse}</div>
            <div class="quote-icon quote-right">"</div>
            <div class="verse-reference">${selectedVerse.reference}</div>
            <div class="card-decoration-bottom">⭐</div>
        </div>
    `;
    
    // 카드 영역에 has-card 클래스 추가
    cardArea.classList.add('has-card');
    
    // 버튼 텍스트를 "다시 뽑기"로 변경
    drawBtn.textContent = '다시 뽑기';
}

// 이벤트 리스너 초기화 함수
function initializeEventListeners() {
    // 메뉴 카드 클릭 이벤트
    document.getElementById('wordCardMenu').addEventListener('click', function() {
        showScreen('wordCardScreen');
    });

    document.getElementById('mbtiMenu').addEventListener('click', function() {
        showScreen('mbtiScreen');
    });

    document.getElementById('quizMenu').addEventListener('click', function() {
        showScreen('quizScreen');
    });

    document.getElementById('meditationMenu').addEventListener('click', function() {
        showScreen('meditationScreen');
        initMeditation();
    });

    // 카드 뽑기 버튼 클릭 이벤트
    document.getElementById('drawCardBtn').addEventListener('click', function() {
        drawCard();
    });

    // 홈으로 버튼 클릭 이벤트
    document.getElementById('backToMenuBtn1').addEventListener('click', function() {
        // 카드 영역 초기화
        const cardArea = document.querySelector('#wordCardScreen .card-area');
        const drawBtn = document.getElementById('drawCardBtn');
        cardArea.innerHTML = '<!-- 카드가 여기에 표시됩니다 -->';
        cardArea.classList.remove('has-card');
        // 버튼 텍스트를 "카드 뽑기"로 초기화
        drawBtn.textContent = '카드 뽑기';
        showScreen('menuScreen');
    });

    document.getElementById('backToMenuBtn2').addEventListener('click', function() {
        showScreen('menuScreen');
    });

    document.getElementById('backToMenuBtn3').addEventListener('click', function() {
        showScreen('menuScreen');
    });

    document.getElementById('backToMenuBtn4').addEventListener('click', function() {
        showScreen('menuScreen');
    });
}

// 성령의 9가지 열매
const fruitOfSpirit = [
    { 
        name: "사랑", 
        emoji: "❤️",
        verses: [
            { verse: "사랑은 오래 참고 사랑은 온유하며 시기하지 아니하며 사랑은 자랑하지 아니하며 교만하지 아니하며", reference: "고린도전서 13:4", message: "오늘도 오래 참고 온유한 사랑으로 주변을 감싸주세요 :)" },
            { verse: "우리가 사랑함은 그가 먼저 우리를 사랑하셨음이라", reference: "요한일서 4:19", message: "먼저 사랑해 주신 주님을 기억하며 감사로 사랑을 나눠보세요 :)" },
            { verse: "네 이웃을 네 몸과 같이 사랑하라", reference: "마가복음 12:31", message: "가까운 이웃에게 따뜻한 관심을 표현해보는 하루가 되길 바라요 :)" },
            { verse: "사랑은 언제까지나 떨어지지 아니하되", reference: "고린도전서 13:8", message: "변치 않는 사랑을 붙잡고 소망을 잃지 않는 하루가 되길 기도해요 :)" },
            { verse: "사랑은 율법의 완성이니라", reference: "로마서 13:10", message: "사랑이 모든 것을 완성함을 믿고 행동으로 옮겨봐요 :)" },
            { verse: "서로 사랑하라 내가 너희를 사랑한 것 같이 너희도 서로 사랑하라", reference: "요한복음 13:34", message: "주님의 사랑처럼 먼저 손 내미는 용기를 내보세요 :)" },
            { verse: "사랑하는 자들아 우리가 서로 사랑하자 사랑은 하나님께 속한 것이니", reference: "요한일서 4:7", message: "하나님께 속한 사랑을 나누며 마음을 넓혀보세요 :)" },
            { verse: "네 마음을 다하고 목숨을 다하고 뜻을 다하여 주 너의 하나님을 사랑하라", reference: "마태복음 22:37", message: "오늘도 마음과 뜻과 힘을 다해 주님을 사랑하는 하루가 되길 바라요 :)" },
            { verse: "사랑은 모든 것을 참으며 모든 것을 믿으며 모든 것을 바라며 모든 것을 견디느니라", reference: "고린도전서 13:7", message: "모든 것을 품는 사랑으로 누군가를 위해 기도해보세요 :)" },
            { verse: "하나님을 사랑하는 자는 그 형제도 사랑해야 하느니라 이것이 우리가 하나님께로부터 받은 계명이니라", reference: "요한일서 4:21", message: "가까운 사람에게 먼저 사랑을 표현해보는 하루가 되길 축복해요 :)" },
            { verse: "하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니 이는 그를 믿는 자마다 멸망하지 않고 영생을 얻게 하려 하심이라", reference: "요한복음 3:16", message: "하나님의 크신 사랑을 기억하며 오늘도 감사로 시작해보세요 :)" },
            { verse: "사랑은 이웃에게 악을 행하지 아니하나니 그러므로 사랑은 율법의 완성이니라", reference: "로마서 13:10", message: "악을 행하지 않는 것만으로도 사랑의 시작입니다 :)" },
            { verse: "너희는 하나님의 사랑하시는 자녀들처럼 그를 본받는 자가 되고", reference: "에베소서 5:1", message: "하나님의 사랑받는 자녀로서 그분을 본받아 살아가요 :)" },
            { verse: "오직 성령의 열매는 사랑과 희락과 화평과 오래 참음과 자비와 양선과 충성과", reference: "갈라디아서 5:22", message: "사랑이 모든 열매의 뿌리임을 기억하며 사랑부터 실천해보세요 :)" },
            { verse: "내가 너희에게 새 계명을 주노니 서로 사랑하라 내가 너희를 사랑한 것 같이 너희도 서로 사랑하라", reference: "요한복음 13:34", message: "새 계명인 사랑을 오늘도 실천해보는 하루가 되길 바라요 :)" },
            { verse: "사랑은 하나님께 속한 것이니 사랑하는 자마다 하나님으로부터 나서 하나님을 알고", reference: "요한일서 4:7", message: "사랑을 통해 하나님을 더 깊이 알게 되는 하루가 되길 기도해요 :)" },
            { verse: "사랑은 두려움이 없나니 온전한 사랑이 두려움을 내쫓나니", reference: "요한일서 4:18", message: "완전한 사랑이 두려움을 이기게 해줄 거예요 :)" },
            { verse: "너희는 서로 사랑하라 내가 너희를 사랑한 것 같이", reference: "요한복음 15:12", message: "주님의 사랑을 경험한 만큼 이웃에게도 나눠보세요 :)" },
            { verse: "사랑은 자기를 구하지 아니하고", reference: "고린도전서 13:5", message: "자기를 내려놓고 상대를 먼저 생각하는 사랑을 실천해보세요 :)" },
            { verse: "사랑으로 서로 용납하라", reference: "에베소서 4:2", message: "완벽하지 않은 서로를 사랑으로 포용하는 마음을 가져보세요 :)" }
        ]
    },
    { 
        name: "희락", 
        emoji: "😊",
        verses: [
            { verse: "너희는 주 안에서 항상 기뻐하라 내가 다시 말하노니 기뻐하라", reference: "빌립보서 4:4", message: "무엇을 하든 기쁨을 선택하는 믿음을 붙들어보세요 :)" },
            { verse: "기쁨으로 여호와를 섬기며 노래하며 그 앞에 나아갈지어다", reference: "시편 100:2", message: "섬김의 자리에 기쁨을 담아 더 빛나는 하루가 되길 바라요 :)" },
            { verse: "너희의 기쁨이 충만하게 하려 함이라", reference: "요한복음 15:11", message: "주님 안에 머물 때 채워지는 충만한 기쁨을 누리세요 :)" },
            { verse: "의인은 기뻐하며 여호와 앞에서 즐거워하며 기쁨으로 뛰놀리로다", reference: "시편 68:3", message: "의로우신 주님과 동행하는 기쁨이 마음을 가득 채우길 축복해요 :)" },
            { verse: "내가 주의 말씀을 받을 때에 그것을 먹었사오니 주의 말씀은 내 마음에 기쁨과 즐거움이 되었나이다", reference: "예레미야 15:16", message: "말씀 한 구절이 오늘의 기쁨이 되도록 마음에 새겨보세요 :)" },
            { verse: "너희는 기뻐하고 즐거워하라 하늘에서 너희의 상이 큼이라", reference: "마태복음 5:12", message: "하늘의 상을 바라보며 기쁨으로 하루를 걸어가요 :)" },
            { verse: "여호와를 기뻐하는 것이 너희의 힘이니라", reference: "느헤미야 8:10", message: "참 기쁨은 주님께 있음을 기억하고 그분께 시선을 맞춰보세요 :)" },
            { verse: "내가 주의 법을 사랑하므로 항상 기뻐하나이다", reference: "시편 119:47", message: "말씀을 사랑하는 마음이 오늘도 기쁨의 샘이 되길 소망해요 :)" },
            { verse: "너희가 나를 사랑하면 내 계명을 지키리라", reference: "요한복음 14:15", message: "순종 속에 숨겨진 기쁨을 발견해보는 하루가 되길 바라요 :)" },
            { verse: "오라 우리가 여호와께 노래하며 우리 구원의 반석을 향하여 즐거이 부를지어다", reference: "시편 95:1", message: "찬양 한 곡으로 마음을 환하게 밝히는 시간을 가져보세요 :)" },
            { verse: "내 영혼이 여호와를 기뻐하며 내 마음이 내 하나님을 즐거워하나니", reference: "이사야 61:10", message: "영혼과 마음이 함께 주님을 기뻐하는 하루가 되길 바라요 :)" },
            { verse: "온 땅이여 여호와를 향하여 즐거이 부르며 소리를 높여 외치며 찬송할지어다", reference: "시편 98:4", message: "노래와 찬송으로 주님께 기쁨을 드려보세요 :)" },
            { verse: "너희는 기뻐하라 그리하되 내 기쁨이 너희 안에 있어서 너희 기쁨이 충만하게 하려 함이라", reference: "요한복음 15:11", message: "주님의 기쁨이 내 안에 충만해지는 하루가 되길 기도해요 :)" },
            { verse: "기쁨으로 여호와를 섬기며 노래하며 그 앞에 나아갈지어다", reference: "시편 100:2", message: "기쁨으로 주님 앞에 나아가는 발걸음이 되길 축복해요 :)" },
            { verse: "내가 주의 말씀을 받아 먹었사오니 주의 말씀은 내 마음의 기쁨과 즐거움이 되었나이다", reference: "예레미야 15:16", message: "말씀을 먹을 때마다 기쁨이 샘솟는 하루가 되길 바라요 :)" },
            { verse: "너희는 기뻐하라 하늘에서 너희의 상이 큼이라", reference: "마태복음 5:12", message: "하늘의 큰 상을 바라보며 오늘도 기쁨으로 걸어가요 :)" },
            { verse: "의인들아 여호와를 즐거이 찬양하라 정직한 자들의 찬양은 마땅하도다", reference: "시편 33:1", message: "찬양의 순간마다 기쁨이 넘치는 하루가 되길 소망해요 :)" },
            { verse: "너희는 주 안에서 항상 기뻐하라", reference: "빌립보서 4:4", message: "주 안에서 기쁨을 찾을 때 진정한 기쁨을 누리게 됩니다 :)" },
            { verse: "기쁨으로 여호와께 노래하며", reference: "시편 98:4", message: "노래로 표현하는 기쁨이 주님을 기쁘시게 할 거예요 :)" },
            { verse: "너희의 기쁨이 충만하게 하려 함이라", reference: "요한복음 15:11", message: "충만한 기쁨으로 오늘 하루를 채워보세요 :)" }
        ]
    },
    { 
        name: "화평", 
        emoji: "🕊️",
        verses: [
            { verse: "화평하게 하는 자는 복이 있나니 그들이 하나님의 아들이라 일컬음을 받을 것임이요", reference: "마태복음 5:9", message: "오늘도 화평의 통로가 되어 주님의 마음을 전해보세요 :)" },
            { verse: "화평의 하나님께서 너희로 온전히 거룩하게 하시고", reference: "데살로니가전서 5:23", message: "거룩한 평안이 마음을 채우도록 조용히 호흡해보세요 :)" },
            { verse: "화평을 위하여 힘쓰라", reference: "시편 34:14", message: "작은 말 한마디에도 평화를 심는 지혜를 구해보세요 :)" },
            { verse: "화평을 좇으라", reference: "히브리서 12:14", message: "평화를 추구하는 선택이 오늘 하루를 부드럽게 만들 거예요 :)" },
            { verse: "너희는 화평의 복음을 받은 자니", reference: "에베소서 6:15", message: "복음의 평안을 신발 삼아 어디서든 담대히 서보세요 :)" },
            { verse: "화평의 하나님께서 너희와 함께 계시리라", reference: "로마서 15:33", message: "평안의 하나님이 곁에 계심을 믿고 안심하세요 :)" },
            { verse: "화평을 좇고 그것을 구하라", reference: "베드로전서 3:11", message: "화평을 쫓는 삶이 결국 복된 길임을 기억하세요 :)" },
            { verse: "평안을 너희에게 끼치노니 곧 나의 평안을 너희에게 주노라", reference: "요한복음 14:27", message: "주님의 평안이 오늘 하루를 감싸도록 기도해보세요 :)" },
            { verse: "화평하게 하는 자는 복이 있나니", reference: "마태복음 5:9", message: "화평을 전하는 발걸음에 주님의 복이 함께함을 믿으세요 :)" },
            { verse: "화평을 위하여 힘쓰라", reference: "시편 34:14", message: "분주한 순간에도 화평을 지키려 애쓰는 마음을 주님이 기뻐하세요 :)" },
            { verse: "너희는 화평의 복음을 받은 자니", reference: "에베소서 6:15", message: "복음의 평안을 발에 신고 어디서든 담대히 걸어가요 :)" },
            { verse: "화평의 하나님께서 너희로 온전히 거룩하게 하시고", reference: "데살로니가전서 5:23", message: "거룩한 평안으로 마음을 채우는 하루가 되길 바라요 :)" },
            { verse: "화평을 좇으라", reference: "히브리서 12:14", message: "화평을 추구하는 선택이 오늘을 더욱 아름답게 만들어줄 거예요 :)" },
            { verse: "평안을 너희에게 끼치노니", reference: "요한복음 14:27", message: "주님이 주시는 평안을 오늘도 경험해보세요 :)" },
            { verse: "화평하게 하는 자는 복이 있나니 그들이 하나님의 아들이라 일컬음을 받을 것임이요", reference: "마태복음 5:9", message: "화평의 사자가 되어 하나님의 자녀답게 살아가요 :)" },
            { verse: "화평을 위하여 힘쓰라", reference: "시편 34:14", message: "작은 노력으로도 화평을 만들어낼 수 있음을 믿으세요 :)" },
            { verse: "화평의 하나님께서 너희와 함께 계시리라", reference: "로마서 15:33", message: "평안의 하나님이 항상 함께하심을 기억하며 안심하세요 :)" },
            { verse: "화평을 좇고 그것을 구하라", reference: "베드로전서 3:11", message: "화평을 구하는 마음이 복된 삶의 열쇠입니다 :)" },
            { verse: "평안을 너희에게 끼치노니 곧 나의 평안을 너희에게 주노라 내가 너희에게 주는 것은 세상이 주는 것과 같지 아니하니라", reference: "요한복음 14:27", message: "세상과 다른 주님의 평안을 오늘도 경험해보세요 :)" },
            { verse: "화평하게 하는 자는 복이 있나니", reference: "마태복음 5:9", message: "오늘 만나는 이들에게 화평의 인사를 건네보는 것은 어떨까요? :)" }
        ]
    },
    { 
        name: "오래 참음", 
        emoji: "⏳",
        verses: [
            { verse: "너희는 인내로써 너희 영혼을 구원하라", reference: "누가복음 21:19", message: "조급한 마음을 내려놓고 주님이 주시는 인내를 구해보세요 :)" },
            { verse: "인내하는 자는 복이 있나니", reference: "야고보서 5:11", message: "끝까지 견디는 이에게 주어질 복을 바라보며 힘내세요 :)" },
            { verse: "오래 참음으로 너희를 구원하시는 주를 기다리라", reference: "야고보서 5:7", message: "주님이 일하실 때를 기대하며 기도로 기다려보세요 :)" },
            { verse: "인내로써 시험을 견디라", reference: "야고보서 1:12", message: "시험 속에서도 믿음을 붙잡고 한 걸음씩 나아가요 :)" },
            { verse: "오래 참음이 있으라", reference: "계시록 2:2", message: "포기하고 싶은 순간마다 오래 참으신 주님을 생각해보세요 :)" },
            { verse: "인내하는 자는 복이 있나니", reference: "야고보서 5:11", message: "인내의 열매가 곧 기쁨이 됨을 믿고 버텨보세요 :)" },
            { verse: "오래 참음으로 너희를 구원하시는 주를 기다리라", reference: "야고보서 5:7", message: "기다림의 시간에도 주님은 선하게 일하고 계심을 믿으세요 :)" },
            { verse: "인내로써 시험을 견디라", reference: "야고보서 1:12", message: "시험을 통과할 때 더 단단해질 자신을 기대해보세요 :)" },
            { verse: "오래 참음이 있으라", reference: "계시록 2:2", message: "오늘도 묵묵히 견디는 발걸음 위에 주님의 위로가 임하길 기도해요 :)" },
            { verse: "인내하는 자는 복이 있나니", reference: "야고보서 5:11", message: "끝까지 버티는 이에게 주님이 미소 지으심을 기억하세요 :)" },
            { verse: "너희는 인내로써 너희 영혼을 구원하라", reference: "누가복음 21:19", message: "인내가 영혼을 구원하는 길임을 믿고 견뎌보세요 :)" },
            { verse: "인내하는 자는 복이 있나니", reference: "야고보서 5:11", message: "인내의 복을 바라보며 오늘도 한 걸음 더 나아가요 :)" },
            { verse: "오래 참음으로 너희를 구원하시는 주를 기다리라", reference: "야고보서 5:7", message: "구원하시는 주를 기다리는 마음으로 오늘을 살아가요 :)" },
            { verse: "인내로써 시험을 견디라", reference: "야고보서 1:12", message: "시험을 견디는 인내가 복의 열쇠입니다 :)" },
            { verse: "오래 참음이 있으라", reference: "계시록 2:2", message: "오래 참음의 덕목을 오늘도 실천해보세요 :)" },
            { verse: "인내하는 자는 복이 있나니", reference: "야고보서 5:11", message: "인내의 상급이 하늘에 쌓이고 있음을 기억하세요 :)" },
            { verse: "오래 참음으로 너희를 구원하시는 주를 기다리라", reference: "야고보서 5:7", message: "기다림 속에서도 주님의 손길을 느껴보세요 :)" },
            { verse: "인내로써 시험을 견디라", reference: "야고보서 1:12", message: "시험을 견디는 자에게 생명의 면류관이 주어집니다 :)" },
            { verse: "오래 참음이 있으라", reference: "계시록 2:2", message: "오래 참음이 성령의 열매임을 기억하며 실천해보세요 :)" },
            { verse: "인내하는 자는 복이 있나니", reference: "야고보서 5:11", message: "인내의 복을 누리는 하루가 되길 축복해요 :)" }
        ]
    },
    { 
        name: "자비", 
        emoji: "🤲",
        verses: [
            { verse: "긍휼을 행하는 자에게는 복이 있나니 그들이 긍휼을 받을 것임이요", reference: "마태복음 5:7", message: "오늘 만나는 이들에게 자비를 베풀 기회를 찾아보세요 :)" },
            { verse: "긍휼을 원하고 제사를 원하지 아니하시느니라", reference: "마태복음 9:13", message: "형식보다 마음을 원하시는 주님께 진실한 사랑을 올려드려요 :)" },
            { verse: "긍휼을 행하라", reference: "미가 6:8", message: "작은 도움이라도 주저하지 않고 베푸는 하루가 되길 바라요 :)" },
            { verse: "긍휼을 행하는 자는 복이 있나니", reference: "시편 41:1", message: "어려운 이웃을 돌아보며 주님의 복을 경험해보세요 :)" },
            { verse: "긍휼을 원하고 제사를 원하지 아니하시느니라", reference: "마태복음 12:7", message: "주님 마음에 합한 자비를 삶으로 드러내보세요 :)" },
            { verse: "긍휼을 행하라", reference: "미가 6:8", message: "따뜻한 말 한마디도 큰 자비가 될 수 있음을 잊지 마세요 :)" },
            { verse: "긍휼을 행하는 자는 복이 있나니", reference: "시편 41:1", message: "자비의 손길을 내밀 때 주님의 위로가 함께합니다 :)" },
            { verse: "긍휼을 원하고 제사를 원하지 아니하시느니라", reference: "마태복음 9:13", message: "판단보다 긍휼을 선택하는 마음이 되길 기도해요 :)" },
            { verse: "긍휼을 행하라", reference: "미가 6:8", message: "주님의 자비를 닮아 누군가의 짐을 덜어주세요 :)" },
            { verse: "긍휼을 행하는 자는 복이 있나니", reference: "시편 41:1", message: "자비를 나눌 때 주님의 복이 다시 당신에게 돌아옵니다 :)" },
            { verse: "긍휼을 행하는 자에게는 복이 있나니 그들이 긍휼을 받을 것임이요", reference: "마태복음 5:7", message: "자비를 베풀 때 자비를 받게 됨을 믿고 실천해보세요 :)" },
            { verse: "긍휼을 원하고 제사를 원하지 아니하시느니라", reference: "마태복음 9:13", message: "주님이 원하시는 것은 진실한 자비입니다 :)" },
            { verse: "긍휼을 행하라", reference: "미가 6:8", message: "자비는 하나님께서 원하시는 가장 중요한 것 중 하나입니다 :)" },
            { verse: "긍휼을 행하는 자는 복이 있나니", reference: "시편 41:1", message: "자비로운 마음이 복의 근원임을 기억하세요 :)" },
            { verse: "긍휼을 원하고 제사를 원하지 아니하시느니라", reference: "마태복음 12:7", message: "형식적인 것보다 진심 어린 자비를 드려보세요 :)" },
            { verse: "긍휼을 행하라", reference: "미가 6:8", message: "작은 자비라도 주님께는 큰 의미가 있습니다 :)" },
            { verse: "긍휼을 행하는 자는 복이 있나니", reference: "시편 41:1", message: "자비를 베푸는 자에게 복이 임합니다 :)" },
            { verse: "긍휼을 원하고 제사를 원하지 아니하시느니라", reference: "마태복음 9:13", message: "주님의 마음을 아는 자는 자비를 실천합니다 :)" },
            { verse: "긍휼을 행하라", reference: "미가 6:8", message: "자비는 성령의 열매 중 하나임을 기억하며 실천해보세요 :)" },
            { verse: "긍휼을 행하는 자는 복이 있나니", reference: "시편 41:1", message: "자비로운 삶이 복된 삶의 비결입니다 :)" }
        ]
    },
    { 
        name: "양선", 
        emoji: "✨",
        verses: [
            { verse: "선을 행하고 진리를 사랑하며 일심으로 주를 섬기라", reference: "요한이서 1:3", message: "진리를 사랑하는 마음으로 선한 영향력을 흘려보세요 :)" },
            { verse: "여호와를 의뢰하고 선을 행하라 땅에 거하여 그의 성실을 먹을지어다", reference: "시편 37:3", message: "작은 선행이라도 꾸준히 쌓이면 큰 빛이 됩니다 :)" },
            { verse: "진리를 행하는 자는 빛으로 나아오나니 이는 그 행위가 하나님 안에서 행한 것임을 나타내려 함이라", reference: "요한복음 3:21", message: "선한 선택이 결국 빛 가운데 서게 함을 기억하세요 :)" },
            { verse: "선을 행하라", reference: "시편 37:3", message: "오늘도 선을 심고 주님이 주실 열매를 기대해보세요 :)" },
            { verse: "선을 행하는 자는 빛으로 나아가리라", reference: "요한복음 3:21", message: "빛을 향한 발걸음이 당신을 더욱 밝게 비출 거예요 :)" },
            { verse: "선을 행하라", reference: "시편 37:3", message: "선함을 포기하지 않을 때 주님이 미소 지으세요 :)" },
            { verse: "선을 행하는 자는 빛으로 나아가리라", reference: "요한복음 3:21", message: "선한 의도로 행동하면 결국 진리가 드러납니다 :)" },
            { verse: "선을 행하라", reference: "시편 37:3", message: "선행 한 가지를 계획하고 실천해보는 하루가 되길 바라요 :)" },
            { verse: "선을 행하는 자는 빛으로 나아가리라", reference: "요한복음 3:21", message: "당신의 선한 마음을 통해 누군가가 빛을 보게 될 거예요 :)" },
            { verse: "선을 행하라", reference: "시편 37:3", message: "선함을 선택할 때 주님의 손이 함께 일하심을 믿으세요 :)" },
            { verse: "선을 행하고 진리를 사랑하며 일심으로 주를 섬기라", reference: "요한이서 1:3", message: "선과 진리를 함께 추구하며 주님을 섬겨보세요 :)" },
            { verse: "선을 구하고 악을 구하지 말라 그리하면 너희가 살리라", reference: "아모스 5:14", message: "선을 행하고 악을 멀리하는 것이 하나님의 뜻입니다 :)" },
            { verse: "선을 행하는 자는 빛으로 나아가리라", reference: "요한복음 3:21", message: "선한 행동이 빛 가운데로 인도합니다 :)" },
            { verse: "선을 행하라", reference: "시편 37:3", message: "작은 선행도 주님 앞에서는 큰 의미가 있습니다 :)" },
            { verse: "선을 행하는 자는 빛으로 나아가리라", reference: "요한복음 3:21", message: "선함을 실천할 때 빛의 자녀가 됩니다 :)" },
            { verse: "선을 행하라", reference: "시편 37:3", message: "선행은 하나님의 뜻을 따르는 것입니다 :)" },
            { verse: "선을 행하는 자는 빛으로 나아가리라", reference: "요한복음 3:21", message: "선한 일을 행하는 자는 빛 가운데 걸어갑니다 :)" },
            { verse: "선을 행하라", reference: "시편 37:3", message: "선함을 선택하는 것이 복의 길입니다 :)" },
            { verse: "선을 행하고 진리를 사랑하며 일심으로 주를 섬기라", reference: "요한이서 1:3", message: "선과 진리로 주님을 섬기는 삶이 되길 바라요 :)" },
            { verse: "선을 행하는 자는 빛으로 나아가리라", reference: "요한복음 3:21", message: "선한 마음으로 행동하면 빛의 길이 열립니다 :)" },
            { verse: "선한 것을 행하고 악한 것을 버리라", reference: "아모스 5:14", message: "선을 선택하고 악을 버리는 용기를 내보세요 :)" },
            { verse: "선을 행하라", reference: "시편 37:3", message: "선행은 하나님을 신뢰하는 마음에서 나옵니다 :)" },
            { verse: "선을 행하는 자는 빛으로 나아가리라", reference: "요한복음 3:21", message: "선한 행동으로 빛의 자녀답게 살아가요 :)" },
            { verse: "선을 행하라", reference: "시편 37:3", message: "매일 작은 선행으로 주님을 기쁘시게 해보세요 :)" },
            { verse: "선한 것을 행하고 악한 것을 버리라", reference: "아모스 5:14", message: "선과 악을 분별하고 선을 선택하는 지혜를 구해보세요 :)" },
            { verse: "선을 행하는 자는 빛으로 나아가리라", reference: "요한복음 3:21", message: "선함을 실천하는 삶이 빛나는 삶입니다 :)" },
            { verse: "선을 행하라", reference: "시편 37:3", message: "선행은 하나님의 성품을 닮아가는 길입니다 :)" },
            { verse: "선한 것을 행하고 악한 것을 버리라", reference: "아모스 5:14", message: "선을 행하고 악을 멀리하는 것이 성도의 본분입니다 :)" },
            { verse: "선을 행하는 자는 빛으로 나아가리라", reference: "요한복음 3:21", message: "선한 마음으로 행동하면 주님의 빛이 비춥니다 :)" },
            { verse: "선을 행하라", reference: "시편 37:3", message: "선행은 하나님의 사랑을 전하는 방법입니다 :)" },
            { verse: "선한 것을 행하고 악한 것을 버리라", reference: "아모스 5:14", message: "선을 선택할 때마다 하나님의 마음에 합당한 삶을 살게 됩니다 :)" },
            { verse: "선을 행하는 자는 빛으로 나아가리라", reference: "요한복음 3:21", message: "선한 일을 행하는 자는 주님의 빛 가운데 걷게 됩니다 :)" },
            { verse: "선을 행하라", reference: "시편 37:3", message: "선행은 하나님의 나라를 세우는 작은 씨앗입니다 :)" },
            { verse: "선한 것을 행하고 악한 것을 버리라", reference: "아모스 5:14", message: "선을 행하고 악을 버리는 것이 하나님의 명령입니다 :)" },
            { verse: "선을 행하는 자는 빛으로 나아가리라", reference: "요한복음 3:21", message: "선함을 실천하는 자에게 빛의 상급이 있습니다 :)" },
            { verse: "선을 행하라", reference: "시편 37:3", message: "선행은 하나님의 은혜에 감사하는 표현입니다 :)" },
            { verse: "선한 것을 행하고 악한 것을 버리라", reference: "아모스 5:14", message: "선을 선택하는 것이 하나님의 자녀다운 모습입니다 :)" },
            { verse: "선을 행하는 자는 빛으로 나아가리라", reference: "요한복음 3:21", message: "선한 마음으로 행동하면 주님의 기쁨이 됩니다 :)" },
            { verse: "선을 행하라", reference: "시편 37:3", message: "선행은 하나님의 사랑을 실천하는 것입니다 :)" },
            { verse: "선한 것을 행하고 악한 것을 버리라", reference: "아모스 5:14", message: "선을 행하고 악을 버리는 것이 거룩한 삶입니다 :)" },
            { verse: "우리가 선을 행하되 낙심하지 말지니 피곤하지 아니하면 때가 이르매 거두리라", reference: "갈라디아서 6:9", message: "선을 행하되 낙심하지 말고 계속하세요. 때가 되면 열매를 거두게 됩니다 :)" },
            { verse: "그러므로 기회 있는 대로 모든 이에게 선을 행하되", reference: "갈라디아서 6:10", message: "기회가 있을 때마다 모든 이에게 선을 행하는 것이 하나님의 자녀다운 모습입니다 :)" },
            { verse: "악에게 지지 말고 선으로 악을 이기라", reference: "로마서 12:21", message: "악에 지지 말고 선으로 악을 이기는 용기를 내보세요 :)" },
            { verse: "항상 선을 행하라", reference: "데살로니가전서 5:15", message: "항상 선을 행하는 것이 하나님의 자녀의 본분입니다 :)" },
            { verse: "선을 행하라", reference: "베드로전서 3:11", message: "선을 행하는 것이 하나님의 뜻입니다 :)" },
            { verse: "선을 행할 힘이 있거든 마땅히 행할 것이라", reference: "잠언 3:27", message: "선을 행할 힘이 있으면 주저하지 말고 행하세요 :)" },
            { verse: "선한 자는 땅에서 은혜를 받고", reference: "잠언 11:27", message: "선한 자는 땅에서 은혜를 받게 됩니다 :)" },
            { verse: "선을 행하는 자는 생명을 얻고", reference: "잠언 11:19", message: "선을 행하는 자는 생명을 얻습니다 :)" },
            { verse: "선한 자는 자기의 선으로 인하여 기쁨을 얻으려니와", reference: "잠언 11:23", message: "선한 자는 자기의 선으로 인하여 기쁨을 얻습니다 :)" },
            { verse: "선을 행하는 자는 주의 빛을 받으리라", reference: "시편 97:11", message: "선을 행하는 자는 주님의 빛을 받게 됩니다 :)" },
            { verse: "선을 행하는 자는 주의 기쁨을 얻으리라", reference: "시편 37:4", message: "선을 행하는 자는 주님의 기쁨을 얻습니다 :)" },
            { verse: "선을 행하는 자는 주의 복을 받으리라", reference: "시편 24:5", message: "선을 행하는 자는 주님의 복을 받게 됩니다 :)" },
            { verse: "선을 행하는 자는 주의 평안을 얻으리라", reference: "시편 37:37", message: "선을 행하는 자는 주님의 평안을 얻습니다 :)" },
            { verse: "선을 행하는 자는 주의 구원을 받으리라", reference: "시편 50:23", message: "선을 행하는 자는 주님의 구원을 받게 됩니다 :)" },
            { verse: "선을 행하는 자는 주의 인정을 받으리라", reference: "마태복음 25:21", message: "선을 행하는 자는 주님의 인정을 받게 됩니다 :)" },
            { verse: "선을 행하는 자는 주의 상급을 받으리라", reference: "마태복음 25:34", message: "선을 행하는 자는 주님의 상급을 받게 됩니다 :)" },
            { verse: "선을 행하는 자는 주의 기쁨에 참여하리라", reference: "마태복음 25:23", message: "선을 행하는 자는 주님의 기쁨에 참여하게 됩니다 :)" },
            { verse: "선을 행하는 자는 주의 나라를 상속하리라", reference: "마태복음 25:34", message: "선을 행하는 자는 주님의 나라를 상속받게 됩니다 :)" },
            { verse: "선을 행하는 자는 주의 영광을 받으리라", reference: "로마서 2:10", message: "선을 행하는 자는 주님의 영광을 받게 됩니다 :)" }
        ]
    },
    { 
        name: "충성", 
        emoji: "💎",
        verses: [
            { verse: "작은 일에 충성된 자는 큰 일에도 충성되고 작은 일에 불의한 자는 큰 일에도 불의하니라", reference: "누가복음 16:10", message: "작은 일에도 최선을 다하는 마음이 큰 일을 맡길 수 있는 그릇을 만듭니다 :)" },
            { verse: "충성된 종이 되라", reference: "마태복음 24:45", message: "주인이 기뻐하는 충성된 종처럼 맡겨진 자리를 지켜보세요 :)" },
            { verse: "충성된 자는 복이 있나니", reference: "누가복음 19:17", message: "성실한 발걸음 위에 예비된 복을 기대해보세요 :)" },
            { verse: "충성된 종이 되라", reference: "마태복음 24:45", message: "눈에 띄지 않아도 충성을 선택하면 주님이 기억하십니다 :)" },
            { verse: "충성된 자는 복이 있나니", reference: "누가복음 19:17", message: "충성의 열매가 당신의 삶을 더욱 풍성하게 할 거예요 :)" },
            { verse: "충성된 종이 되라", reference: "마태복음 24:45", message: "오늘 하루도 맡겨진 일을 성실히 감당해보아요 :)" },
            { verse: "충성된 자는 복이 있나니", reference: "누가복음 19:17", message: "끝까지 충성하는 삶 위에 주님의 칭찬이 기다립니다 :)" },
            { verse: "충성된 종이 되라", reference: "마태복음 24:45", message: "충성은 오늘의 꾸준함에서 시작됨을 잊지 마세요 :)" },
            { verse: "충성된 자는 복이 있나니", reference: "누가복음 19:17", message: "충성스러운 마음으로 맡겨진 일을 다시 바라보세요 :)" },
            { verse: "충성된 종이 되라", reference: "마태복음 24:45", message: "주님께 충성하는 마음이 삶의 방향을 바르게 세워줍니다 :)" },
            { verse: "작은 일에 충성된 자는 큰 일에도 충성되고", reference: "누가복음 16:10", message: "작은 일의 충성이 큰 일의 기초가 됩니다 :)" },
            { verse: "충성된 종이 되라", reference: "마태복음 24:45", message: "충성된 종은 주인이 돌아올 때까지 성실히 일합니다 :)" },
            { verse: "충성된 자는 복이 있나니", reference: "누가복음 19:17", message: "충성은 복의 열쇠입니다 :)" },
            { verse: "작은 일에 충성된 자는 큰 일에도 충성되고", reference: "누가복음 16:10", message: "작은 일부터 충성하는 것이 중요합니다 :)" },
            { verse: "충성된 종이 되라", reference: "마태복음 24:45", message: "충성된 종은 주인의 마음을 기쁘게 합니다 :)" },
            { verse: "충성된 자는 복이 있나니", reference: "누가복음 19:17", message: "충성의 상급이 하늘에 쌓이고 있습니다 :)" },
            { verse: "작은 일에 충성된 자는 큰 일에도 충성되고", reference: "누가복음 16:10", message: "충성은 작은 것에서 시작됩니다 :)" },
            { verse: "충성된 종이 되라", reference: "마태복음 24:45", message: "충성은 성령의 열매 중 하나입니다 :)" },
            { verse: "충성된 자는 복이 있나니", reference: "누가복음 19:17", message: "충성하는 자에게 복이 임합니다 :)" },
            { verse: "작은 일에 충성된 자는 큰 일에도 충성되고", reference: "누가복음 16:10", message: "오늘의 작은 충성이 내일의 큰 축복이 됩니다 :)" }
        ]
    },
    { 
        name: "온유", 
        emoji: "🌸",
        verses: [
            { verse: "온유한 자는 복이 있나니 그들이 땅을 기업으로 받을 것임이요", reference: "마태복음 5:5", message: "온유함이 결국 가장 큰 기업을 얻게 함을 믿고 부드럽게 말해보세요 :)" },
            { verse: "온유와 겸손으로 너희를 인도하라", reference: "마태복음 11:29", message: "주님의 온유함을 배워 오늘도 겸손히 걸어가요 :)" },
            { verse: "온유한 자는 땅을 차지할 것이요", reference: "시편 37:11", message: "온유한 마음이 결국 풍성한 기쁨을 누리게 함을 기억하세요 :)" },
            { verse: "온유와 겸손으로 너희를 인도하라", reference: "마태복음 11:29", message: "주님께 배우는 온유함이 사람들의 마음을 열게 해줄 거예요 :)" },
            { verse: "온유한 자는 땅을 차지할 것이요", reference: "시편 37:11", message: "온유함으로 오늘의 상황을 바라볼 때 새로운 길이 열릴 거예요 :)" },
            { verse: "온유와 겸손으로 너희를 인도하라", reference: "마태복음 11:29", message: "조용한 온유가 얼어붙은 관계를 따뜻하게 녹여줄 수 있어요 :)" },
            { verse: "온유한 자는 땅을 차지할 것이요", reference: "시편 37:11", message: "온유한 태도가 결국 가장 큰 영광으로 이어짐을 믿으세요 :)" },
            { verse: "온유와 겸손으로 너희를 인도하라", reference: "마태복음 11:29", message: "주님의 발걸음을 따라 온유와 겸손으로 대답해보세요 :)" },
            { verse: "온유한 자는 땅을 차지할 것이요", reference: "시편 37:11", message: "오늘도 부드러운 대답으로 소중한 관계를 지켜보아요 :)" },
            { verse: "온유와 겸손으로 너희를 인도하라", reference: "마태복음 11:29", message: "겸손하게 낮아질 때 주님이 높여주심을 기대해보세요 :)" },
            { verse: "온유한 자는 복이 있나니 그들이 땅을 기업으로 받을 것임이요", reference: "마태복음 5:5", message: "온유함이 가장 큰 상급을 받게 합니다 :)" },
            { verse: "온유와 겸손으로 너희를 인도하라", reference: "마태복음 11:29", message: "주님의 마음은 온유하고 겸손합니다 :)" },
            { verse: "온유한 자는 땅을 차지할 것이요", reference: "시편 37:11", message: "온유한 마음이 복의 근원입니다 :)" },
            { verse: "온유와 겸손으로 너희를 인도하라", reference: "마태복음 11:29", message: "온유와 겸손은 주님의 성품입니다 :)" },
            { verse: "온유한 자는 땅을 차지할 것이요", reference: "시편 37:11", message: "온유함이 결국 승리하게 됩니다 :)" },
            { verse: "온유와 겸손으로 너희를 인도하라", reference: "마태복음 11:29", message: "주님께 배우는 온유함이 필요합니다 :)" },
            { verse: "온유한 자는 복이 있나니 그들이 땅을 기업으로 받을 것임이요", reference: "마태복음 5:5", message: "온유한 자에게 큰 상급이 주어집니다 :)" },
            { verse: "온유와 겸손으로 너희를 인도하라", reference: "마태복음 11:29", message: "온유와 겸손으로 주님을 따르는 삶이 되길 바라요 :)" },
            { verse: "온유한 자는 땅을 차지할 것이요", reference: "시편 37:11", message: "온유함은 성령의 열매 중 하나입니다 :)" },
            { verse: "온유와 겸손으로 너희를 인도하라", reference: "마태복음 11:29", message: "온유와 겸손이 주님의 마음을 기쁘게 합니다 :)" }
        ]
    },
    { 
        name: "절제", 
        emoji: "🎯",
        verses: [
            { verse: "모든 일에 절제하여 연단하라", reference: "고린도전서 9:25", message: "절제의 훈련이 당신을 더욱 단단하게 만든다는 사실을 기억하세요 :)" },
            { verse: "절제하며 근신하라", reference: "베드로전서 4:7", message: "정신을 차리고 절제할 때 주님의 뜻을 더 분명히 볼 수 있어요 :)" },
            { verse: "성을 지키지 아니하는 자는 바람 없는 날에 무너지는 집과 같으니라", reference: "잠언 25:28", message: "감정을 다스릴 때 주님의 평안이 마음을 지켜줍니다 :)" },
            { verse: "절제하며 근신하라", reference: "베드로전서 4:7", message: "분주한 하루 속에서도 마음을 차분히 정돈해보세요 :)" },
            { verse: "성을 지키지 아니하는 자는 바람 없는 날에 무너지는 집과 같으니라", reference: "잠언 25:28", message: "절제는 스스로를 보호하는 사랑임을 믿으세요 :)" },
            { verse: "절제하며 근신하라", reference: "베드로전서 4:7", message: "생각과 말, 행동을 주님께 맡기며 절제의 열매를 기대해요 :)" },
            { verse: "성을 지키지 아니하는 자는 바람 없는 날에 무너지는 집과 같으니라", reference: "잠언 25:28", message: "감정의 성벽을 지키면 마음이 훨씬 더 자유로워집니다 :)" },
            { verse: "절제하며 근신하라", reference: "베드로전서 4:7", message: "절제의 한 걸음이 오늘을 더욱 빛나게 만들어 줄 거예요 :)" },
            { verse: "성을 지키지 아니하는 자는 바람 없는 날에 무너지는 집과 같으니라", reference: "잠언 25:28", message: "주님이 주시는 지혜로 마음의 성을 든든히 세워보세요 :)" },
            { verse: "절제하며 근신하라", reference: "베드로전서 4:7", message: "깊은 숨을 쉬며 주님 앞에서 차분히 마음을 다스려보세요 :)" },
            { verse: "모든 일에 절제하여 연단하라", reference: "고린도전서 9:25", message: "절제는 연단을 통해 얻어집니다 :)" },
            { verse: "절제하며 근신하라", reference: "베드로전서 4:7", message: "절제와 근신은 주님의 뜻을 분별하게 합니다 :)" },
            { verse: "성을 지키지 아니하는 자는 바람 없는 날에 무너지는 집과 같으니라", reference: "잠언 25:28", message: "절제는 복의 열쇠입니다 :)" },
            { verse: "모든 일에 절제하여 연단하라", reference: "고린도전서 9:25", message: "절제의 연단이 당신을 강하게 만듭니다 :)" },
            { verse: "절제하며 근신하라", reference: "베드로전서 4:7", message: "절제와 근신으로 주님의 뜻을 구해보세요 :)" },
            { verse: "성을 지키지 아니하는 자는 바람 없는 날에 무너지는 집과 같으니라", reference: "잠언 25:28", message: "절제하는 자에게 복이 임합니다 :)" },
            { verse: "모든 일에 절제하여 연단하라", reference: "고린도전서 9:25", message: "절제는 성령의 열매 중 하나입니다 :)" },
            { verse: "절제하며 근신하라", reference: "베드로전서 4:7", message: "절제와 근신이 지혜의 길입니다 :)" },
            { verse: "성을 지키지 아니하는 자는 바람 없는 날에 무너지는 집과 같으니라", reference: "잠언 25:28", message: "절제로 마음을 지키면 복이 임합니다 :)" },
            { verse: "모든 일에 절제하여 연단하라", reference: "고린도전서 9:25", message: "절제의 연단이 영적 성장의 비결입니다 :)" }
        ]
    }
];

// 하루묵상 초기화
function initMeditation() {
    const meditationContent = document.getElementById('meditationContent');
    
    meditationContent.innerHTML = `
        <div class="meditation-keyword-container">
            <h3 class="meditation-title">오늘 묵상하고 싶은 키워드를 선택하세요</h3>
            <p class="meditation-subtitle">성령의 9가지 열매</p>
            <div class="keyword-grid">
                ${fruitOfSpirit.map((fruit, index) => `
                    <button class="keyword-btn" onclick="selectKeyword(${index})">
                        <span class="keyword-emoji">${fruit.emoji}</span>
                        <span class="keyword-name">${fruit.name}</span>
                    </button>
                `).join('')}
            </div>
        </div>
    `;
}

// 성경 참조 축약 형식 변환 함수
function formatVerseReference(reference) {
    const bookMap = {
        "고린도전서": "고전",
        "고린도후서": "고후",
        "요한일서": "요일",
        "요한이서": "요이",
        "요한삼서": "요삼",
        "마가복음": "막",
        "마태복음": "마",
        "누가복음": "눅",
        "요한복음": "요",
        "로마서": "롬",
        "빌립보서": "빌",
        "시편": "시",
        "예레미야": "렘",
        "느헤미야": "느",
        "데살로니가전서": "살전",
        "데살로니가후서": "살후",
        "히브리서": "히",
        "에베소서": "엡",
        "베드로전서": "벧전",
        "베드로후서": "벧후",
        "야고보서": "약",
        "계시록": "계",
        "미가": "미",
        "잠언": "잠"
    };
    
    for (const [full, short] of Object.entries(bookMap)) {
        if (reference.includes(full)) {
            return reference.replace(full, short);
        }
    }
    return reference;
}

// 각 열매별 이전 선택 인덱스 추적
const previousSelection = {};

// 키워드 선택 함수
function selectKeyword(index) {
    const selectedFruit = fruitOfSpirit[index];
    const meditationContent = document.getElementById('meditationContent');
    
    // 이전에 선택한 인덱스가 있고, 말씀이 2개 이상인 경우 이전 선택을 제외하고 랜덤 선택
    let randomIndex;
    if (previousSelection[index] !== undefined && selectedFruit.verses.length > 1) {
        // 이전 선택을 제외한 인덱스 배열 생성
        const availableIndices = selectedFruit.verses
            .map((_, i) => i)
            .filter(i => i !== previousSelection[index]);
        
        // 사용 가능한 인덱스 중에서 랜덤 선택
        randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
    } else {
        // 첫 선택이거나 말씀이 1개뿐인 경우 일반 랜덤 선택
        randomIndex = Math.floor(Math.random() * selectedFruit.verses.length);
    }
    
    // 현재 선택한 인덱스 저장
    previousSelection[index] = randomIndex;
    
    const selectedVerse = selectedFruit.verses[randomIndex];
    
    meditationContent.innerHTML = `
        <div class="meditation-verse-container">
            <div class="keyword-selected">
                <span class="keyword-emoji-large">${selectedFruit.emoji}</span>
                <h3 class="keyword-name-large">${selectedFruit.name}</h3>
            </div>
            <div class="verse-card-meditation">
                <div class="verse-text-meditation">${selectedVerse.verse}</div>
                <div class="verse-reference-meditation">(${formatVerseReference(selectedVerse.reference)})</div>
                <div class="verse-divider"></div>
                <div class="meditation-message">${selectedVerse.message || ''}</div>
            </div>
            <button class="back-to-keywords-btn" onclick="initMeditation()">다른 키워드 선택하기</button>
        </div>
    `;
}

