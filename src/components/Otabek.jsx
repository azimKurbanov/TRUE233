import React, { useState } from 'react';

const Otabek = () => {
  // Bosganda ochiladigan qo'shimcha kartalar va savollar uchun state'lar
  const [activeCatalog, setActiveCatalog] = useState(null);
  const [activeProject, setActiveProject] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);

  // Forma state'lari
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // ISM: Faqat harflarni qabul qiladi
  const handleNameChange = (e) => {
    const onlyLetters = e.target.value.replace(/[^a-zA-Zа-яА-ЯёЁўЎқҚғҒҳҲ\s']/g, '');
    setName(onlyLetters);
  };

  // TELEFON: Faqat 9 ta raqam qabul qiladi
  const handlePhoneChange = (e) => {
    const onlyNumbers = e.target.value.replace(/\D/g, '').slice(0, 9);
    setPhone(onlyNumbers);
  };

  // Formani yuborish
  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.length > 2 && phone.length === 9) {
      setSubmitted(true);
      setTimeout(() => {
        setName('');
        setPhone('');
        setEmail('');
        setSubmitted(false);
      }, 4000);
    } else {
      alert("Iltimos, ismingizni (faqat harflar) va 9 xonali telefon raqamingizni to'liq kiriting!");
    }
  };

  // SIZNING QO'SHIMCHA BO'LIMINGIZ 1: Bosganda animatsiya bilan ochiladigan Trenajyorlar Katalogi
  const catalogItems = [
    {
      title: "БЕГОВЫЕ ДОРОЖКИ TRUE",
      desc: "Премиальные кардио-тренажеры с ортопедическим полотном.",
      img: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=600&q=80",
      details: "Запатентованная система амортизации Soft System® снижает ударную нагрузку на суставы и позвоночник на 30%.",
      specs: ["Двигатель: 5.0 л.с. AC", "Скорость: до 24 км/ч", "Консоль: Envision 22\" HD"]
    },
    {
      title: "СИЛОВЫЕ СТАНЦИИ PALLADIUM",
      desc: "Флагманская линейка грузоблочных тренажеров.",
      img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
      details: "Безупречная биомеханика, разработанная совместно с врачами-ортопедами. Плавная регулировка сиденья одной рукой.",
      specs: ["Весовой стек: до 135 кг", "Счетчик повторений и отдыха", "Магнитный селектор веса"]
    },
    {
      title: "ЗОНА РАСТЯЖКИ TRUE STRETCH",
      desc: "Уникальная клетка для безопасного стретчинга.",
      img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80",
      details: "Позволяет выполнять более 30 упражнений на растяжку всех групп мышц в естественном вертикальном положении.",
      specs: ["Экономия места в зале", "Плакат с 30 упражнениями", "Сталь 11-го калибра"]
    },
    {
      title: "САЙКЛ-ТРЕНАЖЕРЫ И ЭЛЛИПСЫ",
      desc: "Инновационные велотренажеры для групповых и сольных занятий.",
      img: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
      details: "Магнитная система сопротивления обеспечивает абсолютно бесшумный ход и точное измерение мощности в Ваттах.",
      specs: ["Bluetooth / ANT+ датчики", "Ременной привод без цепи", "Анатомическое седло"]
    }
  ];

  // SIZNING QO'SHIMCHA BO'LIMINGIZ 2: O'zbekistondagi klublar (Bosganda ochiladi)
  const projects = [
    {
      name: "BEFIT PRO TASHKENT",
      type: "Премиум фитнес-клуб",
      area: "2 500 м²",
      machines: "85+ тренажеров TRUE",
      img: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=600&q=80",
      details: "Полное оснащение кардио и силовой зоны линейкой TRUE Palladium. Индивидуальный 3D-проект и обучение тренерского состава."
    },
    {
      name: "HILTON HOTEL GYM",
      type: "Отельный фитнес-центр",
      area: "450 м²",
      machines: "25+ тренажеров TRUE",
      img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=600&q=80",
      details: "Оборудование премиум-класса с бесшумными двигателями и мультимедийными консолями Envision 22 для гостей отеля 24/7."
    },
    {
      name: "OLYMPIC FITNESS SAMARKAND",
      type: "Спортивный комплекс",
      area: "1 800 м²",
      machines: "60+ тренажеров TRUE",
      img: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=600&q=80",
      details: "Крупнейший фитнес-центр региона, оснащенный зонами сайклинга, стретчинга TRUE Stretch и тяжелой атлетики."
    }
  ];

  // SIZNING QO'SHIMCHA BO'LIMINGIZ 3: FAQ
  const faqs = [
    {
      q: "Предоставляете ли вы 3D-проект расстановки оборудования?",
      a: "Да! Наши инженеры абсолютно бесплатно разработают 2D и 3D проект вашего будущего фитнес-клуба с учетом всех зон безопасности."
    },
    {
      q: "Какая гарантия предоставляется на тренажеры TRUE Fitness?",
      a: "Мы предоставляем официальную заводскую гарантию: до 10 лет на раму, до 5 лет на двигатели и до 3 лет на электронные компоненты."
    },
    {
      q: "Сколько времени занимает доставка и сборка в Ташкенте?",
      a: "Для моделей в наличии на складе в Ташкенте доставка и профессиональная сборка занимают от 2 до 5 рабочих дней."
    },
    {
      q: "Можно ли приобрести оборудование в лизинг или рассрочку?",
      a: "Да, мы сотрудничаем с банками и лизинговыми компаниями Узбекистана, а также предоставляем внутреннюю рассрочку."
    }
  ];

  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      
      {/* ========================================================= */}
      {/* 1-QISM: DO'STINGIZ ABBOSXOJANING KODI (O'Z HOLICHA TO'LIQ) */}
      {/* ========================================================= */}
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-5 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-500"></div>
            <h1 className="text-4xl font-bold tracking-widest">
              TRUE
            </h1>
          </div>

          <div className="hidden md:flex gap-8 text-sm">
            <a href="#" className="hover:text-cyan-500 transition">О клубе</a>
            <a href="#features" className="hover:text-cyan-500 transition">Преимущества</a>
            <a href="#projects" className="hover:text-cyan-500 transition">Тренировки</a>
            <a href="#catalog" className="hover:text-cyan-500 transition">Оборудование</a>
            <a href="#contacts" className="hover:text-cyan-500 transition">Контакты</a>
          </div>

          <a href="#offer-form" className="bg-cyan-500 hover:bg-cyan-600 transition text-white px-5 py-3 text-sm">
            Вступить в клуб
          </a>
        </div>
      </header>

      <section className="bg-cyan-500 text-white text-center py-16 px-5">
        <p className="text-sm mb-5">
          TRUE FITNESS
        </p>

        <h2 className="text-2xl md:text-3xl font-bold">
          ПРЕИМУЩЕСТВА TRUE FITNESS
        </h2>

        <p className="text-sm mt-6 max-w-2xl mx-auto">
          Инновационное оборудование, высокий уровень сервиса
          и профессиональный подход к тренировкам.
        </p>
      </section>

      <section id="features" className="max-w-6xl mx-auto px-5 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center group">
            <div className="overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
                className="w-full h-36 object-cover group-hover:scale-105 transition duration-300"
                alt="Премиум качество"
              />
            </div>
            <h3 className="text-cyan-500 font-bold text-sm mt-3">
              ПРЕМИУМ КАЧЕСТВО
            </h3>
            <p className="text-gray-500 text-xs mt-3 leading-5">
              Современное оборудование и комфортные условия
              для эффективных тренировок.
            </p>
          </div>

          <div className="text-center group">
            <div className="overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1579758629938-03607ccdbaba"
                className="w-full h-36 object-cover group-hover:scale-105 transition duration-300"
                alt="Высокая надежность"
              />
            </div>
            <h3 className="text-cyan-500 font-bold text-sm mt-3">
              ВЫСОКАЯ НАДЕЖНОСТЬ
            </h3>
            <p className="text-gray-500 text-xs mt-3 leading-5">
              Надежное оборудование обеспечивает безопасность
              и удобство во время занятий.
            </p>
          </div>

          <div className="text-center group">
            <div className="overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e"
                className="w-full h-36 object-cover group-hover:scale-105 transition duration-300"
                alt="Персональный подход"
              />
            </div>
            <h3 className="text-cyan-500 font-bold text-sm mt-3">
              ПЕРСОНАЛЬНЫЙ ПОДХОД
            </h3>
            <p className="text-gray-500 text-xs mt-3 leading-5">
              Профессиональные тренеры помогут подобрать
              программу тренировок.
            </p>
          </div>

          <div className="text-center group">
            <div className="overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f"
                className="w-full h-36 object-cover group-hover:scale-105 transition duration-300"
                alt="Качественный сервис"
              />
            </div>
            <h3 className="text-cyan-500 font-bold text-sm mt-3">
              КАЧЕСТВЕННЫЙ СЕРВИС
            </h3>
            <p className="text-gray-500 text-xs mt-3 leading-5">
              Мы заботимся о каждом клиенте и создаем
              лучшие условия для тренировок.
            </p>
          </div>

          <div className="text-center group">
            <div className="overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1534258936925-c58bed479fcb"
                className="w-full h-36 object-cover group-hover:scale-105 transition duration-300"
                alt="Цель и результат"
              />
            </div>
            <h3 className="text-cyan-500 font-bold text-sm mt-3">
              ЦЕЛЬ И РЕЗУЛЬТАТ
            </h3>
            <p className="text-gray-500 text-xs mt-3 leading-5">
              Помогаем достигать поставленных целей
              и улучшать физическую форму.
            </p>
          </div>

          <div className="text-center group">
            <div className="overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438"
                className="w-full h-36 object-cover group-hover:scale-105 transition duration-300"
                alt="Современные тренировки"
              />
            </div>
            <h3 className="text-cyan-500 font-bold text-sm mt-3">
              СОВРЕМЕННЫЕ ТРЕНИРОВКИ
            </h3>
            <p className="text-gray-500 text-xs mt-3 leading-5">
              Пространство для разнообразных спортивных
              занятий и тренировок.
            </p>
          </div>

          <div className="text-center group">
            <div className="overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1534368270820-9de3d8053204"
                className="w-full h-36 object-cover group-hover:scale-105 transition duration-300"
                alt="Удобство и комфорт"
              />
            </div>
            <h3 className="text-cyan-500 font-bold text-sm mt-3">
              УДОБСТВО И КОМФОРТ
            </h3>
            <p className="text-gray-500 text-xs mt-3 leading-5">
              Удобные условия и широкий выбор
              оборудования для посетителей.
            </p>
          </div>

          <div className="text-center group">
            <div className="overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61"
                className="w-full h-36 object-cover group-hover:scale-105 transition duration-300"
                alt="Максимальная эффективность"
              />
            </div>
            <h3 className="text-cyan-500 font-bold text-sm mt-3">
              МАКСИМАЛЬНАЯ ЭФФЕКТИВНОСТЬ
            </h3>
            <p className="text-gray-500 text-xs mt-3 leading-5">
              Современные технологии помогают сделать
              каждую тренировку эффективной.
            </p>
          </div>
        </div>

        <div className="mt-16 border-y py-5 text-center">
          <button className="bg-cyan-500 text-white px-10 py-3 text-sm">
            TRUE
          </button>

          <h2 className="text-xl md:text-2xl mt-6 uppercase">
            Бренд TRUE FITNESS входит в топ 5 крупнейших
            производителей фитнес оборудования
          </h2>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2-QISM: SIZNING QISMINGIZ (FORMA + QO'SHIMCHALAR + FOOTER) */}
      {/* ========================================================= */}

      {/* EKSKLYUZIV TAKLIF VA FORMA (XUDDI RASMDAGI KABI TOP-5 DAN KEYIN TURADI) */}
      <section 
        id="offer-form"
        className="relative bg-cover bg-center py-24 mt-6" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1920&q=80')" }} 
      >
        <div className="absolute inset-0 bg-black/65"></div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-5 text-center text-white">
          <p className="text-yellow-400 text-xs font-bold mb-3 tracking-widest uppercase">
            TRUE FITNESS
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 uppercase leading-tight">
            ПОЛУЧИТЕ <span className="text-cyan-400">ЭКСКЛЮЗИВНОЕ ПРЕДЛОЖЕНИЕ</span> НА ТРЕНАЖЕРЫ <span className="text-cyan-400">TRUE FITNESS</span>
          </h2>
          <p className="text-yellow-400 text-xs md:text-sm mb-10 font-semibold uppercase tracking-wider">
            МЫ БУДЕМ РАДЫ ПРОКОНСУЛЬТИРОВАТЬ ВАС И ПОМОЧЬ С ПОДБОРОМ ОБОРУДОВАНИЯ
          </p>

          {submitted ? (
            <div className="bg-green-500 text-white font-bold py-5 px-8 rounded max-w-xl mx-auto uppercase tracking-wider shadow-lg animate-bounce">
              ✓ Спасибо, {name}! Ваша заявка принята (+998 {phone})
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col md:flex-row justify-center items-stretch gap-4">
              {/* ISM: Faqat harflar */}
              <input 
                type="text" 
                value={name}
                onChange={handleNameChange}
                placeholder="ИМЯ" 
                required
                className="bg-gray-200 focus:bg-white px-4 py-4 w-full md:w-1/4 text-black text-sm font-semibold outline-none focus:ring-2 focus:ring-cyan-500 transition" 
              />

              {/* TELEFON: Faqat raqamlar */}
              <div className="flex bg-gray-200 focus-within:bg-white px-4 py-4 w-full md:w-1/4 items-center focus-within:ring-2 focus-within:ring-cyan-500 transition">
                <span className="mr-2 text-lg">🇺🇿</span>
                <span className="text-black font-bold text-sm mr-1">+998</span>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={handlePhoneChange}
                  placeholder="(99)-999-99-99" 
                  required
                  className="bg-transparent outline-none text-black text-sm w-full placeholder-gray-500 font-semibold" 
                />
              </div>

              {/* EMAIL */}
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-MAIL" 
                required
                className="bg-gray-200 focus:bg-white px-4 py-4 w-full md:w-1/4 text-black text-sm font-semibold outline-none focus:ring-2 focus:ring-cyan-500 transition" 
              />

              {/* TUGMA */}
              <button 
                type="submit" 
                className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-4 px-8 w-full md:w-1/4 uppercase transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl cursor-pointer"
              >
                ОТПРАВИТЬ
              </button>
            </form>
          )}
          
          <p className="text-[10px] mt-6 text-gray-300 uppercase max-w-3xl mx-auto leading-relaxed">
            «НАЖИМАЯ НА КНОПКУ, ВЫ ДАЕТЕ СОГЛАСИЕ НА ОБРАБОТКУ ПЕРСОНАЛЬНЫХ ДАННЫХ И СОГЛАШАЕТЕСЬ С ПОЛИТИКОЙ КОНФИДЕНЦИАЛЬНОСТИ»
          </p>
        </div>
      </section>

      {/* QO'SHIMCHA BO'LIM 1: TRENAJYORLAR SERIYASI (BOSGANDA ANIMATSIYA BILAN OCHILADI) */}
      <section id="catalog" className="max-w-6xl mx-auto px-5 py-16">
        <div className="text-center mb-10">
          <p className="text-cyan-500 text-xs font-bold uppercase tracking-widest mb-2">Интерактивный каталог</p>
          <h2 className="text-2xl md:text-3xl font-bold uppercase text-gray-800">Флагманские линейки оборудования</h2>
          <span className="inline-block mt-3 bg-cyan-50 text-cyan-600 text-xs font-bold px-4 py-1.5 rounded-full border border-cyan-200">
            Нажмите на любую карточку, чтобы открыть технические характеристики
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {catalogItems.map((item, index) => {
            const isOpen = activeCatalog === index;
            return (
              <div 
                key={index}
                onClick={() => setActiveCatalog(isOpen ? null : index)}
                className={`text-center cursor-pointer rounded-lg p-3 transition-all duration-300 border ${
                  isOpen 
                    ? 'border-cyan-500 shadow-xl bg-cyan-50/30 -translate-y-1' 
                    : 'border-gray-200 hover:border-cyan-400 hover:shadow-md'
                } group`}
              >
                <div className="relative overflow-hidden rounded">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-44 object-cover transform group-hover:scale-110 transition duration-500"
                  />
                  <span className="absolute bottom-2 right-2 bg-cyan-500 text-white text-[10px] font-bold px-2.5 py-1 rounded shadow">
                    {isOpen ? 'Скрыть ▲' : 'Характеристики ▼'}
                  </span>
                </div>

                <h3 className="text-cyan-500 font-bold text-sm mt-4 group-hover:text-cyan-600">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-xs mt-2 leading-5">
                  {item.desc}
                </p>

                {/* Bosganda animatsiya bilan ochiladigan qism */}
                <div 
                  className={`overflow-hidden transition-all duration-500 text-left ${
                    isOpen ? 'max-h-72 opacity-100 mt-4 pt-3 border-t border-cyan-200' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-xs text-gray-700 mb-3 leading-relaxed">
                    {item.details}
                  </p>
                  <ul className="space-y-1.5 text-[11px] text-cyan-600 font-semibold bg-white p-2.5 rounded border border-cyan-100">
                    {item.specs.map((spec, i) => (
                      <li key={i}>✓ {spec}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* QO'SHIMCHA BO'LIM 2: STATISTIKA */}
      <section className="bg-gray-900 text-white py-14">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="p-6 border border-gray-800 rounded-lg hover:border-cyan-500 transition duration-300">
              <div className="text-4xl font-black text-cyan-500 mb-2">45+</div>
              <div className="text-xs uppercase tracking-widest text-gray-400">Лет мирового лидерства</div>
            </div>
            <div className="p-6 border border-gray-800 rounded-lg hover:border-cyan-500 transition duration-300">
              <div className="text-4xl font-black text-yellow-400 mb-2">75+</div>
              <div className="text-xs uppercase tracking-widest text-gray-400">Стран мира выбирают TRUE</div>
            </div>
            <div className="p-6 border border-gray-800 rounded-lg hover:border-cyan-500 transition duration-300">
              <div className="text-4xl font-black text-cyan-500 mb-2">120+</div>
              <div className="text-xs uppercase tracking-widest text-gray-400">Оснащенных залов в Узбекистане</div>
            </div>
            <div className="p-6 border border-gray-800 rounded-lg hover:border-cyan-500 transition duration-300">
              <div className="text-4xl font-black text-yellow-400 mb-2">10 лет</div>
              <div className="text-xs uppercase tracking-widest text-gray-400">Заводской гарантии</div>
            </div>
          </div>
        </div>
      </section>

      {/* QO'SHIMCHA BO'LIM 3: O'ZBEKISTONDAGI LOYIHALAR (BOSGANDA OCHILADI) */}
      <section id="projects" className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-12">
            <p className="text-cyan-500 text-xs font-bold uppercase tracking-widest mb-2">Наше портфолио</p>
            <h2 className="text-2xl md:text-3xl font-bold uppercase text-gray-800">Реализованные клубы в Узбекистане</h2>
            <p className="text-xs text-gray-500 mt-2">Нажмите на карточку клуба, чтобы увидеть детали проекта</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((proj, idx) => {
              const isOpen = activeProject === idx;
              return (
                <div 
                  key={idx} 
                  onClick={() => setActiveProject(isOpen ? null : idx)}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300 cursor-pointer group border border-gray-100"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={proj.img} 
                      alt={proj.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-cyan-500 text-white text-[10px] font-bold uppercase px-3 py-1 rounded">
                      {proj.type}
                    </span>
                    <span className="absolute bottom-3 right-3 bg-black/70 text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded">
                      {isOpen ? "Скрыть ▲" : "Подробнее ▼"}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg text-gray-800 mb-3 group-hover:text-cyan-500 transition">{proj.name}</h3>
                    <div className="flex justify-between text-xs text-gray-600 border-t pt-3">
                      <span>Площадь: <strong>{proj.area}</strong></span>
                      <span>Оснащение: <strong>{proj.machines}</strong></span>
                    </div>
                    <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-40 mt-4 pt-3 border-t text-xs text-gray-600' : 'max-h-0'}`}>
                      {proj.details}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* QO'SHIMCHA BO'LIM 4: KO'P BERILADIGAN SAVOLLAR (FAQ) */}
      <section id="faq" className="py-16 max-w-4xl mx-auto px-5">
        <div className="text-center mb-10">
          <p className="text-cyan-500 text-xs font-bold uppercase tracking-widest mb-2">Помощь клиентам</p>
          <h2 className="text-2xl md:text-3xl font-bold uppercase text-gray-800">Часто задаваемые вопросы</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((item, i) => {
            const isOpen = activeFaq === i;
            return (
              <div key={i} className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setActiveFaq(isOpen ? null : i)}
                  className="w-full flex justify-between items-center p-5 text-left font-bold text-sm uppercase bg-white hover:bg-gray-50 transition cursor-pointer"
                >
                  <span className={isOpen ? "text-cyan-500" : "text-gray-800"}>{item.q}</span>
                  <span className="text-cyan-500 text-xl font-black ml-4">{isOpen ? '−' : '+'}</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 bg-cyan-50/40 ${isOpen ? 'max-h-40 p-5 border-t' : 'max-h-0'}`}>
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};

export default Otabek;