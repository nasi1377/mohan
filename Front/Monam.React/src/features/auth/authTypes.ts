export interface LoginFormValues {
    username: string;
    password: string;
}

export interface LoginResponse {
    accessToken: string;
    username: string;
    expiresAt: string;
}