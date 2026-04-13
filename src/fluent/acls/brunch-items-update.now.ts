import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'

// Allow users to update their own brunch items, coordinators can update all
export const brunch_items_update_acl = Acl({
    $id: Now.ID['brunch_items_update'],
    active: true,
    adminOverrides: true,
    type: 'record',
    table: 'x_undul_brunch_app_brunch_items',
    operation: 'write',
    script: Now.include('../scripts/brunch-item-access-script.js'),
    localOrExisting: 'Existing',
    description: 'Allow users to update their own brunch items, coordinators can update all',
})
