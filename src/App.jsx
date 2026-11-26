
import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Page Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="w-full bg-[#08A9D6] text-white px-8 md:px-14 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {/* Catalog */}
          <div>
            <h3 className="font-bold text-sm mb-4">
              КАТАЛОГ ТОВАРОВ
            </h3>

            <ul className="space-y-2 text-[10px] text-white/75">
              <li>КАРДИО ТРЕНАЖЕРЫ</li>
              <li>COMPOSITE STRENGTH</li>
              <li>TRUE STRETCH</li>
              <li>САЙКЛИНГ</li>
              <li>ГРУППОВЫЕ ТРЕНИРОВКИ</li>
              <li>СИЛОВЫЕ ТРЕНАЖЕРЫ</li>
              <li>КОНСОЛИ</li>
            </ul>

            <p className="text-[10px] font-bold mt-3">
              © TRUE FITNESS
            </p>
          </div>

          {/* Information */}
          <div>
            <h3 className="font-bold text-sm mb-4">
              ИНФОРМАЦИЯ
            </h3>

            <ul className="space-y-2 text-[10px] text-white/75">
              <li>О БРЕНДЕ</li>
              <li>ПРЕИМУЩЕСТВА</li>
              <li>ОТКРЫТЬ КЛУБ</li>
              <li>ПРОДУКЦИИ</li>
              <li>КОНТАКТЫ</li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="font-bold text-sm mb-4">
              КОНТАКТЫ
            </h3>

            <ul className="space-y-2 text-[10px] text-white/75">
              <li>ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ</li>
              <li>КОНТАКТЫ</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-sm leading-tight">
              ПОДПИСАТЬСЯ НА НОВОСТИ
              <br />
              И АКЦИИ
            </h3>
          </div>

        </div>
      </footer>

    </div>
  );
}

export default App;
