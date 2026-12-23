import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { updateMeInputSchema } from "../api/update-me"
import { Controller, type UseFormReturn } from "react-hook-form"
import { z } from "zod"

interface Props {
  form: UseFormReturn<z.infer<typeof updateMeInputSchema>>
  isEditing: boolean
  onSubmit: (data: z.infer<typeof updateMeInputSchema>) => void
}

export function AddressForm({ form, isEditing, onSubmit }: Props) {
  return (
    <form id="address-form" onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <Controller
          name="address_line"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="address_line">House no., street</FieldLabel>
              <Input
                {...field}
                aria-invalid={fieldState.invalid}
                id="address_line"
                name="address_line"
                placeholder="House no., street"
                disabled={!isEditing}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <div className="grid gap-6 sm:grid-cols-3">
          <Controller
            name="barangay"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="barangay">Barangay</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  id="barangay"
                  name="barangay"
                  placeholder="Barangay"
                  disabled={!isEditing}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="city_municipality"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="city_municipality">
                  City / Municipality
                </FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  id="city_municipality"
                  name="city_municipality"
                  placeholder="City or municipality"
                  disabled={!isEditing}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="province"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="province">Province</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  id="province"
                  name="province"
                  placeholder="Province (or Metro Manila)"
                  disabled={!isEditing}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>
      </FieldGroup>
    </form>
  )
}
