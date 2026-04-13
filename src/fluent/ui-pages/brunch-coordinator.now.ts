import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import brunchCoordinator from '../../client/index.html'

export const brunch_coordinator_page = UiPage({
    $id: Now.ID['brunch-coordinator-page'],
    endpoint: 'x_undul_brunch_app_brunch_coordinator.do',
    html: brunchCoordinator,
    direct: true
})