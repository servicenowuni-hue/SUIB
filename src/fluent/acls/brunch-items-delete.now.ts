import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'

// Allow users to delete their own brunch items, coordinators can delete all
export const brunch_items_delete_acl = Acl({
    $id: Now.ID['brunch_items_delete'],
    active: true,
    adminOverrides: true,
    type: 'record',
    table: 'x_undul_brunch_app_brunch_items',
    operation: 'delete',
    script: Now.include('../scripts/brunch-item-access-script.js'),
    localOrExisting: 'Existing',
    description: 'Allow users to delete their own brunch items, coordinators can delete all'
})