const BASE_URL="https://strapi.kitek-pg.ru"
const API_URL = `${BASE_URL}/api/painting-eis?populate=*`
const API_TOKEN = '89cf2e9f7f6f2cbd37b0883c4ad1d09bdd086cd42e14c6bbec3dccec6eb4cff8659aa8dd927124e06210b826863e3184d6fcb7405e0d95363ea5d7399174ba68399a4f024d9dcaa87ef5342706638ad3a326d4bc350d0633991b5d0237468925ac69ad3f8d294a085c44a4dac3e8b7630d8c6d0705ce89ddafcb262e582be33f'

const statusEl = document.querySelector("#status") 
const cardsEL  = document.querySelector("#cards")

function createCard(item) {
    
    const { title, author, painting, creationYear, genre, techique } = item
    return `<article class="card">
                    <img
                        class="card__image"
                        src="https://via.placeholder.com/300x200"
                        alt="Название" />
                    <div class="card__body">
                        <h2 class="card__title">${title}</h2>
                        <p class="card__text">Дата написания:${creationYear}.getFullYear()</p>
                        <p class="card__text">Жанр: ${genre ?? 'Отсуствует'}</p>
                        <p class="card__text">Техника: ${techique ?? 'Отсуствует' }</p>
                        <div class="card__footer">
                            <span class="card__price">1200 ₽</span>
                            <span class="badge badge--yes">В наличии</span>
                        </div>
                    </div>
                </article>`
}


async function loadPainting() {
try {

    statusEl.textContent='Загрузка...'

    const res = await fetch(API_URL, {
        headers: {
            Authorization: `Bearer ${API_TOKEN}`
        }
    })
    if (!res.ok) {
        throw new Error(`Ошибка запроса: ${res.status}`)

    }
    const data = await res.json()
    console.log(data)
    cardsEL.innerHTML = data.data.map(createCard).join('')
    statusEl.textContent=""
    } catch (error) {
        console.error(error)
        statusEl.textContent=`Не удалось загрузить данные: ${error.message}`
        statusEl.classList.add(`status--error`)
    }
}
loadPainting()