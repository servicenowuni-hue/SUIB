// Service layer for brunch items API calls
export class BrunchService {
  constructor() {
    this.brunchItemsTable = 'x_undul_brunch_app_brunch_items';
    this.dietaryLabelsTable = 'x_undul_brunch_app_dietary_labels';
  }

  async getBrunchItems(searchTerm = '', category = '', labels = []) {
    let query = `?sysparm_display_value=all&sysparm_limit=100`;
    let conditions = [];
    
    // Add search filter
    if (searchTerm) {
      conditions.push(`item_nameCONTAINS${encodeURIComponent(searchTerm)}`);
    }
    
    // Add category filter
    if (category) {
      conditions.push(`category=${encodeURIComponent(category)}`);
    }

    // Add labels filter - check if any selected labels are in the item's labels
    if (labels.length > 0) {
      const labelConditions = labels.map(labelId => 
        `labelsCONTAINS${encodeURIComponent(labelId)}`
      );
      conditions.push(`(${labelConditions.join('^OR')})`);
    }

    if (conditions.length > 0) {
      query += `&sysparm_query=${conditions.join('^')}`;
    }

    try {
      const response = await fetch(`/api/now/table/${this.brunchItemsTable}${query}`, {
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Brunch items fetch failed:', response.status, errorText);
        throw new Error(`Failed to fetch brunch items (${response.status}): ${response.statusText}`);
      }

      const data = await response.json();
      return data.result || [];
    } catch (error) {
      console.error('Error fetching brunch items:', error);
      throw error;
    }
  }

  async createBrunchItem(itemData) {
    try {
      const response = await fetch(`/api/now/table/${this.brunchItemsTable}?sysparm_display_value=all`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        },
        body: JSON.stringify(itemData)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Failed to create brunch item');
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating brunch item:', error);
      throw error;
    }
  }

  async deleteBrunchItem(sysId) {
    try {
      const response = await fetch(`/api/now/table/${this.brunchItemsTable}/${sysId}`, {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      return response.ok;
    } catch (error) {
      console.error('Error deleting brunch item:', error);
      throw error;
    }
  }

  async getDietaryLabels() {
    try {
      const response = await fetch(`/api/now/table/${this.dietaryLabelsTable}?sysparm_display_value=all&sysparm_limit=100`, {
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Dietary labels fetch failed:', response.status, errorText);
        throw new Error(`Failed to fetch dietary labels (${response.status}): ${response.statusText}`);
      }

      const data = await response.json();
      console.log('Dietary labels loaded:', data.result?.length || 0, 'items');
      return data.result || [];
    } catch (error) {
      console.error('Error fetching dietary labels:', error);
      throw error;
    }
  }

  async getCurrentUser() {
    try {
      // Use the global g_user object that's available in ServiceNow UI Pages
      if (window.g_user && window.g_user.userID) {
        return {
          sys_id: window.g_user.userID,
          name: window.g_user.firstName + ' ' + window.g_user.lastName,
          user_name: window.g_user.userName
        };
      }
      
      // Fallback to API call
      const response = await fetch('/api/now/table/sys_user?sysparm_query=user_name=javascript:gs.getUserName()&sysparm_display_value=all&sysparm_limit=1', {
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch current user');
      }

      const data = await response.json();
      return data.result && data.result[0] ? data.result[0] : null;
    } catch (error) {
      console.error('Error fetching current user:', error);
      // Return a minimal user object with just the sys_id if available
      return {
        sys_id: window.g_user?.userID || '',
        name: 'Current User',
        user_name: 'current_user'
      };
    }
  }

  async getCurrentUserRoles() {
    try {
      const response = await fetch('/api/now/table/sys_user_has_role?sysparm_query=user=javascript:gs.getUserID()&sysparm_display_value=all&sysparm_fields=role', {
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      if (!response.ok) {
        console.warn('Failed to fetch user roles, using empty array');
        return [];
      }

      const data = await response.json();
      const roles = data.result?.map(roleRecord => {
        // Handle both display_value format and direct value format
        const role = roleRecord.role;
        if (typeof role === 'object' && role.display_value) {
          return role.display_value;
        }
        return role || '';
      }) || [];
      
      console.log('User roles loaded:', roles);
      return roles;
    } catch (error) {
      console.error('Error fetching user roles:', error);
      // Return empty array on error to avoid breaking the app
      return [];
    }
  }
}