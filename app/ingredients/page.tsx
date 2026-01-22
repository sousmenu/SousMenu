import Searchbar from "@/components/common/Searchbar";
import IngredientsTable from "@/components/pages/ingredients/IngredientsTable";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";

export default function Ingredients() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between">
        <Searchbar />
        <Button
          startContent={<Plus />}
          color="primary"
          className="font-semibold"
        >
          Nuovo
        </Button>
      </div>
      <IngredientsTable />
    </div>
  );
}
