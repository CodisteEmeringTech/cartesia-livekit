import { ReactNode } from "react";

type NeoBankHeader = {
  height: number;
};

export const Header = ({ height }: NeoBankHeader) => {
  return (
    <div
      className="flex justify-start items-start shrink-0 pt-6 pl-6"
      style={{
        height: height + "px",
      }}
    >
      <img 
        src="/logo.svg" 
        alt="Neo Bank Logo" 
        className="w-12 h-12 drop-shadow-lg"
      />
    </div>
  );
};
