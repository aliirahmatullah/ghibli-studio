import { Button, Card } from "flowbite-react";
import { Link } from "react-router-dom";

export default function CardPeople({ item }) {
  if (!item) return null;

  return (
    <Card className="max-w-sm flex flex-col justify-between h-full">
      <div className="flex-1">
        <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          {item.name}
        </h5>
        <div className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-400">
          <p>
            <strong>Age:</strong> {item.age}
          </p>
          <p>
            <strong>Gender:</strong> {item.gender}
          </p>
          <p>
            <strong>Eye Color:</strong> {item.eye_color}
          </p>
          <p>
            <strong>Hair Color:</strong> {item.hair_color}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <Link to={`/peoples/${item.id}`}>
          <Button className="w-full bg-linear-to-br from-green-400 to-purple-600 text-white hover:bg-linear-to-b1 focus:ring-green-200 dark:focus:ring-green-800">
            Character Details
            <svg
              className="-mr-1 ml-2 h-4 w-4"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Button>
        </Link>
      </div>
    </Card>
  );
}
