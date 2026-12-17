# Git Rebase Conflict Investigation: feat/user-enable-disable

## Summary

The rebase conflict occurred because **both the branch and main independently implemented the same enable/disable user feature**, but using different API client approaches. The branch (commits a0fc684 and 360b7ca) implemented the feature using the old `@/lib/api-client` pattern with manual axios calls and `@/types/api` imports. Meanwhile, main's commit f1c6421 (the hey-api refactor) replaced the entire API client infrastructure with Hey API's generated SDK and also implemented the enable/disable endpoints using the new pattern.

**Root cause**: The hey-api refactor commit f1c6421 not only migrated existing API calls but also added the same enable/disable-user.ts files that the branch was creating, plus it added a "deleted" filter to filters.tsx that the branch didn't have.

## Conflict Analysis

### 1. `src/features/user-management/api/disable-user.ts` (both added)

**Branch version (a0fc684)** - Old pattern:

```typescript
import { api } from "@/lib/api-client"
import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { getUsersQueryOptions } from "./get-users"

export type DisableUserDTO = {
  userId: string
}

export const disableUser = ({ userId }: DisableUserDTO) => {
  return api.post(`/api/users/${userId}/disable/`)
}
```

**Main version (f1c6421)** - Hey API pattern:

```typescript
import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { getUsersQueryOptions } from "./get-users"
import { usersDisableUser } from "@/client"

export type DisableUserDTO = {
  userId: string
}

export const disableUser = async ({ userId }: DisableUserDTO) => {
  const res = await usersDisableUser({
    path: { user_id: Number(userId) },
    throwOnError: true,
  })
  return res.data
}
```

**Key differences:**

- Main uses generated `usersDisableUser` from `@/client` instead of manual axios call
- Main's function is `async` and returns `res.data`
- Main converts userId to Number and passes as path parameter object
- Branch uses string interpolation in URL

**Correct resolution**: Use main's version (Hey API pattern)

---

### 2. `src/features/user-management/api/enable-user.ts` (both added)

**Branch version (a0fc684)** - Old pattern:

```typescript
import { api } from "@/lib/api-client"
import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { getUsersQueryOptions } from "./get-users"

export type EnableUserDTO = {
  userId: string
}

export const enableUser = ({ userId }: EnableUserDTO) => {
  return api.post(`/api/users/${userId}/enable/`)
}
```

**Main version (f1c6421)** - Hey API pattern:

```typescript
import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { getUsersQueryOptions } from "./get-users"
import { usersEnableUser } from "@/client"

export type EnableUserDTO = {
  userId: string
}

export const enableUser = async ({ userId }: EnableUserDTO) => {
  const res = await usersEnableUser({
    path: { user_id: Number(userId) },
    throwOnError: true,
  })
  return res.data
}
```

**Key differences:** Same as disable-user.ts

**Correct resolution**: Use main's version (Hey API pattern)

---

### 3. `src/features/user-management/components/filters.tsx` (both modified)

**Branch changes (a0fc684)**:

- Removed the `deleted` filter that was present in the base
- Only kept `show`, `role`, and `date_joined` filters
- Removed imports related to deleted filter

**Main changes (f1c6421)**:

- Added `import type { DeletedEnum } from "@/client"` (migration from `@/types/api`)
- Added `deleted?: DeletedEnum` to FilterValues type
- Added `DELETED` to the import from constants
- Kept the deleted filter UI with ToggleGroup for deleted/active/all options

**Conflict markers show:**

```typescript
<<<<<<< HEAD (main)
import type { DeletedEnum } from "@/client"

type FilterValues = {
  deleted?: DeletedEnum
=======
(branch - no import, no deleted field)
type FilterValues = {
>>>>>>> a0fc684
  show?: "active" | "inactive" | "all"
  role?: "system_admin" | "admin" | "operator" | "all"
  date_joined_after?: string
  date_joined_before?: string
}
```

And later:

```typescript
<<<<<<< HEAD (main)
  const [deleted, setDeleted] = useState<DeletedEnum>(
    values?.deleted ?? "exclude"
  )
=======
(branch - no deleted state)
>>>>>>> a0fc684
  const [show, setShow] = useState<"active" | "inactive" | "all">(
    values?.show ?? "active"
  )
```

And in the UI:

```typescript
<<<<<<< HEAD (main)
          <FieldSet>
            <FieldLegend variant="label">Status</FieldLegend>
            <ToggleGroup
              variant="outline"
              value={[deleted]}
              onValueChange={(v) => {
                if (v[0]) setDeleted(v[0] as DeletedEnum)
              }}
              className="flex flex-wrap justify-start"
            >
              {DELETED.map((option) => (
                <ToggleGroupItem key={option.value} value={option.value}>
                  {option.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </FieldSet>

          <FieldSet>
            <FieldLegend variant="label">Show</FieldLegend>
            <ToggleGroup
              variant="outline"
=======
(branch - only Show filter, no Status/Deleted filter)
>>>>>>> a0fc684
```

**Analysis**: The branch intentionally removed the deleted filter functionality that existed in the base, simplifying the filter to only show/role/date. Main's hey-api refactor preserved this deleted filter and migrated its type import.

**Correct resolution**:

- **Keep main's version** which preserves the deleted filter with proper type migration
- The deleted filter is a valuable feature for viewing deleted users
- Main properly migrated `DeletedEnum` from `@/types/api` to `@/client`
- The branch's removal appears to be unintentional simplification

---

### 4. `src/features/user-management/components/user-actions.tsx` (both modified)

**Branch changes (a0fc684)**:

- Added imports: `CheckCircle, Ban` icons
- Added `import type { User } from "@/types/api"` (old type path)
- Added imports for `useDisableUser` and `useEnableUser` hooks
- Added handlers: `handleDisableUser()` and `handleEnableUser()`
- Changed the "Delete User" action to conditionally show "Disable User" or "Enable User" based on `user.is_active`
- Changed icon from `Trash2` to `Ban/CheckCircle`

**Main changes (f1c6421)**:

- Changed `import type { User } from "@/types/api"` to `import type { UserOut } from "@/client"`
- Kept the simple "Delete User" action without enable/disable logic

**Conflict markers show:**

```typescript
<<<<<<< HEAD (main)
import type { UserOut } from "@/client"

export function UserActions({ user }: { user: UserOut }) {
=======
import type { User } from "@/types/api"
import { useDisableUser } from "../api/disable-user"
import { useEnableUser } from "../api/enable-user"

export function UserActions({ user }: { user: User }) {
  const disableUserMutation = useDisableUser()
  const enableUserMutation = useEnableUser()

  const handleDisableUser = () => {
    disableUserMutation.mutate({ userId: String(user.id) })
  }

  const handleEnableUser = () => {
    enableUserMutation.mutate({ userId: String(user.id) })
  }

>>>>>>> a0fc684
```

And in the menu:

```typescript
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
```

vs main's version:

```typescript
        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() => console.log("Delete", user.id)}
            variant="destructive"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete User
          </DropdownMenuItem>
        </DropdownMenuGroup>
```

**Correct resolution**:

- Use branch's logic (enable/disable actions instead of delete)
- BUT update the type import from `@/types/api` to `@/client`
- Change `type { User }` to `type { UserOut }`
- Keep the branch's functionality with main's type migration

---

## Type Migrations Required

All imports from `@/types/api` must be replaced with imports from `@/client`:

| Old Import (removed)                      | New Import                                    | Usage                         |
| ----------------------------------------- | --------------------------------------------- | ----------------------------- |
| `import type { User } from "@/types/api"` | `import type { UserOut } from "@/client"`     | user-actions.tsx              |
| (N/A - old pattern)                       | `import type { DeletedEnum } from "@/client"` | filters.tsx (already in main) |

The `@/types/api` module no longer exists after the hey-api refactor. All types are now exported from `@/client/types.gen.ts` via `@/client/index.ts`.

---

## Resolution Steps

### Step 1: Accept main's version for API files

Both `disable-user.ts` and `enable-user.ts` should use main's Hey API pattern:

```bash
git checkout --ours src/features/user-management/api/disable-user.ts
git checkout --ours src/features/user-management/api/enable-user.ts
```

### Step 2: Resolve filters.tsx - keep main's version

Main's version preserves the deleted filter with proper type migration:

```bash
git checkout --ours src/features/user-management/components/filters.tsx
```

### Step 3: Resolve user-actions.tsx - merge both changes

Accept the branch's functionality but with main's type imports:

**Manual merge required**:

1. Import `UserOut` from `@/client` (not `User` from `@/types/api`)
2. Import the enable/disable icons: `CheckCircle, Ban`
3. Import and use the hooks: `useDisableUser`, `useEnableUser`
4. Add the handler functions
5. Replace the Delete action with conditional Enable/Disable actions
6. Remove `Trash2` icon import

**Resolved file should be:**

```typescript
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
```

### Step 4: Stage resolved files

```bash
git add src/features/user-management/api/disable-user.ts
git add src/features/user-management/api/enable-user.ts
git add src/features/user-management/components/filters.tsx
git add src/features/user-management/components/user-actions.tsx
```

### Step 5: Continue rebase

```bash
git rebase --continue
```

The second commit `360b7ca` should apply cleanly as it only removes lines from `user-list.tsx`.

---

## Why The Conflicts Occurred

1. **Parallel Implementation**: The branch and main independently implemented the same enable/disable feature
   - Branch: implemented using old API client pattern with manual axios calls
   - Main: implemented as part of hey-api migration using generated SDK

2. **API Client Refactor**: Main's f1c6421 commit was a large refactor that:
   - Replaced `openapi-typescript` with `@hey-api/openapi-ts`
   - Generated typed SDK functions instead of just types
   - Removed `@/types/api` module entirely
   - Moved all types to `@/client`
   - Replaced manual axios calls with generated functions

3. **Type Path Changes**: All type imports changed from `@/types/api` to `@/client`, and some type names changed (e.g., `User` → `UserOut`)

4. **Feature Divergence**: Main preserved the deleted filter in filters.tsx while the branch removed it

---

## Verification After Resolution

After resolving and completing the rebase:

1. **Type check**: `bun run typecheck` should pass with no errors
2. **Build**: `bun run build` should succeed
3. **Test enable/disable**: The enable/disable user actions should work in the UI
4. **Verify imports**: All files should import types from `@/client`, not `@/types/api`

---

## Conclusion

The conflict resolution strategy is:

- **API files**: Use main's Hey API pattern (already implemented correctly)
- **filters.tsx**: Use main's version (preserves deleted filter with proper types)
- **user-actions.tsx**: Merge both - keep branch's enable/disable logic but use main's `UserOut` type from `@/client`

This preserves the branch's intended functionality (enable/disable users) while maintaining consistency with the hey-api refactor that main has adopted.
