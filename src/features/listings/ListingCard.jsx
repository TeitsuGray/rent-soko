import { Link } from "react-router-dom";
export default function ListingCard({ id, title, price, location, image }) {
  return (
    <Link to={`/listing/${id}`}>
      <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg">
        <img src={image} alt={title} className="w-full h-44 object-cover" />
        <div className="p-3">
          <h3 className="font-semibold">{title}</h3>
          <p className="text-gray-600">{location}</p>
          <p className="text-blue-600 font-bold mt-2">₵{price} / month</p>
        </div>
      </div>
    </Link>
  );
}
