import { boolean } from "zod"
import {create} from "zustand"


type ConffetiStore = {
  isOpen : boolean,
  onOpen : () => void
  onClose : () => void
}

export const useConfettiStore = create<ConffetiStore>((set,get) => ({
  isOpen: false,
  onClose: () => set({isOpen: false}),
  onOpen: () => set({isOpen: true}),
}))