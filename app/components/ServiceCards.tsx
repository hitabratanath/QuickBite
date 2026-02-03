import ArrowIcon from "./icons/ArrowIcon";

interface ServiceCard {
  id: string;
  title: string;
  subtitle: string;
  discount: string;
  imageIcon: string;
  imageBg: string;
}

const cards: ServiceCard[] = [
  {
    id: "food-delivery",
    title: "FOOD DELIVERY",
    subtitle: "FROM RESTAURANTS",
    discount: "UPTO 60% OFF",
    imageIcon: "🍱",
    imageBg: "bg-orange-100",
  },
  {
    id: "quickmart",
    title: "QUICKMART",
    subtitle: "INSTANT GROCERY",
    discount: "UPTO 60% OFF",
    imageIcon: "🧺",
    imageBg: "bg-emerald-100",
  },
  {
    id: "dineout",
    title: "DINEOUT",
    subtitle: "EAT OUT & SAVE MORE",
    discount: "UPTO 50% OFF",
    imageIcon: "🍽️",
    imageBg: "bg-slate-100",
  },
];

export default function ServiceCards() {
  return (
    <section className="py-8 px-6 bg-green-500">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
        {cards.map((card) => (
          <div
            key={card.id}
            className="bg-white rounded-3xl p-6 shadow-lg relative overflow-hidden min-h-[260px] hover:shadow-xl transition-shadow cursor-pointer group"
          >
            {/* Title */}
            <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">
              {card.title}
            </h3>

            {/* Subtitle */}
            <p className="text-gray-400 text-sm font-medium tracking-wide mt-1">
              {card.subtitle}
            </p>

            {/* Discount Badge */}
            <p className="text-green-500 text-sm font-bold mt-4">
              {card.discount}
            </p>

            {/* Arrow Button */}
            <button className="w-11 h-11 bg-green-500 rounded-full flex items-center justify-center mt-6 group-hover:bg-green-600 transition-colors shadow-md">
              <ArrowIcon className="w-5 h-5 text-white" />
            </button>

            {/* Image */}
            <div
              className={`absolute right-0 bottom-0 w-36 h-36 ${card.imageBg} rounded-tl-3xl flex items-center justify-center`}
            >
              <span className="text-6xl">{card.imageIcon}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
