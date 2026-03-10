class ApiClient {
    private baseUrl: string;

    constructor() {
        this.baseUrl = 'https://api.amplenote.com/v1'; // Replace with the actual base URL of the AmpleNote API
    }

    async createTask(taskData: object): Promise<any> {
        const response = await fetch(`${this.baseUrl}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.getToken()}` // Implement getToken method to retrieve the token
            },
            body: JSON.stringify(taskData)
        });

        if (!response.ok) {
            throw new Error(`Error: ${response.statusText}`);
        }

        return await response.json();
    }

    private getToken(): string {
        // Implement logic to retrieve the API token
        return 'your_api_token'; // Placeholder
    }
}