import { useState } from "react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import ErrorState from "../components/ui/ErrorState";
import InputField from "../components/ui/InputField";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import Modal from "../components/ui/Modal";
import PageHeader from "../components/ui/PageHeader";
import StatusBadge from "../components/ui/StatusBadge";
import { useAuth } from "../context/AuthContext";
import useAsyncData from "../hooks/useAsyncData";
import {
  createEquipment,
  fetchEquipmentRentals,
  rentEquipment,
} from "../services/api";

const emptyEquipment = {
  name: "",
  type: "",
  description: "",
  rentalPricePerDay: "",
  location: "",
};

function EquipmentRentalPage() {
  const { user } = useAuth();
  const rentals = useAsyncData(fetchEquipmentRentals);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(emptyEquipment);
  const [actionError, setActionError] = useState("");
  const [activeRentalId, setActiveRentalId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleCreateEquipment = () => {
    const submit = async () => {
      if (
        !formData.name ||
        !formData.type ||
        !formData.rentalPricePerDay ||
        !formData.location
      ) {
        setActionError("Please complete all required equipment fields.");
        return;
      }

      setSubmitting(true);
      setActionError("");

      try {
        await createEquipment({
          ...formData,
          rentalPricePerDay: Number(formData.rentalPricePerDay),
        });
        setFormData(emptyEquipment);
        setIsModalOpen(false);
        rentals.refetch();
      } catch (error) {
        setActionError(error.message);
      } finally {
        setSubmitting(false);
      }
    };

    submit();
  };

  const handleRent = async (equipmentId) => {
    setActiveRentalId(equipmentId);
    setActionError("");

    try {
      await rentEquipment(equipmentId, 1);
      rentals.refetch();
    } catch (error) {
      setActionError(error.message);
    } finally {
      setActiveRentalId("");
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Shared Mechanization"
        title="Equipment rental"
        description="Compare tool availability, add farmer-owned equipment, and create rental bookings through the backend."
        actions={
          user?.role === "farmer" ? (
            <Button onClick={() => setIsModalOpen(true)}>List equipment</Button>
          ) : null
        }
      />

      {actionError && (
        <div className="mb-6">
          <ErrorState message={actionError} />
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        {rentals.loading && (
          <div className="lg:col-span-2">
            <Card>
              <LoadingSpinner label="Loading equipment inventory..." />
            </Card>
          </div>
        )}

        {!rentals.loading && rentals.error && (
          <div className="lg:col-span-2">
            <ErrorState message={rentals.error} onRetry={rentals.refetch} />
          </div>
        )}

        {!rentals.loading &&
          !rentals.error &&
          (rentals.data.length === 0 ? (
            <div className="lg:col-span-2">
              <Card>
                <div className="rounded-3xl border border-dashed border-white/10 bg-slate-950/40 p-6 text-sm text-slate-400">
                  No equipment listings are available yet.
                </div>
              </Card>
            </div>
          ) : (
            rentals.data.map((item) => (
              <Card
                key={item.id}
                title={item.equipment}
                subtitle={`${item.type} • Owned by ${item.owner} • ${item.location}`}
                action={<StatusBadge label={item.availability} tone="success" />}
              >
                <p className="mb-5 text-sm text-slate-400">
                  {item.description || "Equipment shared through the rural rental network."}
                </p>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-400">Rental rate</p>
                    <p className="mt-2 text-3xl font-semibold text-white">{item.rate}</p>
                  </div>
                  {user?.role === "buyer" && (
                    <Button
                      variant="secondary"
                      disabled={activeRentalId === item.id}
                      onClick={() => handleRent(item.id)}
                    >
                      {activeRentalId === item.id ? "Booking..." : "Rent for 1 day"}
                    </Button>
                  )}
                </div>
              </Card>
            ))
          ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        title="Add equipment listing"
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateEquipment}
        submitText={submitting ? "Publishing..." : "Publish equipment"}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <InputField
            label="Equipment Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Mahindra Tractor 575"
          />
          <InputField
            label="Type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            placeholder="Tractor"
          />
          <InputField
            label="Rental Price Per Day"
            name="rentalPricePerDay"
            value={formData.rentalPricePerDay}
            onChange={handleChange}
            placeholder="2200"
          />
          <InputField
            label="Location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Nalanda"
          />
          <div className="sm:col-span-2">
            <InputField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="45 HP tractor in good condition"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default EquipmentRentalPage;
