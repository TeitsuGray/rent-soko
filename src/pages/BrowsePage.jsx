import ListingCard from "../features/listings/ListingCard";
import { listings } from "../features/listings/listingsApi";
export default function BrowsePage(){
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Browse Listings</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {listings.map(l => <ListingCard key={l.id} {...l} />)}
      </div>
    </div>
  );
}