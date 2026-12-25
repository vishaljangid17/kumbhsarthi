import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import "./FoodSection.css";

// wiki = Wikipedia page used for the photo.
// Apni photo lagani ho: public/food/ me rakho aur item me photo: "/food/jalebi.jpg" add karo.
const foods = [
  { name: "R.K. cha Pineapple Juice", wiki: "Pineapple_juice", emoji: "🍍", tag: "Thanda", text: "Samarth Juice Center, Ravivar Karanja: pineapple juice with ice cream.", place: "Samarth Juice Center, Ravivar Karanja, Nashik" },
  { name: "Budha Halwai chi Jalebi", wiki: "Jalebi", emoji: "🥨", tag: "Meetha", text: "Nashik's well-known Budha Halwai jalebi, best eaten warm.", place: "Budha Halwai, Nashik" },
  { name: "Nashik chi Misal", wiki: "Misal_pav", emoji: "🌶️", tag: "Teekha", text: "Spicy sprout curry with farsan and soft pav." },
  { name: "Vada Pav", wiki: "Vada_pav", emoji: "🍔", tag: "Street food", text: "Hot batata vada in pav with chutney." },
  { name: "Matka Kulfi", wiki: "Kulfi", emoji: "🍨", tag: "Thanda", text: "Creamy frozen dessert served in a clay pot." },
  { name: "Sabudana Vada", wiki: "Sabudana_vada", emoji: "🥔", tag: "Upvas", text: "Crunchy sago and potato vada for fasting days." },
  { name: "Dabeli", wiki: "Dabeli", emoji: "🥪", tag: "Chatpata", text: "Sweet and spicy potato filling in a toasted bun." },
  { name: "Nashik Grapes", wiki: "Grape", emoji: "🍇", tag: "Fresh", text: "Nashik is widely known as India's grape capital." },
];

function FoodCard({ food, number }) {
  const [src, setSrc] = useState(food.photo || "");

  useEffect(() => {
    if (food.photo) return;
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${food.wiki}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setSrc(data?.thumbnail?.source || ""))
      .catch(() => {});
  }, [food]);

  const maps = `https://www.google.com/maps/search/${encodeURIComponent(food.place || `${food.name} in Nashik`)}`;

  return (
    <article className="food-card">
      <div className="food-photo">
        {src ? (
          <img src={src} alt={food.name} loading="lazy" onError={() => setSrc("")} />
        ) : (
          <span aria-hidden="true">{food.emoji}</span>
        )}
        <b>{food.tag}</b>
      </div>
      <div className="food-info">
        <h3>{number}. {food.name}</h3>
        <p>{food.text}</p>
        <a href={maps} target="_blank" rel="noreferrer">
          Find nearby <ArrowRight size={15} />
        </a>
        {!food.photo && src && (
          <a className="food-credit" href={`https://en.wikipedia.org/wiki/${food.wiki}`} target="_blank" rel="noreferrer">
            Photo: Wikipedia
          </a>
        )}
      </div>
    </article>
  );
}

export default function FoodSection() {
  return (
    <section className="food-section" id="restaurants">
      <header>
        <h2>Nashik cha <span>Swaad</span></h2>
        <p>Famous bites and drinks to try during your visit.</p>
      </header>
      <div className="food-grid">
        {foods.map((food, index) => (
          <FoodCard key={food.name} food={food} number={index + 1} />
        ))}
      </div>
    </section>
  );
}