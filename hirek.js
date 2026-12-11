
/* =========================================
   ODDITYSPACESHIP NEWS DATABASE
========================================= */

const news = [

    {
        title: "WELCOME TO ODDITYSPACESHIP",

        date: "2026.12.11",

        category: "STUDIO NEWS",

        image: "assets/images/oddity-news.jpg",

        description: `
            Megnyitotta kapuit az OdditySpaceship,
            egy független filmstúdió, amely a különös,
            bizarr és szokatlan történeteknek ad otthont.
        `
    },

    {
        title: "THE HANGMAN IS COMING",

        date: "2026.12.11",

        category: "PROJECT UPDATE",

        image: "assets/images/HangmanReference.png",

        description: `
            Ismerjétek meg Hóhért, vagyis Noah Barnes-t!
            A karakter saját története egy sötét,
            természetfeletti univerzumban játszódik.
        `
    },

    {
        title: "A NEW FOREST IS WAITING",

        date: "2026.12.11",

        category: "COLLABORATION",

        image: "assets/images/kernunosz.png",

        description: `
            A The Guardian of Forest a Horror Haverok
            YouTube-csatornával közös projektünk.
            Egy erdei slasher történet van készülőben.
        `
    }

];


/* =========================================
   DISPLAY NEWS
========================================= */

const newsContainer = document.getElementById("news-container");

if (newsContainer) {

    newsContainer.innerHTML = news.map((item, index) => `

        <article class="news-card">

            <div class="news-image">

                <img
                    src="${item.image}"
                    alt="${item.title}"
                    onerror="this.style.display='none'"
                >

                <span class="news-number">
                    NEWS ${String(index + 1).padStart(3, "0")}
                </span>

            </div>

            <div class="news-content">

                <div class="news-meta">
                    <span>${item.category}</span>
                    <span>${item.date}</span>
                </div>

                <h3>${item.title}</h3>

                <p>${item.description}</p>

            </div>

        </article>

    `).join("");

}
