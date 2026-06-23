import React from "react";

export const GrayTitle = ({
  children,
  classname = "",
}: {
  children: React.ReactNode;
  classname?: string;
}) => {
  return <span className={`${classname} text-white/90`}>{children}</span>;
};

export const GreenTitle = ({
  children,
  classname = "",
}: {
  children: React.ReactNode;
  classname?: string;
}) => {
  return (
    <span
      className={`bg-linear-to-br font-serif from-green-300 via-green-400 to-green-600 bg-clip-text text-transparent ${classname}`}
    >
      {children}
    </span>
  );
};

export const SectionLabel = ({
  children,
  classname = "",
}: {
  children: React.ReactNode;
  classname?: string;
}) => {
  return (
    <p
      className={`inline-flex items-center gap-2 text-xs font-semibold text-green-400 tracking-[0.14em] uppercase mb-4 ${classname}`}
    >
      <span className="w-4 h-px bg-green-400" />
      {children}
      <span className="w-4 h-px bg-green-400" />
    </p>
  );
};

export const SectionHeading = ({
  gray,
  green,
}: {
  gray: string;
  green: string;
}) => {
  return (
    <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-tight text-center z-10">
      <GrayTitle>{gray}</GrayTitle>
      <br />
      <GreenTitle>{green}</GreenTitle>
    </h2>
  );
};

export const SectionWrapper = ({
  children,
  label,
  gray,
  green,
  classname = "",
}: {
  children: React.ReactNode;
  label: string;
  gray: string;
  green: string;
  classname?: string;
}) => {
  return (
    <section
      className={`${classname} relative flex flex-col items-center px-4 pb-4 pt-4 sm:pb-24 sm:pt-24 `}
    >
      {label && <SectionLabel>{label}</SectionLabel>}
      <SectionHeading gray={gray} green={green} />
      {children}
    </section>
  );
};
