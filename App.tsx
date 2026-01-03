import React, { useState, useEffect, useRef } from 'react';
import { 
  CheckCircle, 
  Star, 
  ArrowRight, 
  Timer,
  BookOpen,
  Layout,
  Sparkles,
  ShieldCheck,
  ChevronDown,
  Heart,
  Zap,
  Smile,
  Eye,
  TrendingUp,
  Package,
  ShieldAlert,
  Download,
  Quote,
  AlertTriangle,
  ArrowLeft,
  Shield,
  Lock,
  CreditCard
} from 'lucide-react';

const useCountdown = (initialMinutes: number) => {
  const [totalSecondsLeft, setTotalSecondsLeft] = useState<number>(initialMinutes * 60);

  useEffect(() => {
    const storageKey = 'promo_timer_v7';
    
    const getNewEndTime = () => Date.now() + initialMinutes * 60 * 1000;

    const initializeTimer = () => {
      let endTimeStr = localStorage.getItem(storageKey);
      let endTime = endTimeStr ? parseInt(endTimeStr) : getNewEndTime();
      
      if (!endTimeStr) {
        localStorage.setItem(storageKey, endTime.toString());
      }
      return endTime;
    };

    let currentEndTime = initializeTimer();

    const interval = setInterval(() => {
      const now = Date.now();
      let remaining = currentEndTime - now;

      if (remaining <= 0) {
        currentEndTime = getNewEndTime();
        localStorage.setItem(storageKey, currentEndTime.toString());
        remaining = initialMinutes * 60 * 1000;
      }

      setTotalSecondsLeft(Math.floor(remaining / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [initialMinutes]);

  const m = Math.floor(totalSecondsLeft / 60);
  const s = totalSecondsLeft % 60;
  return {
    minutes: m.toString().padStart(2, '0'),
    seconds: s.toString().padStart(2, '0'),
    totalSeconds: totalSecondsLeft
  };
};

const useReveal = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
};

const AnimatedSection: React.FC<{ children: React.ReactNode, className?: string, id?: string }> = ({ children, className = "", id }) => {
  const { ref, isVisible } = useReveal();
  return (
    <div 
      id={id}
      ref={ref} 
      className={`reveal ${isVisible ? 'active' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

const TestimonialCard = ({ name, age, content }: { name: string, age: number, content: string }) => (
  <div className="bg-white p-8 rounded-[32px] shadow-sm border border-stone-100 flex flex-col h-full relative text-left">
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-emerald-500 text-emerald-500" />)}
    </div>
    <Quote className="absolute top-8 right-8 text-emerald-50 opacity-20" size={64} />
    <p className="text-stone-600 mb-8 flex-grow leading-relaxed italic text-lg">"{content}"</p>
    <div className="flex items-center gap-4 border-t border-stone-50 pt-6">
      <div>
        <h4 className="font-bold text-stone-900 text-sm">{name}, {age} l.</h4>
        <span className="text-[10px] text-emerald-600 font-black uppercase tracking-widest">Zweryfikowana Czytelniczka</span>
      </div>
    </div>
  </div>
);

const FaqItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-stone-200 py-5 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left gap-4 group py-2"
      >
        <span className="font-bold text-stone-900 text-base md:text-lg leading-snug group-hover:text-emerald-800 transition-colors">{question}</span>
        <ChevronDown className={`shrink-0 transition-transform duration-300 text-stone-400 ${isOpen ? 'rotate-180 text-emerald-600' : ''}`} />
      </button>
      <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[300px] opacity-100 mt-3' : 'max-h-0 opacity-0'}`}>
        <p className="text-stone-600 leading-relaxed text-sm md:text-base font-light pb-4">{answer}</p>
      </div>
    </div>
  );
};

const OverstimulationQuiz = ({ onFinish }: { onFinish: () => void }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    "Czy wieczorem czujesz 'przebodźcowanie' i potrzebujesz ciszy?",
    "Czy bałagan odbiera Ci chęć do działania?",
    "Czy lista zadań nie pozwala Ci spokojnie zasnąć?",
    "Czy Twoje życie to walka o przetrwanie do wieczora?",
    "Czy czujesz wyrzuty sumienia, robiąc coś dla siebie?",
    "Czy dom stał się dla Ciebie kolejnym etatem?"
  ];

  const handleAnswer = (isYes: boolean) => {
    if (isYes) setScore(s => s + 1);
    if (step < questions.length - 1) {
      setStep(s => s + 1);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="bg-white p-8 md:p-14 rounded-[40px] shadow-2xl border-4 border-rose-100 text-center fade-in-scale">
        <div className="inline-flex items-center justify-center p-4 bg-rose-50 rounded-full mb-6">
            <AlertTriangle size={48} className="text-rose-600 animate-pulse" />
        </div>
        <h3 className="text-2xl md:text-4xl font-serif mb-4 text-stone-900 leading-tight">Twój wynik: {percentage}% przeciążenia</h3>
        <p className="text-stone-600 mb-8 text-lg md:text-xl leading-relaxed font-light max-w-xl mx-auto">
          To stan alarmowy. Twój układ nerwowy jest na skraju wyczerpania. Każdy kolejny dzień w tym chaosie pogłębia Twój stres. **Musisz działać teraz**, zanim wypalenie przejmie kontrolę.
        </p>
        <button 
          onClick={onFinish} 
          className="w-full md:w-auto inline-flex items-center justify-center gap-4 bg-emerald-800 text-white px-12 py-6 rounded-2xl font-black hover:bg-emerald-900 transition-all shadow-2xl text-xl hover:scale-105 active:scale-95 uppercase tracking-tight"
        >
          ODBIERZ SWÓJ SPOKÓJ <ArrowRight size={24} />
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 md:p-14 rounded-[40px] shadow-2xl border border-stone-100 max-w-2xl mx-auto text-left">
      <div className="w-full bg-stone-100 h-3 rounded-full mb-10 overflow-hidden">
        <div className="bg-emerald-600 h-full transition-all duration-700 ease-out" style={{ width: `${((step + 1) / questions.length) * 100}%` }}></div>
      </div>
      <p className="text-[11px] font-black uppercase tracking-[0.2em] text-emerald-600 mb-4">Analiza Twojej Sytuacji: Pytanie {step + 1} z {questions.length}</p>
      <h3 className="text-2xl md:text-3xl font-serif mb-12 text-stone-900 h-32 flex items-center leading-snug">
        {questions[step]}
      </h3>
      <div className="grid grid-cols-2 gap-6">
        <button 
          onClick={() => handleAnswer(true)} 
          className="py-6 rounded-2xl bg-emerald-800 text-white font-black hover:bg-emerald-900 transition-all text-xl active:scale-95 shadow-lg shadow-emerald-100"
        >
            Tak
        </button>
        <button 
          onClick={() => handleAnswer(false)} 
          className="py-6 rounded-2xl border-2 border-stone-100 text-stone-400 font-bold hover:bg-stone-50 transition-all text-xl active:scale-95"
        >
            Nie
        </button>
      </div>
    </div>
  );
};

const TermsPage = ({ onGoBack }: { onGoBack: () => void }) => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
      <button 
        onClick={onGoBack}
        className="inline-flex items-center gap-2 text-stone-400 hover:text-emerald-800 transition-colors mb-12 font-bold uppercase tracking-widest text-xs"
      >
        <ArrowLeft size={16} /> Powrót do strony głównej
      </button>
      
      <div className="bg-white p-8 md:p-16 rounded-[48px] shadow-sm border border-stone-100 text-stone-700 leading-relaxed">
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-12 text-center">Regulamin Sklepu</h1>
        
        <div className="space-y-12">
          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 font-serif">§ 1. Postanowienia ogólne</h2>
            <ul className="space-y-3">
              <li>1. Niniejszy Regulamin określa zasady korzystania ze sklepu internetowego dostępnego pod adresem https://odgruzujmy.pl/.</li>
              <li>2. Właścicielem Sklepu i Sprzedawcą jest Lechówka Kacper Lech z adresem działalności: ul. Zachodnia 35/6B 15-345 Białystok adres e-mail: lechowka@protonmail.com</li>
              <li>3. Sklep prowadzi sprzedaż detaliczną Produktów cyfrowych (Ebooków) za pośrednictwem sieci Internet.</li>
              <li>4. Warunkiem złożenia zamówienia w Sklepie jest zapoznanie się z niniejszym Regulaminem i zaakceptowanie jego postanowień w czasie realizacji Zamówienia.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 font-serif">§ 2. Definicje</h2>
            <ul className="space-y-3">
              <li>1. Klient – osoba fizyczna, osoba prawna lub jednostka organizacyjna nieposiadająca osobowości prawnej, składająca Zamówienie w Sklepie.</li>
              <li>2. Konsument – Klient będący osobą fizyczną, dokonujący zakupów w Sklepie w zakresie niezwiązanym bezpośrednio z jego działalnością gospodarczą lub zawodową.</li>
              <li>3. Produkt cyfrowy / Ebook – treść cyfrowa (książka elektroniczna w formacie PDF/EPUB/MOBI) dostępna w sprzedaży w Sklepie, będąca przedmiotem Umowy Sprzedaży.</li>
              <li>4. Umowa Sprzedaży – umowa sprzedaży Produktu cyfrowego zawierana na odległość pomiędzy Klientem a Sprzedawcą.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 font-serif">§ 3. Wymagania techniczne</h2>
            <ul className="space-y-3">
              <li>1. Do korzystania ze Sklepu i zakupionego Ebooka niezbędne są:
                <ul className="pl-6 mt-2 space-y-1">
                  <li>a) Urządzenie końcowe z dostępem do sieci Internet i przeglądarką internetową,</li>
                  <li>b) Aktywne konto poczty elektronicznej (e-mail),</li>
                  <li>c) Program umożliwiający odczyt plików w formacie PDF (np. Adobe Acrobat Reader) lub czytnik e-booków.</li>
                </ul>
              </li>
              <li>2. Sprzedawca nie ponosi odpowiedzialności za brak możliwości odczytania pliku wynikający z niespełnienia przez Klienta wymagań technicznych.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 font-serif">§ 4. Składanie zamówień i Płatności</h2>
            <ul className="space-y-3">
              <li>1. Zamówienia można składać przez stronę internetową 24 godziny na dobę, 7 dni w tygodniu.</li>
              <li>2. W celu złożenia zamówienia należy wybrać Produkt, kliknąć przycisk „Kup teraz” (lub równoznaczny), wypełnić formularz zamówienia i dokonać płatności.</li>
              <li>3. Ceny podane w Sklepie są cenami brutto (zawierają wszystkie należne podatki) i wyrażone są w złotych polskich (PLN).</li>
              <li>4. Dostępne formy płatności: poprzez Stripe, Kartę, Apple Pay, BLIK.</li>
              <li>5. Do zawarcia Umowy Sprzedaży dochodzi w momencie skutecznego dokonania płatności przez Klienta.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 font-serif">§ 5. Dostawa Produktu</h2>
            <ul className="space-y-3">
              <li>1. Produkt cyfrowy (Ebook) dostarczany jest wyłącznie drogą elektroniczną.</li>
              <li>2. Wysyłka następuje automatycznie na adres e-mail podany przez Klienta w formularzu zamówienia, niezwłocznie po zaksięgowaniu wpłaty (zazwyczaj w ciągu kilku minut).</li>
              <li>3. Dostawa Produktu cyfrowego jest darmowa.</li>
            </ul>
          </section>

          <section className="bg-stone-50 p-8 rounded-3xl border border-stone-100">
            <h2 className="text-xl font-bold text-stone-900 mb-4 font-serif">§ 6. Prawo odstąpienia od umowy</h2>
            <p className="mb-4">Zgodnie z art. 38 ustawy o prawach konsumenta, prawo odstąpienia od umowy zawartej na odległość nie przysługuje Konsumentowi w odniesieniu do umów o dostarczanie treści cyfrowych, które nie są zapisane na nośniku materialnym, jeżeli spełnianie świadczenia rozpoczęło się za wyraźną zgodą Konsumenta przed upływem terminu do odstąpienia od umowy i po poinformowaniu go przez Sprzedawcę o utracie prawa odstąpienia od umowy.</p>
            <p className="font-bold text-stone-900">Mówiąc prościej: Klient, chcąc otrzymać Ebooka natychmiast, musi przy zakupie wyrazić zgodę na dostarczenie treści przed upływem 14 dni, co wiąże się z utratą prawa do zwrotu towaru.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 font-serif">§ 7. Reklamacje</h2>
            <ul className="space-y-3">
              <li>1. Sprzedawca ma obowiązek dostarczyć Produkt wolny od wad.</li>
              <li>2. W przypadku gdy plik jest uszkodzony, nie otwiera się lub nie został dostarczony, Klient ma prawo złożyć reklamację.</li>
              <li>3. Reklamacje należy składać drogą elektroniczną na adres: lechowka@protonmail.com</li>
              <li>4. W zgłoszeniu należy podać: numer zamówienia, opis wady oraz żądanie.</li>
              <li>5. Sprzedawca ustosunkuje się do reklamacji w terminie 14 dni.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 font-serif">§ 8. Ochrona Danych Osobowych</h2>
            <ul className="space-y-3">
              <li>1. Administratorem danych osobowych Klientów jest Sprzedawca.</li>
              <li>2. Dane przetwarzane są wyłącznie w celu realizacji zamówienia oraz celach marketingowych (jeśli wyrażono zgodę).</li>
              <li>3. Szczegóły znajdują się w Polityce Prywatności.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 font-serif">§ 9. Postanowienia końcowe</h2>
            <ul className="space-y-3">
              <li>1. W sprawach nieuregulowanych zastosowanie mają przepisy prawa polskiego.</li>
              <li>2. Regulamin wchodzi w życie z dniem publikacji.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

const PrivacyPage = ({ onGoBack }: { onGoBack: () => void }) => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
      <button 
        onClick={onGoBack}
        className="inline-flex items-center gap-2 text-stone-400 hover:text-emerald-800 transition-colors mb-12 font-bold uppercase tracking-widest text-xs"
      >
        <ArrowLeft size={16} /> Powrót do strony głównej
      </button>
      
      <div className="bg-white p-8 md:p-16 rounded-[48px] shadow-sm border border-stone-100 text-stone-700 leading-relaxed">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-emerald-50 rounded-full">
            <Shield className="text-emerald-700" size={40} />
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-12 text-center">Polityka Prywatności</h1>
        
        <div className="space-y-12">
          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 font-serif">§ 1. Kto jest administratorem Twoich danych?</h2>
            <p>Administratorem danych osobowych zbieranych za pośrednictwem Sklepu internetowego odgruzujmy.pl jest:</p>
            <div className="mt-4 p-6 bg-stone-50 rounded-3xl border border-stone-100 italic">
              <p className="font-bold text-stone-900">Kacper Lech</p>
              <p>ul. Zachodnia 36/6B 15-345 Białystok</p>
              <p>e-mail: lechowka@protonmail.pl</p>
            </div>
            <p className="mt-4">Administrator prowadzi działalność w formie Jednoosobowej Działalności Gospodarczej, zgodnie z przepisami ustawy Prawo przedsiębiorców.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 font-serif">§ 2. Jakie dane przetwarzamy i po co?</h2>
            <p className="mb-6">Twoje dane osobowe przetwarzamy w konkretnych celach:</p>
            <div className="space-y-6">
              <div className="border-l-4 border-emerald-500 pl-6 py-2">
                <h3 className="font-bold text-stone-900 mb-1">1. Realizacja zamówienia (Kupno ebooka)</h3>
                <p><span className="font-semibold">Dane:</span> Imię, nazwisko, adres e-mail.</p>
                <p><span className="font-semibold">Cel:</span> Dostarczenie produktu cyfrowego, obsługa płatności, obsługa reklamacji.</p>
                <p><span className="font-semibold">Podstawa prawna:</span> Art. 6 ust. 1 lit. b RODO.</p>
              </div>
              <div className="border-l-4 border-emerald-500 pl-6 py-2">
                <h3 className="font-bold text-stone-900 mb-1">2. Księgowość i podatki</h3>
                <p><span className="font-semibold">Dane:</span> Imię, nazwisko, kwota zakupu.</p>
                <p><span className="font-semibold">Cel:</span> Prowadzenie ewidencji przychodów dla celów podatkowych.</p>
                <p><span className="font-semibold">Podstawa prawna:</span> Art. 6 ust. 1 lit. c RODO.</p>
              </div>
              <div className="border-l-4 border-emerald-500 pl-6 py-2">
                <h3 className="font-bold text-stone-900 mb-1">3. Kontakt (Formularz/E-mail)</h3>
                <p><span className="font-semibold">Dane:</span> Adres e-mail, treść wiadomości.</p>
                <p><span className="font-semibold">Cel:</span> Odpowiedź na Twoje zapytanie.</p>
                <p><span className="font-semibold">Podstawa prawna:</span> Art. 6 ust. 1 lit. f RODO.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 font-serif">§ 3. Komu przekazujemy Twoje dane?</h2>
            <p>Twoje dane mogą być przekazywane podmiotom, które wspierają nas w prowadzeniu sklepu. Są to tylko zaufani partnerzy:</p>
            <ul className="mt-4 space-y-4">
              <li className="flex gap-4">
                <CheckCircle size={20} className="text-emerald-600 shrink-0 mt-1" />
                <span><span className="font-bold text-stone-900">Dostawca hostingu i serwera:</span> Seohost Sp. z o.o. (przechowywanie danych i obsługa poczty).</span>
              </li>
              <li className="flex gap-4">
                <CheckCircle size={20} className="text-emerald-600 shrink-0 mt-1" />
                <span><span className="font-bold text-stone-900">Operator płatności:</span> Stripe Payments Europe (procesowanie płatności).</span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 font-serif">§ 4. Jak długo przechowujemy dane?</h2>
            <ul className="space-y-3">
              <li>• <span className="font-bold text-stone-900">Dane zakupowe:</span> 5 lat od końca roku kalendarzowego (wymogi podatkowe).</li>
              <li>• <span className="font-bold text-stone-900">Korespondencja:</span> do czasu zakończenia sprawy i wyjaśnienia zapytania.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 font-serif">§ 5. Jakie masz prawa?</h2>
            <p className="mb-4">W każdej chwili masz prawo do:</p>
            <div className="grid md:grid-cols-2 gap-4">
              {['Dostępu do swoich danych', 'Sprostowania danych', 'Usunięcia danych ("prawo do bycia zapomnianym")', 'Ograniczenia przetwarzania'].map((right, idx) => (
                <div key={idx} className="bg-stone-50 p-4 rounded-2xl border border-stone-100 flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  {right}
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm italic">Masz również prawo wniesienia skargi do Prezesu Urzędu Ochrony Danych Osobowych (PUODO).</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 font-serif">§ 6. Pliki Cookies (Ciasteczka)</h2>
            <p>Strona odgruzujmy.pl wykorzystuje pliki cookies w celu:</p>
            <ul className="mt-4 space-y-2 pl-6 list-disc">
              <li>Prawidłowego działania koszyka i procesu zakupu.</li>
              <li>Analizy statystyk odwiedzin.</li>
            </ul>
            <p className="mt-4 p-6 bg-emerald-50/50 rounded-3xl text-sm border border-emerald-100">Możesz w każdej chwili zablokować cookies w ustawieniach swojej przeglądarki, jednak może to utrudnić zakupy w Sklepie.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

const CheckoutPage = ({ onGoBack, onNavigate }: { onGoBack: () => void, onNavigate: (page: 'terms' | 'privacy') => void }) => {
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [agreedPrivacy, setAgreedPrivacy] = useState(false);

  const handleStripeRedirect = () => {
    if (agreedTerms && agreedPrivacy) {
      window.location.href = 'https://buy.stripe.com/eVq5kD15E9g56zV8E5bwk00';
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-6xl mx-auto">
      <button 
        onClick={onGoBack}
        className="inline-flex items-center gap-2 text-stone-400 hover:text-emerald-800 transition-colors mb-10 font-bold uppercase tracking-widest text-xs"
      >
        <ArrowLeft size={16} /> Powrót do oferty
      </button>

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Consents */}
        <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-[3rem] shadow-sm border border-stone-100">
          <h1 className="text-3xl md:text-4xl font-serif text-stone-900 mb-10">Zatwierdź zamówienie</h1>
          
          <div className="space-y-8">
            <p className="text-stone-500 font-light leading-relaxed">
              Dane bilingowe oraz adres e-mail do wysyłki ebooka podasz w kolejnym kroku, na bezpiecznej stronie operatora płatności Stripe. Tutaj prosimy jedynie o zatwierdzenie regulaminów.
            </p>

            <div className="pt-6 space-y-6">
              <div className="flex items-start gap-4 group cursor-pointer bg-stone-50 p-6 rounded-3xl border border-stone-100 hover:bg-white transition-all" onClick={() => setAgreedTerms(!agreedTerms)}>
                <div className={`mt-1 shrink-0 w-8 h-8 rounded-xl border-2 transition-all flex items-center justify-center ${agreedTerms ? 'bg-emerald-600 border-emerald-600' : 'border-stone-200 bg-white'}`}>
                  {agreedTerms && <CheckCircle className="text-white" size={18} />}
                </div>
                <p className="text-sm text-stone-600 leading-snug">
                  Akceptuję <button onClick={(e) => { e.stopPropagation(); onNavigate('terms'); }} className="text-emerald-800 font-bold underline hover:text-emerald-600">Regulamin Sklepu</button> oraz potwierdzam zapoznanie się z informacjami o braku prawa do odstąpienia od umowy w przypadku treści cyfrowych.
                </p>
              </div>

              <div className="flex items-start gap-4 group cursor-pointer bg-stone-50 p-6 rounded-3xl border border-stone-100 hover:bg-white transition-all" onClick={() => setAgreedPrivacy(!agreedPrivacy)}>
                <div className={`mt-1 shrink-0 w-8 h-8 rounded-xl border-2 transition-all flex items-center justify-center ${agreedPrivacy ? 'bg-emerald-600 border-emerald-600' : 'border-stone-200 bg-white'}`}>
                  {agreedPrivacy && <CheckCircle className="text-white" size={18} />}
                </div>
                <p className="text-sm text-stone-600 leading-snug">
                  Akceptuję <button onClick={(e) => { e.stopPropagation(); onNavigate('privacy'); }} className="text-emerald-800 font-bold underline hover:text-emerald-600">Politykę Prywatności</button> i wyrażam zgodę na przetwarzanie moich danych w celu realizacji zamówienia.
                </p>
              </div>
            </div>

            <button 
              onClick={handleStripeRedirect}
              className={`w-full py-8 rounded-[2rem] font-black text-xl transition-all flex items-center justify-center gap-4 mt-8 shadow-xl ${agreedTerms && agreedPrivacy ? 'gold-gradient text-white hover:scale-[1.02] shadow-emerald-200' : 'bg-stone-100 text-stone-400 cursor-not-allowed opacity-60'}`}
              disabled={!(agreedTerms && agreedPrivacy)}
            >
              CHCĘ ODZYSKAĆ SPOKÓJ <CreditCard size={24} />
            </button>
            
            <div className="flex items-center justify-center gap-6 mt-8">
               <div className="flex items-center gap-2 text-stone-300">
                 <Lock size={14} />
                 <span className="text-[10px] font-black uppercase tracking-widest">SSL SECURE</span>
               </div>
               <div className="flex items-center gap-2 text-stone-300">
                 <ShieldCheck size={14} />
                 <span className="text-[10px] font-black uppercase tracking-widest">STRIPE PAYMENTS</span>
               </div>
            </div>
          </div>
        </div>

        {/* Right Column: Summary */}
        <div className="lg:col-span-5 space-y-8">
           <div className="bg-emerald-950 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-800/20 rounded-full blur-[60px]"></div>
             <h2 className="text-2xl font-serif mb-8 text-emerald-100">Podsumowanie</h2>
             
             <div className="space-y-6">
                <div className="flex justify-between items-start gap-4 border-b border-white/10 pb-6">
                   <div className="flex items-start gap-4">
                     <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 shrink-0">
                       <BookOpen size={24} className="text-emerald-400" />
                     </div>
                     <div>
                       <h4 className="font-bold leading-tight text-sm">Ebook: Odgruzuj Twoje Życie</h4>
                       <p className="text-[10px] text-stone-400 mt-1 uppercase tracking-widest font-black">Pakiet Premium</p>
                     </div>
                   </div>
                   <span className="font-bold text-sm">69,00 PLN</span>
                </div>

                <div className="flex justify-between items-center text-emerald-400 py-2">
                   <div className="flex items-center gap-2">
                     <Sparkles size={16} />
                     <span className="text-sm font-bold italic">Bonus: Strategia Nowej Szafy</span>
                   </div>
                   <span className="text-xs font-black uppercase tracking-widest">Darmowy</span>
                </div>

                <div className="pt-6 mt-6 border-t border-white/20">
                   <div className="flex justify-between items-end">
                      <span className="text-stone-400 font-bold uppercase tracking-[0.2em] text-[10px]">RAZEM:</span>
                      <div className="text-right">
                         <p className="text-stone-500 line-through text-xs font-light mb-1">297,00 PLN</p>
                         <p className="text-4xl font-serif font-black text-emerald-50 leading-none">69,00 PLN</p>
                      </div>
                   </div>
                </div>
             </div>

             <div className="mt-10 p-6 bg-emerald-900/40 rounded-3xl border border-emerald-800/50 flex items-center gap-4">
                <div className="bg-emerald-500/20 p-3 rounded-full">
                   <Download size={20} className="text-emerald-400" />
                </div>
                <div>
                   <p className="text-[11px] font-black uppercase tracking-widest text-emerald-400 leading-none mb-1">Dostawa cyfrowa</p>
                   <p className="text-xs text-emerald-50/60 font-light">Ebook trafi na maila po płatności.</p>
                </div>
             </div>
           </div>
           
           <div className="p-8 border-2 border-dashed border-stone-200 rounded-[2.5rem] flex flex-col items-center text-center gap-4">
             <ShieldAlert className="text-stone-300" size={32} />
             <p className="text-xs text-stone-400 leading-relaxed font-light">
               Twój proces płatności jest chroniony. Nie przechowujemy Twoich danych finansowych.
             </p>
           </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'terms' | 'privacy' | 'checkout'>('home');
  const { minutes, seconds, totalSeconds } = useCountdown(15);
  const [showSticky, setShowSticky] = useState(false);
  const [viewers, setViewers] = useState(54);

  useEffect(() => {
    const handleScroll = () => setShowSticky(window.scrollY > 800);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    const interval = setInterval(() => {
      setViewers(prev => prev + (Math.random() > 0.5 ? 1 : -1));
    }, 4500);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);
  
  const isUrgent = totalSeconds < 300;

  const navigateTo = (page: 'home' | 'terms' | 'privacy' | 'checkout') => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToFinalCta = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (currentPage !== 'home') {
      navigateTo('home');
      setTimeout(() => {
        document.getElementById('final-cta-anchor')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById('final-cta-anchor')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] selection:bg-emerald-100 selection:text-emerald-900 font-sans antialiased text-stone-800 overflow-x-hidden">
      
      {/* Sticky Mobile CTA - only on home */}
      {currentPage === 'home' && (
        <div className={`fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-xl border-t border-stone-100 z-[100] transition-all duration-700 md:hidden flex items-center justify-between gap-4 ${showSticky ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-rose-600 leading-none mb-1">CENA TYLKO DZIŚ</span>
            <span className="text-lg font-black text-emerald-950">69,00 PLN</span>
          </div>
          <button onClick={() => navigateTo('checkout')} className="flex-1 bg-emerald-800 text-white py-4 rounded-xl font-black flex items-center justify-center gap-2 shadow-lg shadow-emerald-100 text-sm active:scale-95 uppercase tracking-tighter">
            CHCĘ SPOKÓJ <ArrowRight size={16} />
          </button>
        </div>
      )}

      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-stone-100 h-16 flex items-center justify-center">
        <button onClick={() => navigateTo('home')} className="text-xl font-serif font-bold tracking-tight text-emerald-900">
          odgruzuj<span className="text-stone-400">.</span>
        </button>
      </nav>

      {currentPage === 'home' && (
        <>
          {/* Hero Section */}
          <section className="pt-32 pb-24 px-6 relative">
            <div className="max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 px-5 py-2.5 rounded-full mb-10 font-black text-[11px] uppercase tracking-[0.2em] border border-emerald-100 shadow-sm">
                  <Sparkles size={14} className="animate-pulse" />
                  <span>Program odzyskiwania kobiecej wolności</span>
                </div>
                <h1 className="text-[3rem] md:text-8xl font-serif text-stone-900 leading-[1] mb-12 tracking-tight">
                  Odzyskaj Siebie spod warstwy <span className="text-emerald-800 italic underline decoration-emerald-200 decoration-[6px] underline-offset-[12px]">obowiązków</span>.
                </h1>
                <p className="text-xl md:text-3xl text-stone-600 mb-14 leading-relaxed max-w-2xl mx-auto font-light">
                  Twój dom powinien być azylem, nie drugim etatem. Poznaj system, który uwalnia od nadmiaru – rzeczy, myśli i wiecznego "muszę".
                </p>
                <div className="flex flex-col items-center gap-8">
                  <button 
                    onClick={() => scrollToFinalCta()} 
                    className="cta-pulse w-full md:w-auto inline-block gold-gradient text-white px-14 py-8 rounded-[2rem] text-2xl font-black shadow-[0_25px_50px_-12px_rgba(16,185,129,0.4)] text-center hover:scale-105 active:scale-95 transition-all uppercase tracking-tight"
                  >
                    ZACZNIJ ZMIANĘ TERAZ
                  </button>
                  <div className="flex flex-wrap justify-center gap-8 text-stone-400 text-[11px] font-black uppercase tracking-[0.25em]">
                    <span className="flex items-center gap-3"><CheckCircle size={16} className="text-emerald-500" /> Bestseller 2024</span>
                    <span className="flex items-center gap-3"><CheckCircle size={16} className="text-emerald-500" /> 5,200+ czytelniczek</span>
                  </div>
                </div>
            </div>
          </section>

          {/* Narrative Section */}
          <AnimatedSection className="py-24 px-6 bg-white border-y border-stone-100">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-serif mb-10 leading-tight text-stone-900">Jesteś rozwiązaniem na większość swoich problemów.</h2>
              <p className="text-lg md:text-xl text-stone-600 mb-16 font-light leading-relaxed">
                Ebook "Odgruzuj Twoje Życie" to nie tylko poradnik o sprzątaniu. To Twój osobisty system zarządzania energią i czasem, stworzony dla kobiet, które czują, że ich tożsamość gubi się w natłoku codzienności.
              </p>
              <div className="grid md:grid-cols-3 gap-8 text-left">
                {[
                  { icon: <Smile className="text-emerald-600 mb-4" size={32} />, title: "Lekkość bytu", text: "Twoje otoczenie milknie, umysł znajduje przestrzeń na kreatywność i spokój." },
                  { icon: <Zap className="text-emerald-600 mb-4" size={32} />, title: "Dodatkowa godzina", text: "Eliminujemy mikro-decyzje, które wysysają energię. Czas na jogę lub książkę." },
                  { icon: <Heart className="text-emerald-600 mb-4" size={32} />, title: "Koniec wstydu", text: "Poczuj dumę ze swojej przestrzeni. Koniec z nerwowym sprzątaniem przed gośćmi." }
                ].map((item, idx) => (
                  <div key={idx} className="p-8 rounded-3xl bg-stone-50 border border-stone-100 hover:shadow-xl transition-all duration-300">
                    {item.icon}
                    <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                    <p className="text-sm text-stone-500 leading-relaxed font-light">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Quiz Section */}
          <AnimatedSection className="py-24 bg-stone-50 px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-serif mb-16 text-stone-900 leading-tight tracking-tight">Zanim przejdziesz dalej... <br/><span className="text-emerald-800">Sprawdź swój poziom przeciążenia</span></h2>
              <OverstimulationQuiz onFinish={() => scrollToFinalCta()} />
            </div>
          </AnimatedSection>

          {/* Opinions Section */}
          <AnimatedSection className="py-24 bg-white px-6">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-serif mb-6 text-stone-900">Głosy kobiet, które już odgruzowały swoje życie</h2>
                <div className="flex justify-center items-center gap-2 text-emerald-600 font-bold uppercase tracking-[0.2em] text-[10px]">
                  <TrendingUp size={16} /> Ponad 5,200 zadowolonych czytelniczek
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                <TestimonialCard 
                  name="Marta" age={32} 
                  content="Zawsze myślałam, że potrzebuję większego domu. Dzięki temu systemowi odkryłam, że potrzebowałam po prostu mniej rzeczy. Odzyskałam spokój." 
                />
                <TestimonialCard 
                  name="Anna" age={29} 
                  content="Planer szafy to złoto! Rano ubieram się w 2 minuty i czuję się świetnie. Ebook otworzył mi oczy na to, ile energii marnowałam na bałagan." 
                />
                <TestimonialCard 
                  name="Katarzyna" age={38} 
                  content="Metoda 15 minut uratowała moją codzienność przy dwójce dzieci. Dom w końcu wygląda tak, jak zawsze chciałam, a ja mam czas na kawę." 
                />
              </div>
            </div>
          </AnimatedSection>

          {/* Content Section */}
          <section className="py-24 bg-stone-900 text-white px-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-800/20 rounded-full blur-[100px] -z-0"></div>
            <div className="max-w-5xl mx-auto relative z-10">
              <AnimatedSection className="text-center mb-16">
                <h2 className="text-3xl md:text-6xl font-serif mb-6 text-emerald-100 leading-tight">Twój pakiet do wolności</h2>
                <p className="text-stone-400 text-lg md:text-xl font-light">Wszystko, czego potrzebujesz, by zacząć żyć lżej.</p>
              </AnimatedSection>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
                <AnimatedSection className="bg-white/5 border border-white/10 p-10 rounded-[40px] shadow-2xl hover:bg-white/10 transition-colors group">
                  <BookOpen className="text-emerald-400 mb-8 group-hover:scale-110 transition-transform" size={48} />
                  <h3 className="text-2xl font-serif mb-4 leading-tight">EBOOK: Odgruzuj Twoje Życie (PDF)</h3>
                  <p className="text-stone-400 text-base leading-relaxed mb-8 font-light">
                    Ponad 20 stron merytorycznej wiedzy. Od psychologii posiadania, po gotowe schematy porządkowania pokój po pokoju.
                  </p>
                  <ul className="space-y-4 text-stone-200 text-sm">
                    <li className="flex items-center gap-3"><CheckCircle size={18} className="text-emerald-500" /> Metoda 15 minut dla zabieganych</li>
                    <li className="flex items-center gap-3"><CheckCircle size={18} className="text-emerald-500" /> Detoks od szumu wizualnego</li>
                    <li className="flex items-center gap-3"><CheckCircle size={18} className="text-emerald-500" /> Uwalnianie 'Mental Load'</li>
                  </ul>
                </AnimatedSection>

                <AnimatedSection className="bg-emerald-800/20 border-2 border-emerald-500/40 p-10 rounded-[40px] relative overflow-hidden shadow-2xl group">
                  <div className="absolute top-6 right-6 bg-emerald-500 text-white text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">PREZENT</div>
                  <Layout className="text-emerald-300 mb-8 group-hover:scale-110 transition-transform" size={48} />
                  <h3 className="text-2xl font-serif mb-4 text-emerald-100">PLANER: Strategia Nowej Szafy</h3>
                  <p className="text-emerald-50/70 text-base leading-relaxed mb-8 font-light">
                    Zbuduj garderobę, która dodaje Ci pewności siebie. Koniec z 'nie mam się w co ubrać'.
                  </p>
                  <div className="bg-emerald-900/40 p-6 rounded-3xl border border-emerald-700/50">
                    <p className="text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-4">Wartość: 79 PLN — Dla Ciebie: 0 PLN</p>
                    <ul className="space-y-3 text-sm text-emerald-50">
                      <li className="flex items-center gap-3 font-light"><Sparkles size={16} className="text-emerald-400" /> Kalendarz Odnowy 14-dniowej</li>
                      <li className="flex items-center gap-3 font-light"><Sparkles size={16} className="text-emerald-400" /> Selekcja ubrań krok po kroku</li>
                    </ul>
                  </div>
                </AnimatedSection>
              </div>

              {/* PRICING BLOCK */}
              <div id="final-cta-anchor" className="scroll-mt-32">
              <AnimatedSection className="max-w-2xl mx-auto">
                <div className="bg-white text-stone-900 rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.6)] overflow-hidden border-[6px] border-emerald-500/10 text-center">
                  
                  <div className={`px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6 border-b border-stone-100 ${isUrgent ? 'bg-rose-50' : 'bg-emerald-50/50'}`}>
                    <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
                      <Timer size={32} className={isUrgent ? 'text-rose-600 animate-pulse' : 'text-emerald-800'} />
                      <div className="flex flex-col items-center md:items-start">
                        <span className="text-[11px] font-black uppercase tracking-[0.2em] text-stone-500">Promocja kończy się za:</span>
                        <div className="font-timer text-3xl md:text-5xl leading-none text-stone-900">
                          {minutes}:{seconds}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl shadow-sm border border-stone-100">
                        <Eye size={18} className="text-rose-500" />
                        <span className="text-sm font-bold tracking-tight text-stone-600">
                            <span className="text-rose-600">{viewers} osób</span> ogląda teraz
                        </span>
                    </div>
                  </div>

                  <div className="p-8 md:p-16">
                    <div className="flex justify-center items-center gap-3 mb-4">
                       <div className="h-[1px] w-6 bg-stone-200"></div>
                       <p className="text-stone-300 line-through text-xl md:text-2xl font-light italic">297,00 PLN</p>
                       <div className="h-[1px] w-6 bg-stone-200"></div>
                    </div>
                    
                    <div className="text-[5.5rem] md:text-[9rem] font-serif font-black text-emerald-950 leading-none tracking-tighter mb-8 flex items-start justify-center">
                      69<span className="text-2xl md:text-3xl mt-4 md:mt-6 ml-1 md:ml-2 opacity-40 font-black uppercase tracking-widest">PLN</span>
                    </div>

                    <div className="inline-flex items-center justify-center gap-3 px-8 py-3 rounded-full mb-12 bg-rose-600 text-white animate-bounce shadow-lg shadow-rose-200 mx-auto">
                        <Package size={18} />
                        <span className="text-xs font-black uppercase tracking-widest">Ostatnie 7 sztuk w tej cenie!</span>
                    </div>

                    <div className="space-y-6 mb-14 bg-stone-50 p-6 md:p-8 rounded-[2rem] border border-stone-100 max-w-md mx-auto">
                      <div className="flex flex-col items-center text-center gap-2">
                        <CheckCircle size={24} className="text-emerald-600 mb-1" />
                        <span className="text-lg md:text-xl font-black text-stone-900 leading-tight">Ebook "Odgruzuj Twoje Życie"</span>
                        <span className="text-xs text-stone-500 font-light italic">Format PDF — Dostęp 24/7</span>
                      </div>
                      <div className="flex flex-col items-center text-center gap-2">
                        <CheckCircle size={24} className="text-emerald-600 mb-1" />
                        <span className="text-lg md:text-xl font-black text-stone-900 leading-tight">BONUS: Planer Nowej Szafy</span>
                        <span className="text-xs text-emerald-600 font-bold uppercase tracking-widest">(DARMOWY TYLKO DZIŚ)</span>
                      </div>
                      <div className="flex flex-col items-center text-center gap-2">
                        <CheckCircle size={24} className="text-emerald-600 mb-1" />
                        <span className="text-lg md:text-xl font-black text-stone-900 leading-tight">Dożywotnie aktualizacje</span>
                      </div>
                    </div>

                    <button 
                        onClick={() => navigateTo('checkout')}
                        className="w-full gold-gradient text-white py-8 md:py-10 rounded-3xl text-xl md:text-3xl font-black shadow-[0_30px_60px_-15px_rgba(6,78,59,0.5)] hover:scale-[1.03] active:scale-[0.98] transition-all flex items-center justify-center gap-4 mb-12 group uppercase tracking-tight"
                    >
                      <span className="w-full text-center">CHCĘ ODZYSKAĆ SPOKÓJ</span>
                      <ArrowRight size={32} className="shrink-0 hidden md:block group-hover:translate-x-3 transition-transform" />
                    </button>

                    <div className="flex flex-col items-center gap-8">
                      <div className="grid grid-cols-2 gap-4 md:gap-8 w-full border-y border-stone-100 py-8">
                          <div className="flex flex-col items-center justify-center gap-2">
                              <ShieldCheck size={28} className="text-emerald-800" />
                              <span className="text-[10px] md:text-[11px] font-black uppercase tracking-widest leading-tight text-stone-500">Bezpieczna<br/>Płatność SSL</span>
                          </div>
                          <div className="flex flex-col items-center justify-center gap-2">
                              <Download size={28} className="text-emerald-800" />
                              <span className="text-[10px] md:text-[11px] font-black uppercase tracking-widest leading-tight text-stone-500">Natychmiastowa<br/>Wysyłka 24/7</span>
                          </div>
                      </div>
                      <div className="flex items-center justify-center gap-3 text-stone-300 text-center">
                        <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em]">100% Gwarancja Satysfakcji lub zwrot środków</span>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <AnimatedSection className="py-24 bg-stone-50 px-6">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-serif mb-12 text-center text-stone-900 leading-tight">Częste pytania</h2>
              <div className="bg-white p-8 md:p-14 rounded-[48px] shadow-sm border border-stone-100">
                <FaqItem 
                  question="Czy system zadziała, jeśli mam mało wolnego czasu?" 
                  answer="Zdecydowanie tak! System opiera się na 'mikro-nawykach' i 15-minutowych sesjach, które wkomponujesz w najbardziej napięty grafik." 
                />
                <FaqItem 
                  question="Kiedy otrzymam dostęp do ebooka?" 
                  answer="Dostęp jest natychmiastowy. Link do pobrania plików PDF otrzymasz na maila od razu po opłaceniu zamówienia." 
                />
                <FaqItem 
                  question="W jakim formacie otrzymam pliki?" 
                  answer="Wszystkie materiały są w formacie PDF. Możesz je otwierać na każdym smartfonie, tablecie lub komputerze." 
                />
                <FaqItem 
                  question="Czy płatność jest bezpieczna?" 
                  answer="Tak, korzystamy z certyfikowanych operatorów płatności. Wszystkie połączenia są szyfrowane certyfikatem SSL klasy bankowej." 
                />
                <FaqItem 
                  question="Czy otrzymam darmowe aktualizacje ebooka?" 
                  answer="Tak! Jeśli w przyszłości zaktualizujemy ebooka o nowe treści, otrzymasz link do nowej wersji całkowicie za darmo." 
                />
                <FaqItem 
                  question="Co jeśli ebook nie spełni moich oczekiwań?" 
                  answer="Wierzymy w jakość naszych treści. Jeśli uznasz, że system do Ciebie nie trafia, napisz do nas w ciągu 14 dni - Twoja satysfakcja jest priorytetem." 
                />
              </div>
            </div>
          </AnimatedSection>
        </>
      )}

      {currentPage === 'terms' && (
        <TermsPage onGoBack={() => navigateTo('home')} />
      )}

      {currentPage === 'privacy' && (
        <PrivacyPage onGoBack={() => navigateTo('home')} />
      )}

      {currentPage === 'checkout' && (
        <CheckoutPage 
          onGoBack={() => navigateTo('home')} 
          onNavigate={(page) => navigateTo(page)}
        />
      )}

      {/* Footer */}
      <footer className="bg-stone-900 py-24 px-6 text-center text-white relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-emerald-800 to-emerald-500 opacity-50"></div>
        <div className="mb-14">
          <button onClick={() => navigateTo('home')} className="text-3xl font-serif font-black tracking-tighter text-emerald-400">
            odgruzuj<span className="text-white/20">.</span>
          </button>
        </div>
        <div className="flex justify-center gap-10 mb-16 text-stone-400 text-[10px] font-black uppercase tracking-[0.2em]">
          <button onClick={() => navigateTo('terms')} className="hover:text-emerald-400 transition-colors uppercase">Regulamin</button>
          <button onClick={() => navigateTo('privacy')} className="hover:text-emerald-400 transition-colors uppercase">Prywatność</button>
          <a href="#" className="hover:text-emerald-400 transition-colors">Kontakt</a>
        </div>
        <div className="text-stone-700 text-[9px] uppercase tracking-[0.5em] font-black">
          &copy; {new Date().getFullYear()} Odgruzuj Twoje Życie. System stworzony dla Twojego spokoju.
        </div>
      </footer>
    </div>
  );
};

export default App;
