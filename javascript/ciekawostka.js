const CIEKAWOSTKI = [
  "Tiramisu po włosku znaczy mniej więcej \"podnieś mnie\", bo kawa i mascarpone miały dodawać energii.",
  "Grecja ma ponad 6000 wysp i wysepek, ale zamieszkanych jest tylko około 200 z nich.",
  "Hiszpania jest największym producentem oliwy z oliwek na świecie.",
  "Włosi znają kilkaset różnych kształtów makaronu, a każdy pasuje do innego sosu.",
  "Dieta śródziemnomorska znajduje się na liście niematerialnego dziedzictwa kulturowego UNESCO.",
  "Prawdziwy parmezan (Parmigiano Reggiano) dojrzewa minimum 12 miesięcy.",
  "Paella pochodzi z regionu Walencji w Hiszpanii.",
  "W Hiszpanii churros często je się na śniadanie lub podwieczorek z gorącą czekoladą.",
  "Drzewa oliwne potrafią żyć setki lat, a niektóre nawet ponad tysiąc.",
  "Pomidory przywieziono do Europy z Ameryki dopiero w XVI wieku, więc dawni Włosi nie znali sosu pomidorowego.",
  "Hiszpańska szynka jamón ibérico może dojrzewać nawet kilka lat.",
  "Musaka to grecka zapiekanka z bakłażana, mięsa i sosu beszamelowego.",
  "Nazwa oregano pochodzi z greckiego i oznacza mniej więcej ozdobę gór.",
  "Risotto robi się z okrągłego ryżu, na przykład arborio, który uprawia się głównie na północy Włoch.",
  "Hiszpanie często jedzą obiad około 14:00, a kolację dopiero po 21:00.",
  "Baklawa składa się z cienkich warstw ciasta filo, orzechów i słodkiego syropu.",
  "Souvlaki to grecki street food, czyli szaszłyki z grillowanego mięsa podawane na wynos."
];

const PRZYCISK_CIEKAWOSTKI = document.getElementById("kraje-ciekawostka-przycisk");
const TEKST_CIEKAWOSTKI = document.getElementById("kraje-ciekawostka-tekst");
let ostatniaCiekawostka = -1;

if (PRZYCISK_CIEKAWOSTKI && TEKST_CIEKAWOSTKI) {
  PRZYCISK_CIEKAWOSTKI.addEventListener("click", () => {
    let losowa;
    do {
      losowa = Math.floor(Math.random() * CIEKAWOSTKI.length);
    } while (losowa === ostatniaCiekawostka);
    ostatniaCiekawostka = losowa;
    TEKST_CIEKAWOSTKI.textContent = CIEKAWOSTKI[losowa];
  });
}