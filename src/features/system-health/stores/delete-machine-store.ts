import type { MachineOut } from "@/client"
import { create } from "zustand"

type DeleteMachineStore = {
  open: boolean
  machine: MachineOut | null
  show: (machine: MachineOut) => void
  close: () => void
  reset: () => void
}

export const useDeleteMachineStore = create<DeleteMachineStore>()((set) => ({
  open: false,
  machine: null,
  show: (machine) => set({ open: true, machine }),
  close: () => set({ open: false }),
  reset: () => set({ open: false, machine: null }),
}))
