import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

// Create brunch coordinator role with special permissions
export const brunch_coordinator_role = Role({
    name: 'x_undul_brunch_app.brunch_coordinator',
    description: 'Brunch Coordinator - Can manage all brunch items and coordinate the event',
    canDelegate: true,
    grantable: true,
    elevatedPrivilege: false
})