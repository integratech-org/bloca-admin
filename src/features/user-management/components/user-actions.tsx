import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, CheckCircle, Ban, Eye, Pencil } from "lucide-react"
import { Link } from "@tanstack/react-router"
import type { UserOut } from "@/client"
import { useDisableUser } from "../api/disable-user"
import { useEnableUser } from "../api/enable-user"

export function UserActions({ user }: { user: UserOut }) {
  const disableUserMutation = useDisableUser()
  const enableUserMutation = useEnableUser()

  const handleDisableUser = () => {
    disableUserMutation.mutate({ userId: String(user.id) })
  }

  const handleEnableUser = () => {
    enableUserMutation.mutate({ userId: String(user.id) })
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem
            render={
              <Link
                to="/user-management/$userId"
                params={{ userId: String(user.id) }}
                className="flex items-center"
              >
                <Eye className="mr-2 h-4 w-4" />
                View Details
              </Link>
            }
          ></DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => console.log("Toggle status", user.id)}
          >
            <Pencil className="mr-2 h-4 w-4" />
            Edit User
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          {user.is_active ? (
            <DropdownMenuItem onClick={handleDisableUser} variant="destructive">
              <Ban className="mr-2 h-4 w-4" />
              Disable User
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem onClick={handleEnableUser}>
              <CheckCircle className="mr-2 h-4 w-4" />
              Enable User
            </DropdownMenuItem>
          )}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
