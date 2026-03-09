import CardComp from "./CardComp";
import CardPeople from "./CardPeople";

export default function CardList({ data, type, children }) {
  return (
    <div className="w-5xl block mx-auto mt-8">
      {children}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.map((item, index) =>
          type === "people" ? (
            <CardPeople key={item.id || index} item={item} />
          ) : (
            <CardComp key={item.id || index} item={item} />
          ),
        )}
      </div>
    </div>
  );
}
