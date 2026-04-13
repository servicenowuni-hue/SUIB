import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, ChoiceColumn, ListColumn } from '@servicenow/sdk/core'

// Creates brunch items table for tracking what participants are bringing to brunch
export const x_undul_brunch_app_brunch_items = Table({
    name: 'x_undul_brunch_app_brunch_items',
    label: 'Brunch Items',
    schema: {
        participant_name: ReferenceColumn({
            label: 'Participant Name',
            referenceTable: 'sys_user',
            mandatory: true,
            read_only: true,
            default: "javascript:gs.getUserID()"
        }),
        item_name: StringColumn({
            label: 'Item Name',
            maxLength: 100,
            mandatory: true
        }),
        category: ChoiceColumn({
            label: 'Category',
            mandatory: true,
            choices: {
                appetizer: { label: 'Appetizer', sequence: 0 },
                drinks: { label: 'Drinks', sequence: 1 },
                cheese: { label: 'Cheese', sequence: 2 },
                bread: { label: 'Bread', sequence: 3 },
                savory_pies: { label: 'Savory pies, cakes or pizza', sequence: 4 },
                salad: { label: 'Salad', sequence: 5 },
                dessert: { label: 'Dessert', sequence: 6 },
                other: { label: 'Other', sequence: 7 }
            },
            dropdown: 'dropdown_with_none'
        }),
        labels: ListColumn({
            label: 'Labels',
            referenceTable: 'x_undul_brunch_app_dietary_labels'
        }),
        description: StringColumn({
            label: 'Description',
            maxLength: 500,
            mandatory: false
        })
    },
    display: 'item_name',
    allow_web_service_access: true,
    actions: ['create', 'read', 'update', 'delete'],
    accessible_from: 'public'
})