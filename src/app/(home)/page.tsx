import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  Gamepad2,
  GitBranch,
  Globe2,
  Layers3,
  Mail,
  MessageCircle,
  Palette,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';

const services = [
  {
    title: 'Сайт под задачу',
    price: 'от 1500 ₽',
    text: 'Одностраничник, документация, вики, блог, админка, каталог или веб-приложение. Подойдет, если нужно быстро показать проект, собрать заявки или дать людям понятный интерфейс.',
    icon: Globe2,
  },
  {
    title: 'Telegram / Discord бот',
    price: 'от 1000 ₽',
    text: 'Бот для заявок, ролей, уведомлений, статусов сервера, выдачи доступа, модерации или интеграции с вашим сервисом.',
    icon: Bot,
  },
  {
    title: 'Приложение или сервис',
    price: 'по задаче',
    text: 'API, backend, утилита, парсер, TUI/CLI-инструмент, внутренний сервис для команды или отдельное приложение.',
    icon: Code2,
  },
  {
    title: 'Сервер и инфраструктура',
    price: 'по задаче',
    text: 'VPS, Docker, домен, HTTPS, reverse proxy, Git-сервер, вики, VPN, хранилище, мониторинг и базовая поддержка запуска.',
    icon: Server,
  },
  {
    title: 'Оформление и графика',
    price: 'от 500 ₽',
    text: 'Превью, инфографика, простая обработка фото, оформление страницы, канала или материалов проекта.',
    icon: Palette,
  },
];

const simpleSteps = [
  'Вы описываете идею человеческими словами.',
  'Я задаю уточняющие вопросы и предлагаю понятный вариант реализации.',
  'После согласования делаю, запускаю и объясняю, как этим пользоваться.',
];

const stack = [
  'C#',
  'C++',
  'Python',
  'Go',
  'Rust',
  'Java',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Nuxt',
  'Docker',
  'Linux',
  'SS14',
];

const githubProjects = [
  {
    name: 'qruster',
    href: 'https://github.com/cryals/qruster',
    tag: 'Rust',
    text: 'Rust-приложение. Показывает, что могу работать не только с вебом, но и с быстрыми отдельными сервисами.',
  },
  {
    name: 'tts-gui',
    href: 'https://github.com/cryals/tts-gui',
    tag: 'TypeScript',
    text: 'GUI для TTS-задач: интерфейс, интеграции и работа с пользовательским сценарием.',
  },
  {
    name: 'fdbsqlite',
    href: 'https://github.com/cryals/fdbsqlite',
    tag: 'C',
    text: 'Кроссплатформенная консольная утилита для SQLite с TUI/CLI-подходом: просмотр, редактирование и работа с базами.',
  },
  {
    name: 'ss14-status-bot / ss14-playtime-bot',
    href: 'https://github.com/cryals?tab=repositories&q=ss14&type=&language=&sort=',
    tag: 'JS / Python',
    text: 'Боты и инструменты вокруг Space Station 14: статусы, playtime, интеграции с игровым сообществом.',
  },
  {
    name: 'linux-base',
    href: 'https://github.com/cryals/linux-base',
    tag: 'Docs',
    text: 'База знаний по GNU/Linux. Подходит как пример документации, которую можно развивать для проекта или команды.',
  },
  {
    name: 'open-space',
    href: 'https://github.com/ss14-art/open-space',
    tag: 'C# / Game',
    text: 'Игровой проект на C# вокруг Space Station 14. Пример работы с крупной кодовой базой, контентом и серверной экосистемой.',
  },
];

const launched = [
  {
    title: 'Инфраструктура',
    icon: Server,
    items: ['VPN: OpenVPN, VLESS Reality, Hysteria', 'Matrix Server', 'PhotoPrism', 'File / Sound / Film Storage', 'Docker-сервисы'],
  },
  {
    title: 'Вики и документация',
    icon: Layers3,
    items: ['Wiki.js', 'MediaWiki', 'VitePress', 'Fumadocs', 'Weblate'],
  },
  {
    title: 'Игровые проекты',
    icon: Gamepad2,
    items: ['Space Station 14 сервер', 'SS14.CDN', 'SS14.Admin', 'Minecraft Server', 'SS14-боты'],
  },
  {
    title: 'Разработка',
    icon: Database,
    items: ['Next.js app', 'Nuxt app', 'React app', 'Rust app', 'Java app', 'Python app'],
  },
];

const publicExamples = [
  { name: 'Wiki.js', href: 'https://wiki.ss14.art/', text: 'публичная вики' },
  { name: 'MediaWiki', href: 'https://mornhaven.ss14.art/', text: 'энциклопедия/лор' },
  { name: 'Rust app', href: 'http://qruster.stopco.ru/', text: 'публичный пример приложения' },
  { name: 'Open Space', href: 'https://github.com/ss14-art/open-space', text: 'игра на C# / SS14' },
  { name: 'GitHub', href: 'https://github.com/cryals', text: '46 публичных репозиториев' },
];

const contacts = [
  { title: 'Telegram', value: 't.me/cryalsss', href: 'https://t.me/cryalsss', icon: MessageCircle },
  { title: 'Email', value: 'als@stopco.ru', href: 'mailto:als@stopco.ru', icon: Mail },
  { title: 'GitHub', value: 'github.com/cryals', href: 'https://github.com/cryals', icon: GitBranch },
  { title: 'Канал', value: 't.me/stopco_ru', href: 'https://t.me/stopco_ru', icon: Sparkles },
];

export default function HomePage() {
  return (
    <main className="flex-1">
      <section className="border-b bg-fd-muted/20">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1.08fr_0.92fr] md:items-center md:py-16">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-md border bg-fd-background px-3 py-1 text-sm text-fd-muted-foreground">
              <ShieldCheck className="size-4" />
              AL-S · администратор и разработчик
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-normal md:text-6xl">
              IT инфраструктура
            </h1>
            <p className="mt-5 max-w-2xl text-base text-fd-muted-foreground md:text-lg">
              Подниму приложения, ботов, сайты, вики, серверы, хранилища и другие
              сервисы для вашего проекта. Вы приходите с задачей, я разбираюсь в
              технической части, запускаю решение и объясняю, как им пользоваться.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground"
              >
                Обсудить задачу
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center rounded-md border bg-fd-background px-4 py-2 text-sm font-medium"
              >
                Посмотреть услуги
              </Link>
            </div>
          </div>

          <div className="rounded-lg border bg-fd-card p-5 shadow-sm">
            <h2 className="text-xl font-semibold">Коротко</h2>
            <p className="mt-3 text-fd-muted-foreground">
              Я не продаю “волшебную кнопку”. Я разбираю задачу, выбираю нормальный
              способ реализации и собираю решение: код, сервер, домен, бота,
              документацию или все вместе.
            </p>
            <div className="mt-5 grid gap-3">
              {simpleSteps.map((step, index) => (
                <div key={step} className="flex gap-3 rounded-md border bg-fd-background p-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-fd-muted text-sm font-medium">
                    {index + 1}
                  </span>
                  <p className="text-sm text-fd-muted-foreground">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-12 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-semibold">Обо мне</h2>
            <p className="mt-3 text-fd-muted-foreground">
              Я занимаюсь администрированием и разработкой: поднимаю сервисы,
              пишу приложения, делаю ботов, работаю с игровыми проектами и
              open-source инфраструктурой.
            </p>
          </div>
          <div className="space-y-4 text-fd-muted-foreground">
            <p>
              Ко мне можно прийти без готового технического задания. Достаточно
              объяснить, что вы хотите получить: “нужен бот для заявок”, “хочу
              свою вики”, “надо поднять сервер”, “есть Docker-образ, но я не
              понимаю, как его запустить”. Я переведу это в понятный план работ:
              что делаем, на чем запускаем, какие доступы нужны, где могут быть
              ограничения и сколько примерно это займет.
            </p>
            <p>
              Работаю с C#, C++, Python, Go, Rust, Java, JavaScript, TypeScript,
              React, Next.js, Nuxt, Docker и Linux. Если технология не из списка,
              все равно можно спросить: перед заказом я честно скажу, смогу ли
              реализовать задачу.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="border-b">
        <div className="mx-auto w-full max-w-6xl px-5 py-12">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold">Что можно заказать</h2>
            <p className="mt-3 text-fd-muted-foreground">
              Блок для тех, кто не обязан знать названия фреймворков. Выберите то,
              что похоже на вашу задачу.
            </p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className="rounded-lg border bg-fd-card p-5">
                  <div className="flex items-start justify-between gap-4">
                    <Icon className="size-5 text-fd-muted-foreground" />
                    <span className="rounded-md border bg-fd-background px-2.5 py-1 text-sm font-medium">
                      {service.price}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-fd-muted-foreground">
                    {service.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b bg-fd-muted/20">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 py-12 md:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg border bg-fd-card p-5">
            <Wrench className="size-5 text-fd-muted-foreground" />
            <h2 className="mt-4 text-2xl font-semibold">Перед заказом</h2>
            <p className="mt-3 text-fd-muted-foreground">
              Я всегда уточняю задачу до старта. Это нужно не для бюрократии, а
              чтобы не сделать “почти то”. Иногда клиенту нужен не сайт, а бот.
              Иногда не приложение, а готовый сервис в Docker. Иногда дешевле
              поднять существующее решение, чем писать с нуля.
            </p>
          </div>
          <div className="rounded-lg border bg-fd-card p-5">
            <h2 className="text-2xl font-semibold">Стек и направления</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {stack.map((item) => (
                <span key={item} className="rounded-md border bg-fd-background px-2.5 py-1 text-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="border-b">
        <div className="mx-auto w-full max-w-6xl px-5 py-12">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold">Что я уже поднимал</h2>
            <p className="mt-3 text-fd-muted-foreground">
              Тут не просто список технологий. Это ориентиры: если ваш проект похож
              на один из пунктов, скорее всего, я смогу помочь.
            </p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {launched.map((group) => {
              const Icon = group.icon;
              return (
                <article key={group.title} className="rounded-lg border bg-fd-card p-5">
                  <div className="flex items-center gap-3">
                    <Icon className="size-5 text-fd-muted-foreground" />
                    <h3 className="text-xl font-semibold">{group.title}</h3>
                  </div>
                  <ul className="mt-4 grid gap-2 text-sm text-fd-muted-foreground">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b">
        <div className="mx-auto w-full max-w-6xl px-5 py-12">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold">Кейсы из GitHub</h2>
            <p className="mt-3 text-fd-muted-foreground">
              На GitHub у меня много рофлов и мини pet-проектов, поэтому ниже не
              “идеальная витрина”, а нормальные примеры по направлениям: боты,
              утилиты, Rust, TypeScript, C, документация и проекты вокруг SS14.
            </p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {githubProjects.map((project) => (
              <Link key={project.name} href={project.href} className="rounded-lg border bg-fd-card p-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-semibold">{project.name}</h3>
                  <span className="rounded-md border bg-fd-background px-2 py-0.5 text-xs text-fd-muted-foreground">
                    {project.tag}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-fd-muted-foreground">{project.text}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                  Открыть
                  <ExternalLink className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b bg-fd-muted/20">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 py-12 md:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className="text-3xl font-semibold">Публичные примеры</h2>
            <p className="mt-3 text-fd-muted-foreground">
              Часть работ закрыта или доступна только скриншотами, но эти ссылки
              можно посмотреть сразу.
            </p>
          </div>
          <div className="grid gap-3">
            {publicExamples.map((example) => (
              <Link
                key={example.href}
                href={example.href}
                className="grid gap-1 rounded-lg border bg-fd-card p-4 font-medium md:grid-cols-[1fr_auto] md:items-center"
              >
                <span>{example.name}</span>
                <span className="inline-flex items-center gap-2 text-sm text-fd-muted-foreground">
                  {example.text}
                  <ExternalLink className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-b">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-12 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <div>
            <h2 className="text-3xl font-semibold">Как начать</h2>
            <p className="mt-3 text-fd-muted-foreground">
              Напишите в Telegram: что нужно сделать, для кого это, есть ли домен,
              сервер, макеты, примеры или уже готовый код. Если ничего этого нет,
              тоже нормально: начнем с описания идеи.
            </p>
          </div>
          <div className="grid gap-3">
            {contacts.map((contact) => {
              const Icon = contact.icon;
              return (
                <Link
                  key={contact.title}
                  href={contact.href}
                  className="flex items-center justify-between gap-4 rounded-lg border bg-fd-card p-4 font-medium"
                >
                  <span className="inline-flex items-center gap-3">
                    <Icon className="size-5 text-fd-muted-foreground" />
                    {contact.title}
                  </span>
                  <span className="text-right text-sm text-fd-muted-foreground">
                    {contact.value}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="bg-fd-muted/30">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold">AL-S</p>
            <p className="mt-1 text-sm text-fd-muted-foreground">
              Разработка, серверы, боты, вики, инфраструктура.
            </p>
          </div>
          <nav className="flex flex-wrap gap-4 text-sm text-fd-muted-foreground">
            <Link href="#services">Услуги</Link>
            <Link href="#experience">Опыт</Link>
            <Link href="https://github.com/cryals">GitHub</Link>
            <Link href="https://t.me/cryalsss">Telegram</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
