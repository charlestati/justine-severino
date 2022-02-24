import type { Context } from "@types/react";

export const ModalRoutingContext: Context<{
  closesTo: string;
  isModal: boolean;
}>;
