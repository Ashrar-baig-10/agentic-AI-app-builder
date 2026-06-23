"use client";

import { BubbleBackground } from "@/components/animate-ui/components/backgrounds/bubble";
import { GrayTitle, GreenTitle, SectionWrapper } from "@/components/Reusables";
import { Badge } from "@/components/ui/badge";
import { FEATURES, PLACEHOLDERS, STEPS, SUGGESTIONS } from "../lib/data";
import { PRICING_PLANS } from "@/lib/constants";
import { ChevronRight, CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";
import { PricingTable, SignInButton, useAuth, useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { isSignedIn } = useAuth();
  const { openSignIn } = useClerk();
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [prompt, setPrompt] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (isFocused || prompt) return;
    const t = setInterval(() => {
      setPlaceholderIndex((i) => (i + 1) % PLACEHOLDERS.length);
    }, 3000);
    return () => clearInterval(t);
  }, [isFocused, prompt]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [prompt]);

  const handleSuggestion = (sugg: string) => {
    if (!isSignedIn) {
      openSignIn();
      return;
    }
    setPrompt(sugg);
    textareaRef.current?.focus();
  };
  const handleSubmit = () => {
    if (!prompt.trim() || !isSignedIn) return;
    router.push(`/workspace?prompt=${encodeURIComponent(prompt.trim())}`);
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };
  return (
    <main className="min-h-screen bg-[#0a0a0a] selection:bg-white/20">
      <section className="relative flex flex-col items-center overflow-hidden px-4 pb-24 pt-24 text-center ">
        <BubbleBackground
          interactive={false}
          colors={{
            first: "255, 165, 0",
            second: "255, 0, 0",
            third: "0, 255, 255",
            fourth: "255, 192, 203",
            fifth: "192, 192, 192",
            sixth: "255,155 , 0",
          }}
          className="absolute inset-0 flex items-center justify-center rounded-xl h-full bg-blue-500/10 backdrop-blur-xl"
        />
        <Badge variant={"outline"} className="gap-2 p-4 backdrop-blur-sm">
          <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"></div>
          Powered by gemini
        </Badge>

        <h1 className="mx-auto max-w-3xl text-balance font-serif text-5xl leading-tight tracking-tight sm:text-5xl lg-text-7xl z-10">
          <GrayTitle> Forge Your dream</GrayTitle>
          <br />
          <GreenTitle> from a single prompt</GreenTitle>
        </h1>
        <p className="text-white p-4 z-10 sm:max-w-xl ">
          Describe what you want to build. AI writes the code, picks the
          packages, and render a live preview all inside a browser.
        </p>
        {/* {prompt box} */}
        <div className="relative mx-auto mt-12 w-full max-w-2xl">
          <div
            className={cn(
              "rounded-2xl border bg-[#111111] duration-200",
              isFocused
                ? "border-white/20 ring-1 ring-white/8"
                : "border-white/8",
            )}
          >
            <textarea
              ref={textareaRef}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onKeyDown={handleKeyDown}
              rows={1}
              className="w-full resize-none bg-transparent px-5 pb-4 pt-5 text-sm placeholder:text-white/20 focus:outline-none sm:text-base"
              placeholder={PLACEHOLDERS[placeholderIndex]}
            />
            <div className="flex items-center justify-between border-t border-white/6 px-4 py-2.5">
              <span className="text-xs text-white/20">
                press ⏎ to submit or shift + ⏎ to enter new line
              </span>
              {isSignedIn ? (
                <Button
                  className="cursor-pointer p-4 rounded-xl font-semibold"
                  onClick={handleSubmit}
                  disabled={!prompt.trim()}
                  variant={prompt.trim() ? "default" : "secondary"}
                >
                  Generate
                </Button>
              ) : (
                <SignInButton mode="modal">
                  <Button className="cursor-pointer p-4 rounded-xl font-semibold hover:text-white hover:bg-green-500 ">
                    Sign In
                  </Button>
                </SignInButton>
              )}
            </div>
          </div>
        </div>
        <div className="p-4 flex justify-center z-10 sm:max-w-xl flex-wrap gap-4">
          {SUGGESTIONS.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => {
                handleSuggestion(suggestion);
              }}
              className="cursor-pointer text-white/80  border-white/30 border-2 px-3 py-2 rounded-2xl bg-white/10 sm:text-md text-sm  "
            >
              {suggestion}
            </button>
          ))}
        </div>
        <p className="text-white p-4 z-10">
          No credit card reqired. 10 free generations on sign up.
        </p>
      </section>
      <SectionWrapper
        label="HOW IT WORKS"
        gray="Four steps"
        green="to a working app"
      >
        <ul className="flex flex-col gap-2 p-6 sm:p-8">
          {STEPS.map((step, index) => (
            <li key={step.number} className="flex gap-2 group">
              <div className="flex flex-col items-center gap-1 w-8">
                <span className="text-sm sm:text-xl bg-white/10 text-gray-400 h-fit sm:px-4 sm:py-2 px-3 py-1 rounded-2xl border-2 border-white/30 transition-all duration-100 group-hover:text-green-400 group-hover:shadow-[0_0_10px_rgba(74,222,128,0.5)] group-hover:border-green-400/50">
                  {step.number}
                </span>
                {index !== STEPS.length - 1 ? (
                  <span className="p-[0.01rem] w-fit rounded-4xl h-full bg-gray-400"></span>
                ) : (
                  ""
                )}
              </div>
              <div className="sm:p-4 p-2">
                <span className="text-sm sm:text-xl font-bold">
                  {step.label}
                </span>
                <p className="text-sm sm:text-xl sm:py-4 py-2  text-gray-400">
                  {step.desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </SectionWrapper>
      <SectionWrapper
        label="EVERYTHING YOU NEED "
        gray="From pompt"
        green="to production."
      >
        <ul className=" flex flex-wrap sm:gap-7 gap-2 p-6 sm:p-8 sm:max-w-[80%] border rounded-2xl my-10 ">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <li
                key={index}
                className="flex gap-2 flex-col basis-100  p-3  group"
              >
                <div className="w-fit bg-white/10 text-gray-400 h-fit sm:p-5 p-3 rounded-2xl border-2 border-white/30 group-hover:border-green-400/50">
                  <Icon className="transition-all duration-200 group-hover:text-green-400 group-hover:scale-110 " />
                </div>
                <div className="sm:py-4 py-2">
                  <span className="text-sm sm:text-xl font-bold">
                    {feature.label}
                  </span>
                  <p className="text-sm sm:text-xl sm:py-4 py-2  text-gray-400">
                    {feature.desc}
                  </p>
                </div>
                <span className="transition-all duration-500 group-hover:w-full h-0.5 w-0 bg-green-400"></span>
              </li>
            );
          })}
        </ul>
      </SectionWrapper>

      <SectionWrapper
        label="SIMPLE PRICING"
        gray="Start free,"
        green="scale when ready."
      >
        <p className="text-gray-400 p-4">
          No credit card required. Upgrade or downgrade anytime.
        </p>
        {/* made by me */}
        {/* <ul className="flex gap-5 py-5 flex-wrap justify-center ">
          {PRICING_PLANS.map((plans) => (
            <li
              key={plans.key}
              className=" flex flex-col border-2 rounded-2xl overflow-hidden sm:min-w-sm min-w-xs group  "
            >
              <div className="p-4 bg-white/15 ">
                <div className="flex justify-between items-center pb-3">
                  <span className="font-bold text-2xl transition-all duration-200 group-hover:text-green-400">
                    {plans.label}
                  </span>
                  <span className="bg-white text-black px-2 border-2 border-white/10 rounded-lg text-sm">
                    Active
                  </span>
                  <span className="bg-white/10 px-2 border-2 border-white/10 rounded-lg text-sm">
                    upcoming
                  </span>
                </div>
                <span className="text-white/70 py-2">{plans.description}</span>
                <div className=" py-2 flex items-center">
                  <span className="text-3xl font-bold transition-all duration-200 group-hover:text-green-400">
                    ${plans.price}
                  </span>
                  {plans.price !== 0 && (
                    <span className="text-white/70">/month</span>
                  )}
                </div>
                <span className="text-white/70">
                  {plans.price === 0 ? "Always free" : "Only billed monthly"}
                </span>
              </div>
              <ul className="p-4 grow  bg-white/5 ">
                {plans.features.map((feature, index) => (
                  <li key={index} className="flex gap-2 py-2 ">
                    <CircleCheck className="transition-all duration-200 group-hover:text-green-400" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="  bg-white/15 p-6 flex items-center justify-center cursor-pointer">
                <p className="text-white/85">Starts Jun 20</p>
                <p className="bg-white text-black font-bold py-2 px-3 rounded-lg w-full text-center transition-all duration-100 hover:text-white hover:bg-green-400 active:scale-95 ">
                  resubscirbe
                </p>
              </div>
            </li>
          ))}
        </ul> */}
        {/* defalt clerk pricing table */}
        <div className="mx-auto max-w-5xl w-[stretch] ">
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
      </SectionWrapper>
      <SectionWrapper
        classname="w-2xl mx-auto mb-10"
        label=""
        gray="Start building"
        green="for free."
      >
        <BubbleBackground
          interactive={false}
          colors={{
            first: "255, 165, 0",
            second: "255, 0, 0",
            third: "0, 255, 255",
            fourth: "255, 192, 203",
            fifth: "192, 192, 192",
            sixth: "255,155 , 0",
          }}
          className="absolute inset-0 flex items-center justify-center rounded-xl h-full bg-blue-500/10 backdrop-blur-xl"
        />

        <p className="mb-8 text-sm leading-relaxed text-white/40">
          Get 10 free generations on sign up. No credit card required.
          <br />
          Upgrade when you&apos;re ready.
        </p>

        <SignInButton mode="modal">
          <Button
            size="lg"
            className="relative h-11 rounded-full bg-white px-8"
          >
            Get started for free
            <ChevronRight className="h-4 w-4" />
          </Button>
        </SignInButton>
      </SectionWrapper>

      <footer className="relative z-10 border-t border-white/7 py-12 mx-auto px-6 flex flex-wrap items-center justify-center text-stone-400">
        Fetcher
      </footer>
    </main>
  );
}
