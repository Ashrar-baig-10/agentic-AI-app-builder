import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { GrayTitle, GreenTitle } from "./Reusables";
import { PricingTable } from "@clerk/nextjs";

interface PricingModalProps {
  children?: React.ReactNode;
  reason?: "credits" | "upgrade";
}
function PricingModal({ children, reason = "upgrade" }: PricingModalProps) {
  const title =
    reason === "credits" ? "Uh Oh, Out of credits" : "Upgrade your plan";
  const desc =
    reason === "credits"
      ? "You have used up all your credits. Upgrade to continue building."
      : "Choose a plan that fits your needs";
  return (
    <Dialog>
      <DialogTrigger>{children}</DialogTrigger>
      <DialogContent className="border-white/8 bg-[#0f0f0f] p-0 text-white  sm:max-w-6xl max-h-[90dvh] overflow-y-auto">
        <DialogHeader className="px-6 pt-6 pb-2">
          <DialogTitle>
            <GreenTitle classname="text-4xl">{title}</GreenTitle>
          </DialogTitle>
          <DialogDescription>
            <GrayTitle classname="text-3xl">{desc}</GrayTitle>
          </DialogDescription>
        </DialogHeader>
        <div className="px-6 pb-6">
          <PricingTable
            checkoutProps={{
              appearance: {
                elements: {
                  drawerRoot: {
                    zIndex: 2000,
                  },
                },
              },
            }}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default PricingModal;
