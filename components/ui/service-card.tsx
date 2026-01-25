import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const cardVariants = cva(
  "relative flex flex-col justify-between w-full p-8 overflow-hidden rounded-2xl shadow-lg transition-all duration-300 ease-in-out group hover:shadow-2xl cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-white text-gray-900",
        gold: "bg-gradient-to-br from-[#D89E28] to-[#C28E23] text-white",
        gray: "bg-gray-100 text-gray-500",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface ServiceCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  title: string;
  description: string;
  icon: React.ReactNode;
  onCardClick?: () => void;
  disabled?: boolean;
}

const ServiceCard = React.forwardRef<HTMLDivElement, ServiceCardProps>(
  (
    {
      className,
      variant,
      title,
      description,
      icon,
      onCardClick,
      disabled = false,
      ...props
    },
    ref
  ) => {
    const cardAnimation = {
      hover: {
        scale: disabled ? 1 : 1.03,
        y: disabled ? 0 : -5,
        transition: { duration: 0.3 },
      },
    };

    const iconAnimation = {
      hover: {
        scale: disabled ? 1 : 1.1,
        rotate: disabled ? 0 : 5,
        transition: { duration: 0.4, ease: "easeInOut" as const },
      },
    };

    return (
      <motion.div
        className={cn(
          cardVariants({ variant, className }),
          disabled && "opacity-60 cursor-not-allowed"
        )}
        ref={ref}
        variants={cardAnimation}
        initial={false}
        whileHover="hover"
        onClick={disabled ? undefined : onCardClick}
      >
        <div className="relative z-10 flex flex-col items-center text-center space-y-4">
          <motion.div
            variants={iconAnimation}
            initial={false}
            className="w-20 h-20 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm"
          >
            {icon}
          </motion.div>

          <div className="space-y-2">
            <h3 className="text-xl font-light tracking-tight">{title}</h3>
            <p className="text-sm opacity-90">{description}</p>
          </div>

          {disabled && (
            <span className="inline-block px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-light rounded-full">
              Coming Soon
            </span>
          )}
        </div>

        {!disabled && (
          <motion.div
            className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
            initial={false}
            variants={{
              hover: {
                x: [0, 5, 0],
                transition: {
                  duration: 0.6,
                  ease: "easeInOut",
                  repeat: Infinity,
                },
              },
            }}
          >
            <ArrowRight className="h-5 w-5" />
          </motion.div>
        )}
      </motion.div>
    );
  }
);

ServiceCard.displayName = "ServiceCard";

export { ServiceCard };
