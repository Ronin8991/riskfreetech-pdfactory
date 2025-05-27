// Sales2App API Integration
const SALES2APP_BASE_URL = 'https://app.sales2app.it/api/v1.0';

export interface Sales2AppLoginResponse {
  authToken: string;
  value?: boolean;
}

export interface Sales2AppSession {
  authToken: string;
  loginTime: number;
  expiresAt: number;
}

export interface Sales2AppUser {
  // Define user structure based on API response
  [key: string]: unknown;
}

export class Sales2AppAPI {
  private apiKey: string;
  private session: Sales2AppSession | null = null;
  private readonly SESSION_DURATION = 3 * 60 * 60 * 1000; // 3 hours in milliseconds

  constructor() {
    this.apiKey = process.env.NEXT_PUBLIC_SALES2APP_API_KEY || '';
    if (!this.apiKey) {
      console.warn('SALES2APP_API_KEY not found in environment variables');
    }
    
    // Try to restore session from localStorage
    this.restoreSession();
  }

  private restoreSession(): void {
    if (typeof window === 'undefined') return;
    
    try {
      const sessionData = localStorage.getItem('sales2app_session');
      if (sessionData) {
        const session: Sales2AppSession = JSON.parse(sessionData);
        if (Date.now() < session.expiresAt) {
          this.session = session;
        } else {
          localStorage.removeItem('sales2app_session');
        }
      }
    } catch (error) {
      console.error('Error restoring Sales2App session:', error);
      localStorage.removeItem('sales2app_session');
    }
  }

  private saveSession(authToken: string): void {
    if (typeof window === 'undefined') return;
    
    const now = Date.now();
    this.session = {
      authToken,
      loginTime: now,
      expiresAt: now + this.SESSION_DURATION
    };
    
    localStorage.setItem('sales2app_session', JSON.stringify(this.session));
  }

  public isSessionValid(): boolean {
    return this.session !== null && Date.now() < this.session.expiresAt;
  }

  public getAuthToken(): string | null {
    return this.isSessionValid() ? this.session!.authToken : null;
  }

  public async login(username: string = 'cpiva', password: string = 'cpiva'): Promise<boolean> {
    try {
      const response = await fetch('/api/sales2app/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          password,
          apiKey: this.apiKey
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data: Sales2AppLoginResponse = await response.json();
      
      if (data.authToken) {
        this.saveSession(data.authToken);
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Sales2App login error:', error);
      return false;
    }
  }

  public async logout(): Promise<void> {
    if (this.session?.authToken) {
      try {
        await fetch('/api/sales2app/logout', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            authToken: this.session.authToken,
            apiKey: this.apiKey
          })
        });
      } catch (error) {
        console.error('Sales2App logout error:', error);
      }
    }
    
    this.session = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('sales2app_session');
    }
  }

  public async getUserDetails(): Promise<Sales2AppUser | null> {
    const authToken = this.getAuthToken();
    if (!authToken) {
      throw new Error('No valid session. Please login first.');
    }

    try {
      const response = await fetch(`/api/sales2app/account/detail?apiKey=${this.apiKey}&authToken=${authToken}`);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.User || null;
    } catch (error) {
      console.error('Error fetching user details:', error);
      return null;
    }
  }

  public async getActivities(params?: {
    start?: number;
    length?: number;
    filter_customer?: string;
    filter_method?: string;
    filter_date_start?: string;
    filter_date_end?: string;
  }) {
    const authToken = this.getAuthToken();
    if (!authToken) {
      throw new Error('No valid session. Please login first.');
    }

    try {
      const queryParams = new URLSearchParams();
      queryParams.append('apiKey', this.apiKey);
      queryParams.append('authToken', authToken);
      
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) {
            queryParams.append(key, value.toString());
          }
        });
      }

      const url = `/api/sales2app/activities/list?${queryParams.toString()}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching activities:', error);
      throw error;
    }
  }

  public async getCustomers(params?: {
    start?: number;
    length?: number;
  }) {
    const authToken = this.getAuthToken();
    if (!authToken) {
      throw new Error('No valid session. Please login first.');
    }

    try {
      const queryParams = new URLSearchParams();
      queryParams.append('apiKey', this.apiKey);
      queryParams.append('authToken', authToken);
      
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) {
            queryParams.append(key, value.toString());
          }
        });
      }

      const url = `/api/sales2app/customers/list?${queryParams.toString()}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching customers:', error);
      throw error;
    }
  }

  public getSessionTimeRemaining(): number {
    if (!this.session) return 0;
    return Math.max(0, this.session.expiresAt - Date.now());
  }

  public getSessionTimeRemainingFormatted(): string {
    const remaining = this.getSessionTimeRemaining();
    if (remaining === 0) return '0m';
    
    const hours = Math.floor(remaining / (60 * 60 * 1000));
    const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  }
}

// Singleton instance
export const sales2AppAPI = new Sales2AppAPI(); 