import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { ArrowRight, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import PricingModal from "./PricingModal";
import { checkUser } from "@/lib/checkUser";
import { PLANS } from "@/lib/constants";
import { Plan } from "@/types/plans";

type navitem = {
  text: string;
  url: string;
};

const navitems: navitem[] = [
  {
    text: "home",
    url: "/",
  },
  {
    text: "home",
    url: "/",
  },
  {
    text: "home",
    url: "/",
  },
  {
    text: "home",
    url: "/",
  },
  {
    text: "home",
    url: "/",
  },
  {
    text: "home",
    url: "/",
  },
];

async function Header() {
  const user = await checkUser();

  return (
    <header className="w-full fixed top-0 left-0 z-50 h-20 border-b border-white/6 bg-white/7 backdrop-blur-md">
      <nav className="mx-auto flex h-full max-w-7xl justify-between px-4 sm:px-6">
        <Link href="/">
          <Image
            src={"/fetcher-logo.png"}
            alt="Fetcher logo"
            width={200}
            height={200}
            className="h-20 w-auto rounded-md"
          ></Image>
        </Link>

        <div className="flex items-center gap-5">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <Button className="bg-white/10 hover:bg-white hover:text-green-500 text-white rounded-full font-semibold text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer active:scale-95">
                Sign in
              </Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button className="bg-green-400 hover:bg-green-600 text-white rounded-full font-semibold text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer active:scale-95">
                Sign Up
                <ArrowRight />
              </Button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            {navitems.map((item) => (
              <Link
                key={item.text}
                href={item.url}
                className="text-[13px] font-medium text-white/40 transition-colors hover:text-white/80"
              >
                {item.text}
              </Link>
            ))}
            {user && (
              <PricingModal>
                <span className="cursor-pointer inline-flex h-8 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 text-xs text-white/70">
                  <Zap className="h-3 w-3 fill-white/70" />
                  {user.credits}/{PLANS[user?.plan as Plan].credits} credits
                </span>
              </PricingModal>
            )}
            <UserButton />
          </Show>
        </div>
      </nav>
    </header>
  );
}

export default Header;
