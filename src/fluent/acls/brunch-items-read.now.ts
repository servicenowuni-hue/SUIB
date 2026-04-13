import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'

// Allow all authenticated users to read brunch items
export const brunch_items_read_acl = Acl({
    $id: Now.ID['brunch_items_read'],
    active: true,
    adminOverrides: true,
    type: 'record',
    table: 'x_undul_brunch_app_brunch_items',
    operation: 'read',
    securityAttribute: 'user_is_authenticated',
    localOrExisting: 'Existing',
    description: 'Allow all authenticated users to read brunch items'
})