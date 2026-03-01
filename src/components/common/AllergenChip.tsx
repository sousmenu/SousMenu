import type { Allergen } from "@/utils/constants";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AllergenChipProps {
  allergen: Allergen;
}

export default function AllergenChip({ allergen }: AllergenChipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const IconComponent = allergen.icon;

  return (
    <motion.div
      onClick={() => setIsOpen((prev) => !prev)}
      className="flex gap-1 items-center justify-center w-min h-min p-1 rounded-full cursor-pointer"
      style={{ backgroundColor: allergen.color }}
    >
      <motion.div className="flex items-center justify-center">
        <IconComponent size={16} color="#FFFFFF" />
      </motion.div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.span
            layout
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="text-xs text-background font-medium whitespace-nowrap pr-1">
              {allergen.label}
            </p>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
