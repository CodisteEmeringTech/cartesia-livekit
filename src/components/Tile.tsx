import { ReactNode } from "react";

const titleHeight = 48;

type TileProps = {
  title?: string;
  children?: ReactNode;
  className?: string;
  childrenClassName?: string;
  padding?: boolean;
  backgroundColor?: string;
};

export const Tile: React.FC<TileProps> = ({
  children,
  title,
  className,
  childrenClassName,
  padding = true,
  backgroundColor = "transparent",
}) => {
  const contentPadding = padding ? 8 : 0;
  return (
    <div
      className={`flex flex-col liquid-glass rounded-3xl overflow-hidden relative ${className}`}
    >
      {title && (
        <div className="flex items-center px-8 py-4 border-b border-white/10 glass-highlight">
          <h3 className="text-sm font-semibold text-white/90 uppercase tracking-wider">
            {title}
          </h3>
        </div>
      )}
      <div
        className={`flex flex-col items-center grow w-full relative z-10 ${
          childrenClassName ?? ""
        }`}
        style={{
          height: `calc(100% - ${title ? titleHeight + "px" : "0px"})`,
          padding: `${contentPadding * 4}px`,
        }}
      >
        {children}
      </div>
    </div>
  );
};
