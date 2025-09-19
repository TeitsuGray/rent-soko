import { useParams } from "react-router-dom";
import { listings } from "../features/listings/listingsApi";
export default function ListingDetailsPage(){
  const { id } = useParams();
  const listing = listings.find(l => l.id === parseInt(id));
  if(!listing) return <p>Listing not found</p>;
  return (
    <div className="max-w-4xl mx-auto">
      <img src={listing.image} className="w-full h-72 object-cover rounded-lg mb-4" alt={listing.title}/>
      <h1 className="text-3xl font-bold">{listing.title}</h1>
      <p className="text-gray-600">{listing.location}</p>
      <p className="text-blue-600 font-bold mt-2">₵{listing.price} / month</p>
    </div>
  );
}