import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useUser } from "@/lib/auth"
import { getInitials } from "@/lib/get-initials"
import { getRoleLabel } from "@/config/roles"

export function ProfileInformationCard() {
  const { data: me } = useUser()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">
          Profile information
        </CardTitle>
        <CardDescription>
          Your name is locked. Only your photo can be changed here.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <Avatar className="size-20">
            <AvatarImage src={me?.avatar ?? ""} />
            <AvatarFallback>{getInitials(me?.full_name ?? "")}</AvatarFallback>
          </Avatar>

          <div className="flex flex-col gap-2">
            <div>
              <p className="text-lg font-medium">{me?.full_name}</p>
              <p className="text-sm text-muted-foreground">
                {getRoleLabel(me?.role ?? "")}
              </p>
            </div>
            <Button type="button" variant="outline" size="sm">
              Change photo
            </Button>
          </div>
        </div>

        <FieldGroup>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="firstName">First name</FieldLabel>
              <Input
                id="firstName"
                type="text"
                placeholder="First name"
                value={me?.first_name}
                disabled
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="lastName">Last name</FieldLabel>
              <Input
                id="lastName"
                type="text"
                placeholder="Last name"
                value={me?.last_name}
                disabled
              />
            </Field>
          </div>
        </FieldGroup>
      </CardContent>
    </Card>
  )
}
