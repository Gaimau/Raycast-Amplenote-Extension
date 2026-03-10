import { ApiClient } from '../utils/apiClient';
import { Task, ApiResponse } from '../types';

export async function addTask(task: Task): Promise<ApiResponse> {
    const apiClient = new ApiClient();
    try {
        const response = await apiClient.createTask(task);
        return response;
    } catch (error) {
        throw new Error(`Failed to add task: ${error.message}`);
    }
}