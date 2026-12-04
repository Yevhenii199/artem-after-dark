import { experience, metrics, skillGroups } from './portfolio';

export type Lang = 'en' | 'uk';
export const languages: { id: Lang; label: string; name: string }[] = [
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'uk', label: 'UA', name: 'Українська' },
];

const en = {
  nav: { impact: 'Impact & Fit', experience: 'Experience', skills: 'Skills', match: 'Job Match', contact: 'Contact' },
  role: '/ iOS Engineer', heroRole: '— Senior iOS Engineer', backToTopAria: 'Artem Shyianov, back to top',
  heroTitle: ['Building resilient,', 'high-growth', ' iOS &', 'macOS applications.'],
  heroSummary: '11+ years of production engineering across high-load consumer platforms, food delivery, fintech, health, and media. From the first architectural decision to the next App Store release — I own the journey.',
  talk: 'Let’s talk', downloadCv: 'Download CV', explore: 'Explore technical fit', location: 'Warsaw, Poland', remote: 'Remote only',
  caption: 'BUILT FOR THE APPLE ECOSYSTEM', heroAlt: 'Sculptural Swift bird in a translucent glass app icon',
  copyEmail: 'Copy email', emailCopied: 'Email copied', copiedStatus: 'Email address copied to clipboard', copyFailed: 'Copy unavailable. Please use the send email link.',
  sendEmail: 'Send email', openNav: 'Open navigation', closeNav: 'Close navigation', language: 'Language',
  impact: { label: 'IMPACT & FIT', title: 'The right engineer. Real impact.', subtitle: 'Deep Apple platform expertise, a product mindset, and ownership beyond the code.',
    cards: [
      { title: 'Senior / Staff-track iOS Engineer', text: '11+ years of hands-on engineering. End-to-end feature ownership, thoughtful technical decisions, and mentorship that elevates the team.', tag: 'REMOTE · FULL OWNERSHIP' },
      { title: 'Architecture & modernization', text: 'UIKit to SwiftUI. Objective-C to Swift. Modular Swift Packages, clean boundaries, and pragmatic migrations without disrupting production.', tag: 'EVOLVE, DON’T JUST REWRITE' },
      { title: 'Growth, monetization & reliability', text: 'StoreKit, RevenueCat, and Superwall. Experimentation infrastructure, observable systems, and reliable releases that move product metrics.', tag: 'PRODUCT-MINDED ENGINEERING' },
    ],
    nda: 'Specific client implementations are covered under NDA. Technical capabilities, architectures, and outcomes are summarized transparently.' },
  experience: { label: 'ENGINEERING EXPERIENCE', title: 'A track record of moving things forward.', subtitle: 'Production experience. Real ownership. Outcomes that stand on their own.', current: 'CURRENT ROLE', more: (n: number) => `Show ${n} earlier roles`, less: 'Show fewer roles' },
  skills: { label: 'TECHNICAL TOOLKIT', title: 'Depth where it matters. Breadth where it helps.', subtitle: 'Modern frameworks, proven patterns, and the tools to ship with confidence.', all: 'All skills', filterAria: 'Filter skills by category', search: 'Search skills', placeholder: 'Find a skill…', none: (q: string) => `No skills match “${q}”.`, clear: 'Clear filters' },
  match: { label: 'RECRUITER TOOL', title: 'Paste a role. See the fit.', subtitle: 'Paste a job description and AI highlights the most relevant experience from this portfolio.',
    aria: 'Job description', placeholder: 'Paste a job description here…', run: 'Highlight relevant experience', running: 'Analyzing…', note: 'AI-generated from portfolio content only. Verify details in conversation.', fit: 'estimated fit', matched: 'MATCHED SKILLS', gaps: 'NOT EVIDENCED IN PORTFOLIO', failed: 'Something went wrong.' },
  background: { label: 'BEYOND THE CODE', title: 'A solid foundation. A global perspective.', aria: 'Background and languages', education: 'EDUCATION', degree: 'Master’s Degree in Automated Systems Software', university: ['National University of Shipbuilding', 'named after Admiral Makarov'], languages: 'LANGUAGES', english: 'English', englishLevel: 'B2 · Upper-Intermediate', ukrainian: 'Ukrainian', native: 'Native' },
  contact: { badge: 'REMOTE SENIOR iOS ROLES', title: ['Let’s build something', 'that holds up.'], text: ['Looking for an engineer who owns the outcome?', 'I’d love to hear about your team and the challenges ahead.'] },
  footer: { location: 'Warsaw, Poland · Working remotely', top: 'Back to top' },
  blog: { latest: 'Latest Posts', all: 'All Posts', seeAll: 'See all posts', back: 'Back to posts', home: 'Portfolio', nav: 'Blog', published: 'Published on', rss: 'RSS feed', copy: 'Copy', copied: 'Copied', copyFailed: 'Copy failed — try again', empty: 'No published posts yet.', missing: 'Post not found', missingText: 'This article is unavailable or has not been published.', error: 'Unable to load this page', retry: 'Try again' },
};

export type Dictionary = typeof en;

const uk: Dictionary = {
  nav: { impact: 'Цінність', experience: 'Досвід', skills: 'Навички', match: 'Підбір вакансії', contact: 'Контакти' },
  role: '/ iOS-інженер', heroRole: '— Senior iOS-інженер', backToTopAria: 'Артем Шиянов, на початок сторінки',
  heroTitle: ['Створюю надійні', 'швидкозростаючі', ' застосунки', 'для iOS і macOS.'],
  heroSummary: 'Понад 11 років продакшн-розробки: високонавантажені споживчі платформи, доставка їжі, фінтех, здоров’я та медіа. Від першого архітектурного рішення до наступного релізу в App Store — я відповідаю за весь шлях.',
  talk: 'Зв’язатися', downloadCv: 'Завантажити CV', explore: 'Переглянути досвід', location: 'Варшава, Польща', remote: 'Лише віддалено',
  caption: 'СТВОРЕНО ДЛЯ ЕКОСИСТЕМИ APPLE', heroAlt: 'Скульптурний птах Swift у напівпрозорій скляній іконці застосунку',
  copyEmail: 'Скопіювати email', emailCopied: 'Email скопійовано', copiedStatus: 'Адресу скопійовано в буфер обміну', copyFailed: 'Не вдалося скопіювати. Скористайтеся посиланням для листа.',
  sendEmail: 'Написати листа', openNav: 'Відкрити меню', closeNav: 'Закрити меню', language: 'Мова',
  impact: { label: 'ЦІННІСТЬ', title: 'Правильний інженер. Реальний результат.', subtitle: 'Глибока експертиза в платформах Apple, продуктове мислення й відповідальність, що виходить за межі коду.',
    cards: [
      { title: 'Senior / Staff iOS-інженер', text: 'Понад 11 років практичної розробки. Повна відповідальність за функціональність, виважені технічні рішення та менторство, яке підсилює команду.', tag: 'ВІДДАЛЕНО · ПОВНА ВІДПОВІДАЛЬНІСТЬ' },
      { title: 'Архітектура й модернізація', text: 'З UIKit на SwiftUI. З Objective-C на Swift. Модульні Swift Packages, чіткі межі та прагматичні міграції без шкоди для продакшну.', tag: 'РОЗВИВАТИ, А НЕ ЛИШЕ ПЕРЕПИСУВАТИ' },
      { title: 'Зростання, монетизація й надійність', text: 'StoreKit, RevenueCat і Superwall. Інфраструктура експериментів, системи моніторингу та стабільні релізи, що покращують продуктові метрики.', tag: 'ПРОДУКТОВЕ МИСЛЕННЯ' },
    ],
    nda: 'Конкретні клієнтські рішення захищені NDA. Технічні можливості, архітектура й результати описані відкрито.' },
  experience: { label: 'ІНЖЕНЕРНИЙ ДОСВІД', title: 'Історія руху вперед.', subtitle: 'Продакшн-досвід. Реальна відповідальність. Результати, що говорять самі за себе.', current: 'ПОТОЧНА РОЛЬ', more: (n: number) => `Показати ще ${n} попередні ролі`, less: 'Згорнути' },
  skills: { label: 'ТЕХНІЧНИЙ ІНСТРУМЕНТАРІЙ', title: 'Глибина там, де важливо. Широта там, де допомагає.', subtitle: 'Сучасні фреймворки, перевірені підходи та інструменти для впевнених релізів.', all: 'Усі навички', filterAria: 'Фільтр навичок за категорією', search: 'Пошук навичок', placeholder: 'Знайти навичку…', none: (q: string) => `Немає навичок за запитом «${q}».`, clear: 'Скинути фільтри' },
  match: { label: 'ІНСТРУМЕНТ ДЛЯ РЕКРУТЕРІВ', title: 'Вставте вакансію. Побачте відповідність.', subtitle: 'Вставте опис вакансії, і ШІ виділить найрелевантніший досвід із цього портфоліо.',
    aria: 'Опис вакансії', placeholder: 'Вставте сюди опис вакансії…', run: 'Виділити релевантний досвід', running: 'Аналізую…', note: 'Згенеровано ШІ лише на основі портфоліо. Уточнюйте деталі під час розмови.', fit: 'орієнтовна відповідність', matched: 'ЗБІГ НАВИЧОК', gaps: 'НЕ ПІДТВЕРДЖЕНО В ПОРТФОЛІО', failed: 'Щось пішло не так.' },
  background: { label: 'ПОЗА КОДОМ', title: 'Міцна основа. Глобальний погляд.', aria: 'Освіта та мови', education: 'ОСВІТА', degree: 'Магістр, програмне забезпечення автоматизованих систем', university: ['Національний університет кораблебудування', 'імені адмірала Макарова'], languages: 'МОВИ', english: 'Англійська', englishLevel: 'B2 · Upper-Intermediate', ukrainian: 'Українська', native: 'Рідна' },
  contact: { badge: 'ВІДДАЛЕНІ SENIOR iOS-РОЛІ', title: ['Створімо щось', 'надійне.'], text: ['Шукаєте інженера, який відповідає за результат?', 'Буду радий дізнатися про вашу команду та виклики попереду.'] },
  footer: { location: 'Варшава, Польща · Працюю віддалено', top: 'На початок' },
  blog: { latest: 'Останні статті', all: 'Усі статті', seeAll: 'Переглянути всі статті', back: 'До списку статей', home: 'Портфоліо', nav: 'Блог', published: 'Опубліковано', rss: 'RSS-стрічка', copy: 'Копіювати', copied: 'Скопійовано', copyFailed: 'Не вдалося — спробуйте ще раз', empty: 'Опублікованих статей ще немає.', missing: 'Статтю не знайдено', missingText: 'Ця стаття недоступна або ще не опублікована.', error: 'Не вдалося завантажити сторінку', retry: 'Спробувати ще раз' },
};

const ukMetrics = [
  { unit: 'років', label: 'Продакшн-розробки для iOS і macOS', detail: 'Від архітектури до App Store' },
  { unit: '%', label: 'Користувачів без збоїв у продакшні', detail: 'Надійність без компромісів' },
  { unit: '%', label: 'Кодової бази UIKit перенесено на SwiftUI', detail: 'Swift Concurrency і Combine' },
  { unit: '%', label: 'Покриття модульними тестами', detail: 'Разом з E2E та UI-тестами' },
];

const ukExperience = [
  { date: 'Жов 2025 — дотепер', title: 'Senior iOS-інженер', domain: 'Споживчі медіа, смарт-утиліти та AI-обробка зображень', summary: 'Модернізація платформи. Повна відповідальність за реліз.',
    points: ['Переніс ~80% кодової бази UIKit на SwiftUI зі Swift Concurrency і Combine; впровадив сучасне оформлення інтерфейсу та розширення застосунку.', 'Побудував інфраструктуру підписок і пейволів, A/B-тестування, feature flags, продуктову аналітику та монетизацію через AdMob.', 'Підтримував 99,98% сесій без збоїв. Інтегрував керування пристроями в локальній мережі та конвеєри обробки зображень / ШІ; відповідав за доставку до релізу в App Store.'] },
  { date: 'Сер 2018 — Січ 2025', title: 'Senior iOS-інженер', domain: 'Високонавантажений маркетплейс, пошук і рекомендації', summary: 'Мільйони користувачів. Вимірювана якість інженерії.',
    points: ['Очолював iOS-розробку пошуку, рекомендацій і програми лояльності. Створив складну фільтрацію, кешування та синхронізацію великих обсягів даних; розвивав спільні core SDK і модульну архітектуру.', 'Інтегрував SwiftUI в UIKit і переніс модулі з Objective-C на Swift. Покращив доступність: VoiceOver, Dynamic Type, світлу й темну теми.', 'Досяг 73% покриття модульними тестами з E2E та UI-наборами. Налаштував алерти й SLO в Datadog / New Relic, був ментором для інженерів.'] },
  { date: 'Бер 2017 — Сер 2018', title: 'Senior iOS-розробник', domain: 'Фінансовий контент у реальному часі та рекламні SDK', summary: 'Надійний контент у реальному часі. Плавне читання з високим FPS.',
    points: ['Рефакторив легасі-код, підвищив надійність push-сповіщень, створив спільний шар інтеграції кількох рекламних SDK і плавний перегляд статей із високим FPS.', 'Керував Fastlane і CI-конвеєрами в GitLab, Jenkins та Apple Cloud. Проводив технічні співбесіди й менторив розробників.'] },
  { date: 'Лип 2015 — Бер 2017', title: 'Lead iOS-розробник', domain: 'Багаторазові платформи, SDK та студійна розробка', summary: 'Надійні основи. Сильніші інженерні команди.',
    points: ['Спроєктував багаторазові white-label основи застосунків і SDK для push-сповіщень та реклами.', 'Писав технічні специфікації й документацію, перевів верстку з фреймів на Auto Layout, налагодив процеси команди та менторив розробників.'] },
  { date: 'Тра 2013 — Лип 2015', title: 'Senior iOS-розробник', domain: 'Застосунки для здоров’я та фінансів', summary: 'Перетворення складних даних на зрозумілий продукт.',
    points: ['Покращив кешування й архітектурні підходи; створив інтерактивні візуалізації даних і фінансові / утилітарні сценарії.', 'Разом із продуктовим дизайном і керівництвом ухвалював прагматичні технічні компроміси.'] },
  { date: 'Січ 2011 — Тра 2013', title: 'Middle / Senior iOS-розробник', domain: 'Перші роки продакшн-розробки', summary: 'Продакшн-застосунки з нуля.',
    points: ['Створював продакшн iOS-застосунки для роботи з даними, реального часу та графіки / медіа на Objective-C, Core Data, з реактивними й конкурентними підходами та ранніми SDK-інструментами.'] },
];

const ukSkillGroups: Record<string, { title: string; short: string }> = {
  apple: { title: 'Мови та фреймворки Apple', short: 'Екосистема Apple' },
  architecture: { title: 'Архітектура та патерни', short: 'Архітектура' },
  growth: { title: 'Монетизація, зростання та аналітика', short: 'Зростання й надійність' },
  delivery: { title: 'Мережа, інструменти та CI/CD', short: 'Інструменти й доставка' },
};

export function getDictionary(lang: Lang): Dictionary { return lang === 'uk' ? uk : en; }

export function localizedMetrics(lang: Lang) {
  return metrics.map((m, i) => (lang === 'uk' ? { ...m, ...ukMetrics[i] } : m));
}

export function localizedExperience(lang: Lang) {
  return experience.map((job, i) => (lang === 'uk' ? { ...job, ...ukExperience[i] } : job));
}

export function localizeGroup<T extends { id: string; title: string; short: string }>(group: T, lang: Lang): T {
  return lang === 'uk' && ukSkillGroups[group.id] ? { ...group, ...ukSkillGroups[group.id] } : group;
}

export { skillGroups };
export const __translationsForTests = { ukMetrics, ukExperience, ukSkillGroups };
