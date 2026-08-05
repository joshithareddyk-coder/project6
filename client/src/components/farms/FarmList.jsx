import React from "react";
import { FarmCard } from "./FarmCard";
import { EmptyState } from "../common/EmptyState";
import { Tractor } from "lucide-react";

export function FarmList({ farms = [], onAddFarm }) {
  if (!farms || farms.length === 0) {
    return (
      <EmptyState
        icon={Tractor}
        title="No Farms Added Yet"
        description="Add your first farm profile with soil and location details to generate custom AI advisory reports."
        actionLabel="+ Add New Farm"
        onAction={onAddFarm}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {farms.map((farm) => (
        <FarmCard key={farm.id} farm={farm} />
      ))}
    </div>
  );
}
