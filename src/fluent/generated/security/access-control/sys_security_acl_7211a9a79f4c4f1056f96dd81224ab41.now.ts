import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['7211a9a79f4c4f1056f96dd81224ab41'],
    description: 'Allow users to update their own brunch items, coordinators can update all',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'write',
    table: 'x_undul_brunch_app_brunch_items',
    field: '*',
})
