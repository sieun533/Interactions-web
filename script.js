let vignetteCanvas; 
let vtx;
const VIGNETTE_ALPHA = 0.4;
const VIGNETTE_COLOR = '#FFFAD8';

const Ticket = document.querySelector('.Ticket');
const TicketLeft = document.querySelector('.ticket_left');
let introText = document.querySelector('.intro_text');
const intro = document.querySelector('.intro');
const ending = document.querySelector('.ending');

const curtain = document.querySelector('.curtain');
const curtainLeft =document.querySelector('.curtain_left');
const curtainRight =document.querySelector('.curtain_right');



Ticket.addEventListener('click', () => {

    TicketLeft.classList.add('ticket_click_animation');
    introText.classList.add('opacity');

    setTimeout(() => {
        
        Ticket.classList.add('opacity');
        
        setTimeout(() => {
            
            Ticket.style.display = 'none';

            introText.textContent = '즐거운 관람 되세요!';

            introText.classList.remove('opacity');

            setTimeout(() => {
                
                intro.classList.add('opacity');

                setTimeout(() => {
                    intro.style.display = 'none'
                },1000)

            },1000)
            
        }, 1200);

    }, 2500);
})

curtain.addEventListener('click', () => {
    curtainLeft.style.transform = 'scaleX(0.1)';
    curtainRight.style.transform = 'scaleX(0.1)';

    setTimeout(() => {

        curtain.style.pointerEvents = 'none'; 
            
    }, 1000);
})

const narrationBox = document.getElementById('narrationBox');
const narrationText = document.getElementById('narrationText');

const Mike = document.querySelector('.mike');
const Table = document.querySelector('.table');
const Task = document.querySelector('.task');
const Gift = document.querySelector('.gift');

const Sieun1 = document.querySelector('.sieun_1');
const Sieun2 = document.querySelector('.sieun_2');
const Sieun3 = document.querySelector('.sieun_3');
const Sieun4 = document.querySelector('.sieun_4');


Mike.addEventListener('click', ()=> {
    Sieun1.style.display = 'block'
    drawVignettes('mike');
    Table.style.display = 'block'
    setTimeout(() => {

        Table.classList.add('make')
            
    }, 6000);
    
    narrationText.textContent = "안녕하세요, 저는 오늘 공연을 이끌어 갈 김시은 입니다.";
    
    setTimeout(() => {

        narrationText.textContent = "이 모습은 평소 저의 모습이죠!";

        setTimeout(() => {

            narrationText.textContent = "지금부터 다양한 저의 모습들을 소개합니다!";
            
        }, 3000);

    }, 3000);
})
Table.addEventListener('click', ()=> {
    Mike.style.zIndex = 89;
    Sieun1.style.display = 'none';
    Sieun2.style.display = 'block';
    drawVignettes('table');
    Task.style.display = 'block'
    

    setTimeout(() => {

        Task.classList.add('make')
            
    }, 8000);

    narrationText.textContent = "집에 있을 때의 제가 보이네요! 집순이답게 거의 모든 취미를 집에서 하는 활동을 한답니다.";
    
    setTimeout(() => {

        narrationText.textContent = "보통은 뜨개질을 하거나 인터넷 게임을 하곤 해요.";

        setTimeout(() => {

            narrationText.textContent = "집에서 24시간 꼼짝도 하지 않고 노는게 제 꿈이에요.";
            
        }, 3000);

    }, 6000);
})
Task.addEventListener('click', ()=> {
    Table.style.zIndex = 89;
    Sieun2.style.display = 'none';
    Sieun3.style.display = 'block';
    drawVignettes('task');
    Gift.style.display = 'block'

    setTimeout(() => {

        Gift.classList.add('make')
            
    }, 6000);

    narrationText.textContent = "학교 가는 제가 보이네요!";
    
    setTimeout(() => {

        narrationText.textContent = "통학 시간을 1분이라도 줄이고 싶어서 이것 저것 잡히는대로 줏어 입은 모습이네요.";

        setTimeout(() => {

            narrationText.textContent = "고단한 학교 생활에서 가장 힘이 되는 것은 귀여운 햄스터를 보는 것이에요...";
            
        }, 6000);

    }, 3000);
})
Gift.addEventListener('click', ()=> {
    Task.style.zIndex = 89;
    Sieun3.style.display = 'none';
    drawVignettes('gift');
    Sieun4.style.display = 'block';

    // setTimeout(() => {

    //     Task.classList.add('make')
            
    // }, 6000);

    narrationText.textContent = "일 년 중에서 가장 좋아하는 날의 제가 보여요!";
    
    setTimeout(() => {

        narrationText.textContent = "크리스마스는 기다리는 내내 정말 설레고 두근거려요!";

        setTimeout(() => {

            narrationText.textContent = "모두모두 이번 크리스마스에 좋은 일이 가득하길!!";
            
            setTimeout(() => {

                curtainLeft.style.transform = 'scaleX(1)';
                curtainRight.style.transform = 'scaleX(1)';

                setTimeout(() => {

                    ending.style.opacity = 1;
                    
                }, 3000);
                
            }, 5000);

        }, 4000);

    }, 4000);
})

const VIGNETTE_SETS = {
    // 마이크 조명
    'mike': [        
        (ctx) => {
            ctx.beginPath();
            
            const offsetX = 643;

            ctx.moveTo(63 + offsetX, 0); 

            ctx.lineTo(336.5 + offsetX, 888); 

            ctx.lineTo(0 + offsetX, 888); 

            ctx.lineTo(63 + offsetX, 0); 
            
            ctx.closePath();

        },
        (ctx) => {
            ctx.beginPath();
            
            const offsetX = 642;
            
            ctx.moveTo(459.5 + offsetX, 0); 
            
            ctx.lineTo(-0.00012207 + offsetX, 888); 
            
            ctx.lineTo(336.5 + offsetX, 888); 
            
            ctx.lineTo(459.5 + offsetX, 0); 
            
            ctx.closePath();
        }
    ],

    // 테이블 조명
    'table': [
        // 도형 A (왼쪽)
        (ctx) => {
            ctx.beginPath();
    
            const offsetX = 175; 
            
            ctx.moveTo(0 + offsetX, 0); 
            
            ctx.lineTo(0 + offsetX, 711.5); 
            
            ctx.lineTo(241 + offsetX, 711.5); 

            ctx.lineTo(0 + offsetX, 0); 
            
            ctx.closePath();
        },
        // 도형 B (오른쪽)
        (ctx) => {
            ctx.beginPath();
            
            const offsetX = 175;
            
            ctx.moveTo(408.5 + offsetX, 0); 
            
            ctx.lineTo(241 + offsetX, 711.5); 
            
            ctx.lineTo(0 + offsetX, 711.5); 
            
            ctx.lineTo(408.5 + offsetX, 0); 
            
            ctx.closePath();
        }
    ],

    // 학교 조명
    'task': [
        (ctx) => {
            ctx.beginPath();
            const offsetX = 1358; 
            ctx.moveTo(0 + offsetX, 0); 
            ctx.lineTo(152 + offsetX, 652); 
            ctx.lineTo(402.5 + offsetX, 652); 
            ctx.lineTo(0 + offsetX, 0); 
            ctx.closePath();
        },
        
        (ctx) => {
            ctx.beginPath();
            
            const offsetX = 1510; 
            

            ctx.moveTo(212 + offsetX, 0); 
            

            ctx.lineTo(250.5 + offsetX, 652); 
            

            ctx.lineTo(0 + offsetX, 652); 
            
            ctx.lineTo(212 + offsetX, 0); 
            
            ctx.closePath();
        }
    ],
    'gift': [
        // 도형 A (왼쪽 도형: M0 0 L508.5 848.5 H140.5 L0 0Z)
        (ctx) => {
            ctx.beginPath();
            
            const offsetX = 1009; // 왼쪽 씬 배치
            
            // M 0 0
            ctx.moveTo(0 + offsetX, 0); 
            
            // L 508.5 848.5
            ctx.lineTo(508.5 + offsetX, 848.5); 
            
            // L 140.5 848.5 (H140.5)
            ctx.lineTo(140.5 + offsetX, 848.5); 
            
            // L 0 0
            ctx.lineTo(0 + offsetX, 0); 
            
            ctx.closePath();
        },
        
        // 도형 B (오른쪽 도형: M208.5 0 L0 848.5 H368 L208.5 0Z)
        (ctx) => {
            ctx.beginPath();
            
            const offsetX = 1150; // 오른쪽 씬 배치 보정
            
            // M 208.5 0
            ctx.moveTo(208.5 + offsetX, 0); 
            
            // L 0 848.5
            ctx.lineTo(0 + offsetX, 848.5); 
            
            // L 368 848.5 (H368)
            ctx.lineTo(368 + offsetX, 848.5); 
            
            // L 208.5 0
            ctx.lineTo(208.5 + offsetX, 0); 
            
            ctx.closePath();
        }
    ]
};

function drawVignettes(setName) {
    vtx.clearRect(0, 0, vignetteCanvas.width, vignetteCanvas.height); // 기존 내용 지우기

    const set = VIGNETTE_SETS[setName];
    if (!set) return;

    vtx.globalAlpha = VIGNETTE_ALPHA;
    vtx.fillStyle = VIGNETTE_COLOR;

    set.forEach(drawFunction => {
        drawFunction(vtx); // Canvas API 호출
        vtx.fill();
    });

    vtx.globalAlpha = 1; // 알파값 초기화
}



function updateCurrentDateTime() {
    const now = new Date();
    
    // 1. YYYY-MM-DD 형식 추출
    const datePart = now.toISOString().slice(0, 10);
    const options = { weekday: 'short' };
    const weekday = new Intl.DateTimeFormat('ko-KR', options).format(now);
    const finalFormat = `${datePart} [${weekday}]`;
    
    // 4. HTML 요소 찾기 및 내용 업데이트.
    const dateSpans = document.querySelectorAll('.current_datetime_cls');
    
    dateSpans.forEach(span => {
        span.textContent = finalFormat;
    });
}

function generateRandomSeat() {
    // 1. 랜덤 '열' (Row) 생성: A부터 F까지의 문자 중 랜덤 선택
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
    const randomRow = rows[Math.floor(Math.random() * rows.length)];

    // 2. 랜덤 '번호' (Number) 생성: 1부터 15까지의 숫자 중 랜덤 선택
    // Math.random()은 0 이상 1 미만의 값을 반환하며, 1부터 15까지 포함하기 위해 (15 - 1 + 1)을 곱하고 1을 더합니다.
    const randomNumber = Math.floor(Math.random() * 15) + 1;

    // 3. 최종 좌석 문자열 조합
    const seatString = `${randomRow}열 ${randomNumber}번`;

    // 4. HTML 요소 찾기 및 업데이트
    const seatElements = document.querySelectorAll('.seat_info');

    seatElements.forEach(element => {
        // 만약 오른쪽 티켓처럼 strong 태그가 있다면 그 안의 텍스트를 업데이트합니다.
        if (element.querySelector('strong')) {
            element.querySelector('strong').textContent = seatString;
        } else {
            element.textContent = seatString;
        }
    });
}

// 페이지가 시작 될 때 
document.addEventListener('DOMContentLoaded', () => {

    vignetteCanvas = document.getElementById('vignetteCanvas');
    vtx = vignetteCanvas.getContext('2d');
    vignetteCanvas.width = window.innerWidth;  // 뷰포트 너비 사용
    vignetteCanvas.height = window.innerHeight;
    // 현재 날짜 로드
    updateCurrentDateTime();
    
    // 랜덤 좌석 지정
    generateRandomSeat(); 
    
});