import ArrowIcon from "./icons/ArrowIcon";

interface ServiceCard {
  id: string;
  badge: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  imageBg: string;
  imageIcon: string;
}

const cards: ServiceCard[] = [
  {
    id: "food-delivery",
    badge: "UP TO 60% OFF",
    badgeColor: "bg-green-600",
    title: "Food Delivery",
    subtitle: "FROM RESTAURANTS",
    imageBg: "bg-orange-100",
    imageIcon: "🍔",
  },
  {
    id: "grocery",
    badge: "UP TO 30% OFF",
    badgeColor: "bg-purple-600",
    title: "Quickmart",
    subtitle: "INSTANT GROCERY",
    imageBg: "bg-emerald-100",
    imageIcon: "🛒",
  },
];

export default function ServiceCards() {
  return (
    <section className="py-12 px-6 bg-green-500">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6">
        {cards.map((card) => (
          <div
            key={card.id}
            className="bg-white rounded-3xl p-6 shadow-lg flex-1 relative overflow-hidden min-h-[280px] hover:shadow-xl transition-shadow cursor-pointer"
          >
            {/* Badge */}
            <span
              className={`${card.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full`}
            >
              {card.badge}
            </span>

            {/* Content */}
            <h3 className="text-2xl font-bold text-gray-900 mt-4">
              {card.title}
            </h3>
            <p className="text-gray-500 text-sm uppercase tracking-wide mt-1">
              {card.subtitle}
            </p>

            {/* Arrow Button */}
            <button className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mt-6 hover:bg-green-600 transition-colors">
              <ArrowIcon className="w-5 h-5 text-white" />
            </button>

            {/* Image Placeholder */}
            <div
              className={`absolute right-4 bottom-4 w-32 h-32 ${card.imageBg} rounded-2xl flex items-center justify-center`}
            >
              <span className="text-5xl">{card.imageIcon}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
