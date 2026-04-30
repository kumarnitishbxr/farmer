import { useState } from "react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import ErrorState from "../components/ui/ErrorState";
import InputField from "../components/ui/InputField";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import Modal from "../components/ui/Modal";
import PageHeader from "../components/ui/PageHeader";
import SelectField from "../components/ui/SelectField";
import StatusBadge from "../components/ui/StatusBadge";
import { useAuth } from "../context/AuthContext";
import useAsyncData from "../hooks/useAsyncData";
import {
  createMarketplaceProduct,
  fetchMarketplaceProducts,
  purchaseProduct,
} from "../services/api";

const categoryOptions = [
  { value: "Seeds", label: "Seeds" },
  { value: "Fertilizer", label: "Fertilizer" },
  { value: "Organic Input", label: "Organic Input" },
];

const emptyProduct = {
  name: "",
  category: "Seeds",
  price: "",
  quantity: "",
  unit: "kg",
  location: "",
  description: "",
};

function MarketplacePage() {
  const { user } = useAuth();
  const listings = useAsyncData(fetchMarketplaceProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(emptyProduct);
  const [actionError, setActionError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [buyingProductId, setBuyingProductId] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleAddProduct = () => {
    const submit = async () => {
      if (!formData.name || !formData.price || !formData.quantity || !formData.location) {
        setActionError("Please complete all required product fields.");
        return;
      }

      setSubmitting(true);
      setActionError("");

      try {
        await createMarketplaceProduct({
          name: formData.name,
          category: formData.category,
          description: formData.description,
          price: Number(formData.price),
          quantity: Number(formData.quantity),
          unit: formData.unit,
          location: formData.location,
        });
        setFormData(emptyProduct);
        setIsModalOpen(false);
        listings.refetch();
      } catch (error) {
        setActionError(error.message);
      } finally {
        setSubmitting(false);
      }
    };

    submit();
  };

  const handleBuy = async (productId) => {
    setBuyingProductId(productId);
    setActionError("");

    try {
      await purchaseProduct({
        productId,
        quantity: 1,
      });
      listings.refetch();
    } catch (error) {
      setActionError(error.message);
    } finally {
      setBuyingProductId("");
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Commerce Hub"
        title="Marketplace"
        description="Browse marketplace listings from MongoDB and create or buy products using secure backend APIs."
        actions={
          user?.role === "farmer" ? (
            <Button onClick={() => setIsModalOpen(true)}>Add product</Button>
          ) : null
        }
      />

      <Card title="Product listings" subtitle="Live product inventory from the backend marketplace service.">
        {listings.loading && <LoadingSpinner label="Loading marketplace inventory..." />}
        {!listings.loading && listings.error && (
          <ErrorState message={listings.error} onRetry={listings.refetch} />
        )}
        {!listings.loading && !listings.error && actionError && (
          <div className="mb-4">
            <ErrorState message={actionError} />
          </div>
        )}
        {!listings.loading && !listings.error && (
          listings.data.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-white/10 bg-slate-950/40 p-6 text-sm text-slate-400">
              No products are listed yet. Farmers can add the first listing.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {listings.data.map((product) => (
                <div
                  key={product.id}
                  className="rounded-3xl border border-white/10 bg-slate-950/60 p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{product.name}</h3>
                      <p className="mt-1 text-sm text-slate-400">{product.seller}</p>
                    </div>
                    <StatusBadge label={product.category} tone="info" />
                  </div>
                  <p className="mt-4 text-sm text-slate-400">
                    {product.description || "Fresh listing from the rural marketplace."}
                  </p>
                  <div className="mt-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-400">Price</p>
                      <p className="mt-1 text-xl font-semibold text-white">{product.price}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-400">Stock</p>
                      <p className="mt-1 text-sm font-medium text-slate-200">
                        {product.stock}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate-500">{product.location}</p>
                  {user?.role === "buyer" && (
                    <Button
                      variant="secondary"
                      className="mt-5 w-full"
                      disabled={buyingProductId === product.id || product.quantity < 1}
                      onClick={() => handleBuy(product.id)}
                    >
                      {buyingProductId === product.id ? "Placing order..." : "Buy 1 unit"}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        title="Add marketplace product"
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddProduct}
        submitText={submitting ? "Publishing..." : "Publish listing"}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <InputField
            label="Product Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Premium maize seed"
          />
          <SelectField
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            options={categoryOptions}
          />
          <InputField
            label="Price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="2400"
          />
          <InputField
            label="Quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="50"
          />
          <InputField
            label="Unit"
            name="unit"
            value={formData.unit}
            onChange={handleChange}
            placeholder="kg"
          />
          <InputField
            label="Location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Patna"
          />
          <InputField
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Short product description"
          />
        </div>
      </Modal>
    </div>
  );
}

export default MarketplacePage;
