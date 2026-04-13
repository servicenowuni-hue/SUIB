import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'

// Allow all authenticated users to read dietary labels
export const dietary_labels_read_acl = Acl({
    $id: Now.ID['dietary_labels_read'],
    active: true,
    adminOverrides: true,
    type: 'record',
    table: 'x_undul_brunch_app_dietary_labels',
    operation: 'read',
    securityAttribute: 'user_is_authenticated',
    localOrExisting: 'Existing',
    description: 'Allow all authenticated users to read dietary labels'
})