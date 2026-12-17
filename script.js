
// ======================================
// ARIVE WIKI
// ======================================

// 1. 멤버 데이터

const members = [
    {
        id: "sungha",
        file: "1_sungha.html",
        name: "윤성하",
        english: "Yoon Sungha",
        birthday: "2005년 9월 23일",
        hometown: "서울특별시",
        height: "180cm",
        mbti: "ISTP",
        school: "국립국악고등학교",
        major: "거문고",
        position: "리드보컬",
        specialty: "가야금, 일렉기타",
        trivia: []
    },
    {
        id: "heejae",
        file: "2_heejae.html",
        name: "유희재",
        english: "Yoo Heejae",
        birthday: "2006년 4월 20일",
        hometown: "경상북도 안동시",
        height: "177cm",
        mbti: "ISFJ",
        school: "경북예술고등학교",
        major: "국악타악",
        position: "리더, 서브댄서, 퍼포먼스 디렉터",
        specialty: "국악 타악기 연주",
        trivia: [
            "할아버지와 어머니에 이어 3대째 국악을 전공한 집안이다."
        ]
    },
    {
        id: "haeon",
        file: "3_haeon.html",
        name: "박해온",
        english: "Park Haeon",
        birthday: "2007년 3월 13일",
        hometown: "전북특별자치도 남원시",
        height: "182cm",
        mbti: "ESTP",
        school: "남원국악예술고등학교",
        major: "판소리",
        position: "메인보컬, 작곡, 보컬 디렉터",
        specialty: "판소리",
        trivia: []
    },
    {
        id: "yoogeon",
        file: "4_yoogeon.html",
        name: "진유건",
        english: "Jin Yoogeon",
        birthday: "2007년 7월 19일",
        hometown: "대구광역시 수성구",
        height: "183cm",
        mbti: "ESFJ",
        school: "경북예술고등학교",
        major: "한국무용",
        position: "메인댄서, 서브래퍼, 퍼포먼스 디렉터",
        specialty: "한국무용, 영어",
        trivia: [
            "5세부터 9세까지 캐나다에서 거주했다.",
            "그룹의 영어 인터뷰를 담당한다."
        ]
    },
    {
        id: "igeon",
        file: "5_igeon.html",
        name: "김이건",
        english: "Kim Igeon",
        birthday: "2008년 10월 25일",
        hometown: "서울특별시 강남구",
        height: "181cm",
        mbti: "ENTJ",
        school: "서울예술고등학교",
        major: "한국무용",
        position: "메인댄서, 리드보컬",
        specialty: "한국무용",
        trivia: [
            "무용 콩쿠르에서 대상을 수상한 경험이 있다.",
            "일본 혼혈이지만 국적은 한국이다.",
            "해외 활동 시 일본어 통역과 인터뷰를 담당한다."
        ]
    },
    {
        id: "sunghwi",
        file: "6_sunghwi.html",
        name: "한성휘",
        english: "Han Sunghwi",
        birthday: "2009년 11월 14일",
        hometown: "경기도 안산시",
        height: "175cm",
        mbti: "INTJ",
        school: "한림연예예술고등학교",
        major: "작곡",
        position: "메인래퍼, 프로듀서",
        specialty: "작곡",
        trivia: []
    },
    {
        id: "haejoon",
        file: "7_haejoon.html",
        name: "소해준",
        english: "So Haejoon",
        birthday: "2010년 6월 26일",
        hometown: "전라남도 목포시",
        height: "178cm",
        mbti: "ESFP",
        school: "광주예술고등학교 → 일반계 고등학교",
        major: "한국무용",
        position: "리드댄서, 서브보컬",
        specialty: "한국무용",
        trivia: []
    }
];

// 멤버별 개인 및 유닛 프로필사진

const profilePhotos = {
    sungha: {
        personal: ["personal/sungha_1.png"],
        unit: ["unit/unit_2.png"]
    },
    heejae: {
        personal: ["personal/heejae_1.png"],
        unit: ["unit/unit_1.png"]
    },
    haeon: {
        personal: ["personal/haeon_1.png"],
        unit: ["unit/unit_3.png"]
    },
    yoogeon: {
        personal: ["personal/unit_4.png"],
        unit: ["unit/unit_2.png"]
    },
    igeon: {
        personal: ["personal/unit_4.png"],
        unit: ["unit/unit_1.png"]
    },
    sunghwi: {
        personal: ["personal/sunghwi_1.png"],
        unit: ["unit/unit_1.png"]
    },
    haejoon: {
        personal: ["personal/unit_4.png"],
        unit: ["unit/unit_3.png"]
    }
};


// 2. 그룹 정보

const group = {
    name: "ARIVE",
    korean: "아리브",
    debut: "2027년 2월 4일",
    album: "입춘",
    leader: "유희재",
    fandom: "REVIVE",
    genre: "K-pop, 국악 퓨전, Dance-pop",
    company: "미정"
};


// 3. 음반 정보

const album = {
    name: "입춘",
    korean: "입춘",
    type: "미니 1집",
    release: "2027년 2월 4일",
    artist: "ARIVE",
    tracks: [
        {
            number: "01",
            title: "미정",
            description: "국악 퓨전 타이틀곡"
        },
        {
            number: "02",
            title: "미정",
            description: "K-pop 수록곡"
        },
        {
            number: "03",
            title: "미정",
            description: "국악 중심 수록곡"
        }
    ]
};

// 제작 중인 곡
// 앨범 내 수록 여부와 트랙 순서는 확정 후 수정

const song = {
    title: "나를 피워줘",
    audio: "",
    lyrics: `오, 오
나를 피워줘

아직은 작은 꽃망울
바람 끝에 매달려
이름 없는 계절 속에
너를 기다렸어

잠들었던 색들이
네 작은 빛에
하나둘 깨어나

조금씩 번져와
따스한 네 온기
닫혀 있던 맘을 열어
나를 피워줘

나를 피워줘
너의 빛으로
새로운 세상을 보여줘
너를 향해서
꽃잎을 열게
가장 아름답게 피어날게

푸른 바람이 불어와
어제보다 선명한
나를 발견해

흔들려도 괜찮아
네 곁에서
함께 피어나고 싶어

조금 더 가까이
내 이름을 불러
너의 계절 속에서
나를 피워줘

나를 피워줘
너의 빛으로
새로운 세상을 보여줘
너를 향해서
꽃잎을 열게
가장 아름답게 피어날게

비가 내린 밤에도
봄을 데려온 너
이제는 내가
너의 봄이 될게

나를 피워줘
너의 빛으로
긴 기다림 끝에 우린 피어나
너를 향해서
꽃잎을 열게
우리의 계절을 함께 물들일게

오, 오
너로 피어난 나
나로 피어난 너`
};


// 4. 공통 경로 설정

const page = document.body.dataset.page;
const root = document.body.dataset.root || "./";

const homeURL = root + "index.html";
const albumURL = root + "albums/입춘.html";

function memberURL(member) {
    return root + "members/" + member.file;
}

function memberLink(member) {
    return `<a href="${memberURL(member)}">${member.name}</a>`;
}


// 5. 이미지 출력

function photo(filename, alt) {
    return `
        <div class="photo-frame">
            <img src="${root}images/${filename}" alt="${alt}">
            <div class="photo-placeholder" hidden>
                ${alt}<br>
                이미지 준비 중
            </div>
        </div>
    `;
}


// 6. 상단 메뉴

function renderNavbar() {
    return `
        <nav class="navbar">
            <a class="logo" href="${homeURL}">
                ARIVE WIKI
            </a>

            <div class="nav-links">
                <a href="${homeURL}">그룹</a>
                <a href="${homeURL}#members">멤버</a>
                <a href="${albumURL}">음반</a>
                <a href="${homeURL}#fandom">팬덤</a>
            </div>
        </nav>
    `;
}


// 7. 오른쪽 사이드바

function renderSidebar() {
    return `
        <aside class="sidebar">

            <h3>ARIVE 관련 문서</h3>

            <a href="${homeURL}">ARIVE</a>
            <a href="${albumURL}">입춘</a>
            <a href="${homeURL}#fandom">REVIVE</a>

            <hr>

            <h3>멤버</h3>

            ${members.map(member => `
                <a href="${memberURL(member)}">
                    ${member.name}
                </a>
            `).join("")}

            <hr>

            <h3>음반</h3>

            <a href="${albumURL}">
                미니 1집 《입춘》
            </a>

        </aside>
    `;
}


// 8. 공통 문단 생성

function section(id, title, content) {
    return `
        <section id="${id}">
            <h2>${title}</h2>

            <div class="section-content">
                ${content}
            </div>
        </section>
    `;
}


// 9. 프로필 표 생성

function infoBox(title, subtitle, image, rows) {
    return `
        <table class="infobox">

            <tr>
                <th colspan="2" class="infobox-title">
                    ${title}
                    <small>${subtitle}</small>
                </th>
            </tr>

            <tr>
                <td colspan="2" class="image-cell">
                    ${photo(image, title)}
                </td>
            </tr>

            ${rows.map(row => `
                <tr>
                    <th>${row[0]}</th>
                    <td>${row[1]}</td>
                </tr>
            `).join("")}

        </table>
    `;
}


// 10. 멤버 목록 생성

function renderMemberGrid() {
    return `
        <div class="member-banner">
            ARIVE
        </div>

        <div class="member-grid">

            ${members.map(member => `
                <div class="member-card">

                    <a href="${memberURL(member)}">
                        ${photo(member.id + ".png", member.name)}

                        <div class="member-name">
                            ${member.name}
                        </div>
                    </a>

                    <div class="member-position">
                        ${member.position}
                    </div>

                </div>
            `).join("")}

        </div>
    `;
}


// 11. ARIVE 메인 페이지

function renderHome() {
    return `
        <h1 class="document-title">ARIVE</h1>

        <div class="category">
            분류:
            <a href="#overview">가상 아이돌</a> |
            <a href="#members">7인조 보이그룹</a> |
            <a href="#music">국악 퓨전</a>
        </div>

        <div class="notice">
            이 문서는 가상 아이돌 프로젝트
            <strong>ARIVE</strong>에 관한 문서입니다.
        </div>

        ${infoBox(
            "ARIVE",
            "아리브",
            "arive-group.png",
            [
                ["그룹명", "ARIVE (아리브)"],
                ["데뷔 예정", group.debut],
                ["데뷔 음반",
                    `<a href="${albumURL}">입춘</a>`],
                ["인원", "7명"],
                ["리더", memberLink(members[1])],
                ["소속사", group.company],
                ["장르", group.genre],
                ["팬덤", `<a href="#fandom">REVIVE</a>`],
                ["콘셉트", "한국 전통문화, 청량, 소년미"]
            ]
        )}

        <div class="toc" id="toc"></div>

        ${section("overview", "개요", `
            <p>
                <strong>ARIVE(아리브)</strong>는 한국 전통음악과
                현대적인 K-pop을 결합한
                7인조 가상 보이그룹이다.
            </p>

            <p>
                국악, 한국무용, 작곡 등 다양한 예술적 배경을
                가진 멤버들로 구성되어 있으며,
                한국 전통문화의 아름다움을 현대적으로
                재해석하는 것을 목표로 한다.
            </p>
        `)}

        ${section("name", "그룹명", `
            <p>
                ARIVE는 한국의 대표적인 민요인
                <strong>Arirang(아리랑)</strong>과
                살아 있다는 의미의
                <strong>Alive</strong>를 결합한 이름이다.
            </p>

            <p>
                한국의 전통문화와 음악에 새로운 생명력을
                불어넣고 이를 현대적인 음악으로
                계승한다는 의미를 담고 있다.
            </p>
        `)}

        <div class="clear"></div>

        ${section("members", "멤버", `
            <p class="member-guide">
                ※ 멤버의 이름 또는 사진을 클릭하면 해당 멤버의 개인 문서로 이동합니다.
            </p>

            ${renderMemberGrid()}

            <h3 id="member-positions">포지션</h3>

            <div class="table-wrap">
                <table class="wiki-table">

                    <thead>
                        <tr>
                            <th>이름</th>
                            <th>생년월일</th>
                            <th>포지션</th>
                            <th>전공</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${members.map(member => `
                            <tr>
                                <td>${memberLink(member)}</td>
                                <td>${member.birthday}</td>
                                <td>${member.position}</td>
                                <td>${member.major}</td>
                            </tr>
                        `).join("")}
                    </tbody>

                </table>
            </div>
        `)}

        ${section("music", "음악적 특징", `
            <p>
                현대적인 K-pop 댄스 팝을 기반으로
                한국 전통음악의 악기, 선율, 리듬,
                창법을 결합한 음악을 지향한다.
            </p>

            <h3 id="music-instruments">악기 구성</h3>

            <p>
                거문고, 북, 장구 등 한국 전통 악기와
                신시사이저, 전자 드럼, 멜로딕 베이스 등
                현대적인 악기를 함께 활용한다.
                전통 악기는 단순한 배경음이 아닌
                곡의 핵심적인 음악 요소로 기능한다.
            </p>

            <h3 id="music-vocal">보컬</h3>

            <p>
                맑고 풋풋한 남성 보컬을 중심으로
                판소리의 표현 방식과 시김새 등
                한국 전통 창법을 자연스럽게 접목한다.
            </p>

            <h3 id="music-performance">퍼포먼스</h3>

            <p>
                현대적인 K-pop 안무에 한국무용의
                유려한 움직임과 전통 타악기의 리듬을
                결합한 퍼포먼스를 지향한다.
            </p>
        `)}

        ${section("concept", "콘셉트", `
            <p>
                한국 전통문화와 현대적인 소년미를
                결합한 청량하고 우아한 콘셉트를 지향한다.
            </p>

            <p>
                전통 한복을 현대적인 패션으로 재해석한
                퓨전한복을 활용하며, 흰색과 연하늘색을
                중심으로 맑고 서정적인 이미지를 표현한다.
            </p>
        `)}

        ${section("albums", "음반", `
            <table class="wiki-table">
                <thead>
                    <tr>
                        <th>구분</th>
                        <th>음반명</th>
                        <th>발매 예정일</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td>미니 1집</td>
                        <td>
                            <a href="${albumURL}">
                                <strong>입춘</strong>
                            </a>
                        </td>
                        <td>${album.release}</td>
                    </tr>
                </tbody>
            </table>

            <p>
                자세한 내용은
                <a href="${albumURL}">입춘 문서</a>를 참고하십시오.
            </p>
        `)}

        ${section("fandom", "팬덤", `
            <h3 id="revive">REVIVE</h3>

            <p>
                ARIVE의 팬덤명은 <strong>REVIVE</strong>이다.
            </p>

            <p>
                ARIVE와 팬들이 서로에게 에너지와
                새로운 생명력을 불어넣는다는
                의미를 담고 있다.
            </p>
        `)}

        ${section("trivia", "여담", `
            <ul>
                <li>
                    멤버들이 국악, 한국무용, 작곡 등
                    다양한 전공 배경을 가지고 있다.
                </li>

                <li>
                    멤버들의 전공을 그룹의 음악과
                    퍼포먼스에 적극적으로 활용한다.
                </li>

                <li>
                    데뷔 예정일은 새로운 봄의 시작을
                    상징하는 입춘이다.
                </li>
            </ul>
        `)}
    `;
}


// 12. 멤버별 개인 페이지

function renderMember(member) {
    return `
        <h1 class="document-title">
            ${member.name}
        </h1>

        <div class="category">
            분류:
            <a href="${homeURL}">ARIVE</a> |
            <a href="${homeURL}#members">ARIVE 멤버</a> |
            ${member.birthday.substring(0, 4)}년 출생
        </div>

        <div class="notice">
            이 문서는
            <a href="${homeURL}">ARIVE</a>의
            멤버 ${member.name}에 관한 문서입니다.
        </div>

        ${infoBox(
            member.name,
            member.english,
            member.id + ".png",
            [
                ["이름", member.name],
                ["영문명", member.english],
                ["출생",
                    `${member.birthday}<br>${member.hometown}`],
                ["신체", member.height],
                ["학력", member.school],
                ["전공", member.major],
                ["소속 그룹",
                    `<a href="${homeURL}">ARIVE</a>`],
                ["포지션", member.position],
                ["데뷔 예정", group.debut],
                ["MBTI", member.mbti],
                ["특기", member.specialty || "미정"]
            ]
        )}

        <div class="toc" id="toc"></div>

        ${section("overview", "개요", `
            <p>
                7인조 가상 보이그룹
                <a href="${homeURL}">ARIVE</a>의 멤버.
            </p>

            <p>
                그룹 내에서 ${member.position}을 담당한다.
            </p>
        `)}

        ${section("pre-debut", "데뷔 전", `
            <p>
                ${member.school} 학력과
                ${member.major} 전공 배경을 가지고 있다.
            </p>
        `)}

        <div class="clear"></div>

        ${section("position", "포지션", `
    <p>
        ARIVE에서 <strong>${member.position}</strong>
        포지션을 맡고 있다.
    </p>
        `)}

        ${section("characteristics", "특징", `
            <h3 id="personality">성격</h3>

            <p>MBTI는 ${member.mbti}이다.</p>

            <h3 id="specialty">특기</h3>

            <p>${member.specialty || "추가 예정."}</p>
        `)}

        ${section("visual", "전공/유닛 프로필사진", `

    <h3 id="personal-photo">전공 프로필</h3>

    <div class="personal-gallery">
        ${(profilePhotos[member.id]?.personal || [])
            .map(filename => photo(filename, member.name))
            .join("")}
    </div>

    <h3 id="unit-photo">유닛 프로필</h3>

    <div class="unit-gallery">
        ${(profilePhotos[member.id]?.unit || [])
            .map(filename => photo(filename, "ARIVE 유닛사진"))
            .join("")}
    </div>
        `)}

        ${member.trivia.length > 0
            ? section("trivia", "여담", `
                <ul>
                    ${member.trivia.map(item => `
                        <li>${item}</li>
                    `).join("")}
                </ul>
            `)
            : ""
        }
    `;
}


// 13. 음반 페이지

function renderAlbum() {
    return `
        <h1 class="document-title">입춘</h1>

        <div class="category">
            분류:
            <a href="${homeURL}">ARIVE</a> |
            미니 앨범 | 2027년 발매 예정 음반
        </div>

        ${infoBox(
            "입춘",
            "입춘",
            "입춘.png",
            [
                ["아티스트",
                    `<a href="${homeURL}">ARIVE</a>`],
                ["음반 유형", album.type],
                ["발매 예정일", album.release],
                ["장르", "K-pop, 국악 퓨전"],
                ["수록곡", "3곡 예정"],
                ["타이틀곡", "미정"]
            ]
        )}

        <div class="toc" id="toc"></div>

        ${section("overview", "개요", `
            <p>
                2027년 2월 4일 발매 예정인
                <a href="${homeURL}">ARIVE</a>의
                데뷔 미니앨범이다.
            </p>
        `)}

        ${section("concept", "앨범 콘셉트", `
            <p>
                봄의 시작을 의미하는 입춘을 소재로,
                새로운 출발과 청춘의 성장,
                피어나는 소년들의 이야기를 담는다.
            </p>

            <p>
                한국 전통문화의 아름다움을
                현대적인 음악과 비주얼을 통해 표현한다.
            </p>
        `)}

        <div class="clear"></div>

        ${section("tracks", "수록곡", `
            <table class="wiki-table">

                <thead>
                    <tr>
                        <th>트랙</th>
                        <th>곡명</th>
                        <th>비고</th>
                    </tr>
                </thead>

                <tbody>
                    ${album.tracks.map(track => `
                        <tr>
                            <td>${track.number}</td>
                            <td>${track.title}</td>
                            <td>${track.description}</td>
                        </tr>
                    `).join("")}
                </tbody>

            </table>
        `)}

        ${section("song", "제작 중인 곡", `
            <h3 id="bloom-me">나를 피워줘</h3>

            <p>
                거문고, 북, 장구를 활용한
                120 BPM의 청량한 국악 퓨전 댄스 팝.
            </p>

            <p>
                꽃이 피어나는 과정을 통해
                성장과 관계, 새로운 시작을 표현한 곡이다.
            </p>

            <h3 id="song-audio">음원</h3>

            ${song.audio
                ? `<audio controls preload="metadata">
                    <source
                        src="${root}${song.audio}"
                        type="audio/mpeg">
                    브라우저가 오디오 재생을 지원하지 않습니다.
                   </audio>`
                : "<p>음원 공개 예정.</p>"
            }

            <h3 id="song-lyrics">가사</h3>

            <details>
                <summary>가사 [ 펼치기 · 접기 ]</summary>

                <div class="lyrics">${song.lyrics}</div>
            </details>
        `)}

        ${section("concept-photo", "콘셉트 포토", `
            <p>콘셉트 포토 공개 예정.</p>
        `)}

        ${section("trivia", "여담", `
            <ul>
                <li>
                    앨범명은 봄의 시작을 의미하는
                    절기인 입춘에서 유래하였다.
                </li>

                <li>
                    발매 예정일 역시 입춘인
                    2월 4일로 설정되어 있다.
                </li>
            </ul>
        `)}
    `;
}


// 14. 페이지 렌더링

let content = "";
let documentTitle = "ARIVE";

if (page === "home") {

    content = renderHome();

} else if (page === "입춘") {

    content = renderAlbum();
    documentTitle = "입춘";

} else {

    const member = members.find(item => item.id === page);

    if (member) {
        content = renderMember(member);
        documentTitle = member.name;
    } else {
        content = `
            <h1>문서를 찾을 수 없습니다.</h1>
            <a href="${homeURL}">메인으로 돌아가기</a>
        `;
        documentTitle = "문서 없음";
    }
}

document.title = documentTitle + " - ARIVE WIKI";

document.getElementById("app").innerHTML = `
    ${renderNavbar()}

    <main class="layout">

        <article class="document">
            ${content}
        </article>

        ${renderSidebar()}

    </main>

    <footer>
    ARIVE WIKI © 2026<br>
    Virtual Idol Project Archive<br>

    Designed and developed by So Nahyeon<br>
    School of Computer Science and Engineering,
    Kyungpook National University<br>

    GitHub:
    <a href="https://github.com/kamiii04"
       target="_blank" rel="noopener noreferrer">
        @kamiii04
    </a><br>

    Created as part of Project 3: Making a K-pop Artist,
    for the course Understanding Korean Popular Culture.<br>

    This is an independent virtual idol project
    and is not affiliated with Namuwiki.
    </footer>

    <button class="top-button" id="top-button">
        ▲ TOP
    </button>
`;


// 15. 목차 자동 생성 및 문단 접기

function generateTOC() {

    const toc = document.getElementById("toc");

    if (!toc) return;

    let tocContent = `<div class="toc-title">목차</div>`;

    const sections = document.querySelectorAll(
        ".document > section"
    );

    sections.forEach((section, index) => {

        const heading = section.querySelector("h2");
        const title = heading.textContent;
        const number = index + 1;

        heading.innerHTML = `
            <a href="#toc" class="section-number">
                ${number}.
            </a>

            ${title}

            <button
                class="collapse-button"
                aria-expanded="true"
                aria-label="문단 접기">
                ▾
            </button>
        `;

        tocContent += `
            <a href="#${section.id}">
                ${number}. ${title}
            </a>
        `;

        section.querySelectorAll("h3").forEach(
            (subHeading, subIndex) => {

                const subTitle = subHeading.textContent;
                const subNumber = `${number}.${subIndex + 1}.`;

                if (!subHeading.id) {
                    subHeading.id =
                        `${section.id}-${subIndex + 1}`;
                }

                subHeading.innerHTML = `
                    <span class="section-number">
                        ${subNumber}
                    </span>

                    ${subTitle}
                `;

                tocContent += `
                    <a
                        class="sub"
                        href="#${subHeading.id}">
                        ${subNumber} ${subTitle}
                    </a>
                `;
            }
        );
    });

    toc.innerHTML = tocContent;
}

generateTOC();


// 문단 접기 및 펼치기

document.querySelectorAll(".collapse-button")
    .forEach(button => {

        button.addEventListener("click", () => {

            const section = button.closest("section");

            const content = section.querySelector(
                ".section-content"
            );

            content.hidden = !content.hidden;

            button.textContent =
                content.hidden ? "▸" : "▾";

            button.setAttribute(
                "aria-expanded",
                String(!content.hidden)
            );

            button.setAttribute(
                "aria-label",
                content.hidden ? "문단 펼치기" : "문단 접기"
            );
        });
    });


// 목차에서 접힌 문단으로 이동할 때 자동 펼치기

function revealSection() {

    const id = decodeURIComponent(location.hash.slice(1));

    if (!id) return;

    const target = document.getElementById(id);

    if (!target) return;

    const section = target.closest("section");

    if (!section) return;

    const content = section.querySelector(".section-content");
    const button = section.querySelector(".collapse-button");

    if (content && content.hidden) {
        content.hidden = false;
        button.textContent = "▾";
        button.setAttribute("aria-expanded", "true");
        button.setAttribute("aria-label", "문단 접기");
    }

    target.scrollIntoView();
}

window.addEventListener("hashchange", revealSection);

window.addEventListener("load", revealSection);



// 18. 맨 위로 이동

document.getElementById("top-button")
    .addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });


// 19. 이미지가 없을 경우 대체 화면 표시

document.querySelectorAll(".photo-frame img")
    .forEach(img => {

        function showPlaceholder() {

            img.hidden = true;
            img.style.display = "none";

            const placeholder = img.parentElement.querySelector(
                ".photo-placeholder"
            );

            placeholder.hidden = false;
        }

        img.addEventListener(
            "error",
            showPlaceholder,
            { once: true }
        );

        if (img.complete && img.naturalWidth === 0) {
            showPlaceholder();
        }
    });
