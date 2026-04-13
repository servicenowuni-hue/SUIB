import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Predefined dietary labels for the brunch coordinator app
Record({
    $id: Now.ID['dietary_label_halal'],
    table: 'x_undul_brunch_app_dietary_labels',
    data: {
        name: 'Halal',
        description: 'Meets halal dietary requirements'
    }
})

Record({
    $id: Now.ID['dietary_label_vegan'],
    table: 'x_undul_brunch_app_dietary_labels',
    data: {
        name: 'Vegan',
        description: 'Contains no animal products'
    }
})

Record({
    $id: Now.ID['dietary_label_vegetarian'],
    table: 'x_undul_brunch_app_dietary_labels',
    data: {
        name: 'Vegetarian',
        description: 'Contains no meat but may contain animal products'
    }
})

Record({
    $id: Now.ID['dietary_label_gluten_free'],
    table: 'x_undul_brunch_app_dietary_labels',
    data: {
        name: 'Gluten-free',
        description: 'Contains no gluten'
    }
})