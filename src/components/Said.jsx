import {
    Headphones,
    PlayCircle,
    Box,
    Store,
    Settings,
    Truck,
} from "lucide-react";

// Rasmlarni o'zingiznikiga almashtiring
const HERO_IMG = "/images/treadmill.jpg";
const FORM_BG_IMG = "/images/gym-terrace.jpg";

const services = [
    {
        icon: Headphones,
        title: "Консалтинг",
        text: "Поможем в разработке концепции клуба, аналитике рынка и расчёте финансовых показателей.",
    },
    {
        icon: PlayCircle,
        title: "Монтаж и сервисное обслуживание",
        text: "Монтаж и сервис любой сложности. Гарантийное и послегарантийное обслуживание.",
    },
    {
        icon: Box,
        title: "Подбор оборудования и 3D проект",
        text: "Подберём оборудование для вашего зала и покажем, как будет выглядеть будущий проект.",
    },
    {
        icon: Store,
        title: "Фирменный шоу-рум",
        text: "Приглашаем увидеть и опробовать тренажёры в нашем шоу-руме.",
    },
    {
        icon: Settings,
        title: "Поставка запчастей",
        text: "Поставка оригинальных запчастей и расходных материалов для тренажёров.",
    },
    {
        icon: Truck,
        title: "Доставка по всему Узбекистану",
        text: "Доставим оборудование в любой регион страны.",
    },
];

function ServicesBlock() {
    return (
        <section className="grid lg:grid-cols-2">
            <div className="bg-slate-100 px-6 py-14 md:px-12">
                <h2 className="mb-10 max-w-sm text-2xl font-bold uppercase leading-tight text-sky-500">
                    Мы предлагаем полный комплекс услуг
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                    {services.map(({ icon: Icon, title, text }) => (
                        <article
                            key={title}
                            className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
                        >
                            <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-sky-100 text-sky-500">
                                <Icon className="h-5 w-5" strokeWidth={1.75} />
                            </span>
                            <h3 className="mb-2 text-xs font-bold uppercase text-slate-800">
                                {title}
                            </h3>
                            <p className="text-xs leading-relaxed text-slate-500">{text}</p>
                        </article>
                    ))}
                </div>
            </div>

            <div className=" bg-slate-300">
                <img
                    src={HERO_IMG}
                    alt="Беговая дорожка TRUE"
                    className="h-full w-full object-cover"
                />
            </div>
        </section>
    );
}

function LeadFormBlock() {
    const handleSubmit = (e) => {
        e.preventDefault();
        // TODO: yuborish logikasi
    };

    return (
        <section
            className="flex  items-center justify-center bg-slate-400 bg-cover bg-center px-4 py-16"
            style={{ backgroundImage: `url(${FORM_BG_IMG})` }}
        >
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-sm rounded-2xl bg-white p-7 shadow-xl"
            >
                <h3 className="mb-2 text-sm font-bold uppercase leading-snug text-slate-900">
                    Получите эксклюзивное предложение на тренажёры TRUE Fitness
                </h3>
                <p className="mb-5 text-xs text-slate-500">
                    Вы будете первыми получать новости и специальные предложения.
                </p>

                <input
                    type="text"
                    placeholder="Имя"
                    className="mb-3 w-full rounded-lg bg-slate-100 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-sky-500"
                />
                <input
                    type="email"
                    placeholder="Email"
                    className="mb-3 w-full rounded-lg bg-slate-100 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-sky-500"
                />
                <div className="mb-4 flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2.5 text-sm focus-within:ring-2 focus-within:ring-sky-500">
                    <span className="font-semibold">+998</span>
                    <input
                        type="tel"
                        placeholder="(XX) XXX-XX-XX"
                        className="w-full bg-transparent outline-none"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full rounded-lg bg-sky-500 py-3 text-sm font-bold uppercase text-white transition hover:bg-sky-600"
                >
                    Отправить
                </button>

                <p className="mt-3 text-[11px] leading-snug text-slate-400">
                    Нажимая на кнопку, вы даёте согласие на обработку персональных данных.
                </p>
            </form>
        </section>
    );
}

// Asosiy App emas: bu sahifa bo'limi, Footer esa alohida (Footer.jsx)
export default function Said() {
    return (
        <>
            <ServicesBlock />
            <LeadFormBlock />
        </>
    );
}