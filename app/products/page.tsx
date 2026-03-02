import Navbar from "../components/Navbar";
import ProductsList from "./ProductsList";

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <ProductsList />
    </div>
  );
}
