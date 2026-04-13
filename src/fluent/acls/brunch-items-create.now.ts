import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'

// Allow all authenticated users to create brunch items
export const brunch_items_create_acl = Acl({
    $id: Now.ID['brunch_items_create'],
    active: true,
    adminOverrides: true,
    type: 'record',
    table: 'x_undul_brunch_app_brunch_items',
    operation: 'create',
    securityAttribute: 'user_is_authenticated',
    localOrExisting: 'Existing',
    description: 'Allow all authenticated users to create brunch items'
})