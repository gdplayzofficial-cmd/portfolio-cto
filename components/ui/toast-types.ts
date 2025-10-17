import type { ComponentPropsWithoutRef } from "react";
import type { ToastProps as ToastPrimitiveProps } from "@radix-ui/react-toast";

export type ToastProps = ToastPrimitiveProps & ComponentPropsWithoutRef<"div">;
export type ToastActionElement = React.ReactElement;
