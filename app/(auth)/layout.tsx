import React from "react";

function layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="flex justify-center mt-24">{children}</div>;
}

export default layout;
