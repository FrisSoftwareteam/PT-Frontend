import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export type AdminUser = {
  id: number;
  email: string;
  first_name?: string | null;
  last_name?: string | null;
  department?: string | null;
  is_active?: boolean;
  last_login_at?: string | null;
};

export type SimulationUser = Pick<AdminUser, "id" | "email" | "first_name" | "last_name" | "department">;

type SimulationUsersResponse = {
  success?: boolean;
  users?: SimulationUser[];
  message?: string;
};

type SimulateLoginResponse = {
  success?: boolean;
  message?: string;
  user?: AdminUser;
};

type CurrentUserResponse = {
  success?: boolean;
  user?: AdminUser;
  roles?: string[];
  permissions?: string[];
};

const INTERNAL_API_BASE = "/api";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: INTERNAL_API_BASE,
    credentials: "include",
    prepareHeaders: (headers) => {
      headers.set("Accept", "application/json");
      return headers;
    },
  }),
  tagTypes: ["Auth"],
  endpoints: (builder) => ({
    getSimulationUsers: builder.query<SimulationUser[], void>({
      query: () => "/auth/simulation-users",
      transformResponse: (response: SimulationUsersResponse) => response?.users ?? [],
    }),
    simulateLogin: builder.mutation<SimulateLoginResponse, { email: string }>({
      query: (body) => ({
        url: "/auth/simulate",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),
    getCurrentUser: builder.query<CurrentUserResponse, void>({
      query: () => "/me",
      providesTags: ["Auth"],
    }),
  }),
});

export const { useGetSimulationUsersQuery, useSimulateLoginMutation, useGetCurrentUserQuery } = baseApi;
