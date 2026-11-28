const columns = [
    {
        title: "Каталог товаров",
        links: [
            "Кардио тренажёры",
            "Силовые тренажёры",
            "Аксессуары",
            "Запчасти",
            "Готовые решения",
        ],
    },
    {
        title: "Информация",
        links: ["О нас", "Проекты", "Сервис", "Показатели", "Контакты"],
    },
    {
        title: "Контакты",
        links: ["Политика конфиденциальности", "Контакты"],
    },
];

export default function Footer() {
    return (
        <footer className="bg-[#0aa0e6] text-white">
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-6 py-12 md:grid-cols-4">
                {columns.map((col) => (
                    <div key={col.title}>
                        <h4 className="mb-4 text-sm font-bold uppercase">{col.title}</h4>
                        <ul className="space-y-2 text-xs text-white/90">
                            {col.links.map((link) => (
                                <li key={link}>
                                    <a href="#" className="hover:underline">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}

                <div>
                    <h4 className="mb-4 text-sm font-bold uppercase">
                        Подписывайтесь на новости и акции
                    </h4>
                    <div className="flex gap-3">
                        <a
                            href="#"
                            aria-label="Instagram"
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-xs font-bold hover:bg-white/30"
                        >
                            Ig
                        </a>
                        <a
                            href="#"
                            aria-label="Telegram"
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-xs font-bold hover:bg-white/30"
                        >
                            Tg
                        </a>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/20 py-4 text-center text-xs">
                © TRUE FITNESS
            </div>
        </footer>
    );
}