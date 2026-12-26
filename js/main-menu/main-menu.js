/* «В ГЛАВНОЕ МЕНЮ» — один образец во всех приложениях: GSL, «Квант», GoldenFit (владелец 19.12.2026: «везде по
   одному образцу… под фотографией и номером кабинета — кнопка, которая возвращает в главное меню»).
   «Имя • № N» и под ними золотая строка «← В главное меню» с мягкой подсветкой; нажатие — главный кабинет игры уже
   вошедшим: одноразовый пропуск (POST /api/game/pass) кабинет меняет на свой вход (игра: web/cabinet/from-app/).
   Пропуска нет (кабинет не связан с игрой, нет сети) — кабинет как есть. README.md рядом. */
const GF_MAIN_CABINET = 'https://game.coreviaflow.com/cabinet/';

const GFMainMenu = {
  async go(e) {
    if (e) e.preventDefault();
    const link = e && e.currentTarget;
    if (link) {
      link.classList.add('is-going'); // подсветка держится, пока берём пропуск; вернулись «назад» — гаснет
      addEventListener('pageshow', () => link.classList.remove('is-going'), { once: true });
    }
    let code = null;
    try { code = ((await gfAccount.request('/api/game/pass', {})) || {}).code || null; } catch (err) { /* без пропуска */ }
    location.href = code ? `${GF_MAIN_CABINET}#pass=${encodeURIComponent(code)}` : GF_MAIN_CABINET;
  },

  /** Строка «← В главное меню». */
  line(label) {
    return gfEl('span', { class: 'main-who__go' },
      gfEl('span', { class: 'main-who__arrow', 'aria-hidden': 'true', text: '←' }),
      gfEl('span', { text: label }));
  },

  /** Экран без меню (вход, закрытый доступ): выход — отдельной строкой. */
  exit(label) {
    return gfEl('a', { class: 'main-who main-exit', href: GF_MAIN_CABINET, onclick: (e) => this.go(e) }, this.line(label));
  },

  /** «Имя • № N» / «← В главное меню» — ссылка целиком. */
  who(name, no, label) {
    return gfEl('a', { class: 'main-who', href: GF_MAIN_CABINET, 'aria-label': label, onclick: (e) => this.go(e) },
      gfEl('span', { class: 'main-who__text' },
        gfEl('span', { class: 'main-who__line' },
          gfEl('span', { class: 'main-who__name', text: name }),
          no ? gfEl('span', { class: 'main-who__no', text: `• № ${no}` }) : null),
        this.line(label)));
  }
};
