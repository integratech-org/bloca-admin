import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useState } from "react"
import { AddressForm } from "./address-form"
import { useUser } from "@/lib/auth"
import { updateMeInputSchema, useUpdateMe } from "../api/update-me"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { DashRing } from "@/components/loading-ui/dash-ring"

export function AddressCard() {
  const [isEditing, setIsEditing] = useState(false)
  const { data: me } = useUser()

  const updateMeMutation = useUpdateMe()

  const form = useForm<z.infer<typeof updateMeInputSchema>>({
    resolver: zodResolver(updateMeInputSchema),
    values: {
      address_line: me?.address_line ?? "",
      barangay: me?.barangay ?? "",
      city_municipality: me?.city_municipality ?? "",
      province: me?.province ?? "",
    },
  })

  function onSubmit(data: z.infer<typeof updateMeInputSchema>) {
    if (!me) return

    updateMeMutation.mutate(
      { data },
      {
        onSuccess: () => {
          form.reset(data)
          setIsEditing(false)
        },
      }
    )
  }

  function onCancel() {
    form.reset()
    setIsEditing(false)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-6">
          <CardTitle className="text-xl font-semibold">Address</CardTitle>
          <div className="flex items-center gap-2">
            {isEditing ? (
              <>
                <Button
                  key="cancel"
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onCancel}
                >
                  Cancel
                </Button>
                <Button
                  key="save"
                  type="submit"
                  form="address-form"
                  size="sm"
                  disabled={
                    updateMeMutation.isPending || !form.formState.isDirty
                  }
                >
                  {updateMeMutation.isPending ? (
                    <>
                      <DashRing />
                      Saving...
                    </>
                  ) : (
                    "Save changes"
                  )}
                </Button>
              </>
            ) : (
              <Button
                key="edit"
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(true)}
              >
                Edit
              </Button>
            )}
          </div>
        </div>
        <CardDescription>
          Used for official records and correspondence.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <AddressForm form={form} isEditing={isEditing} onSubmit={onSubmit} />
      </CardContent>
    </Card>
  )
}
