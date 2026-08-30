const API_BASE = import.meta.env.VITE_API_URL || '';

export const apiFetch = async (path, options = {}) => {
  const userId = localStorage.getItem('cs_user_id') || 'usr-2';
  const orgId = localStorage.getItem('cs_org_id') || 'org-1';
  
  const headers = {
    'Content-Type': 'application/json',
    'x-user-id': userId,
    'x-org-id': orgId,
    ...(options.headers || {})
  };

  // Resolve target url (relative if host is blank or starts with /, absolute if VITE_API_URL is configured)
  const url = path.startsWith('http') ? path : `${API_BASE}${path}`;
  const response = await fetch(url, { ...options, headers });
  const json = await response.json().catch(() => ({}));
  
  if (!response.ok || json.success === false) {
    const errMessage = json.error ? json.error.message : `HTTP error: ${response.status}`;
    throw new Error(errMessage);
  }
  
  return json.data !== undefined ? json.data : json;
};
