import '@servicenow/sdk/global'
import { Table, StringColumn } from '@servicenow/sdk/core'

// Creates dietary labels table for multi-select labels on brunch items
export const x_undul_brunch_app_dietary_labels = Table({
    name: 'x_undul_brunch_app_dietary_labels',
    label: 'Dietary Labels',
    schema: {
        name: StringColumn({
            label: 'Label Name',
            maxLength: 50,
            mandatory: true
        }),
        description: StringColumn({
            label: 'Description',
            maxLength: 255,
            mandatory: false
        })
    },
    display: 'name',
    allow_web_service_access: true,
    actions: ['create', 'read', 'update', 'delete'],
    accessible_from: 'public'
})