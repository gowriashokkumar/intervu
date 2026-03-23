import { createSlice } from "@reduxjs/toolkit";
import { authApi } from "../api/api";

const initialState = {
  schoolData: null,
};

export const authApiSlice = authApi.injectEndpoints({
  endpoints: (builder) => ({
    authService: builder.mutation({
      query: (body) => ({
        url: `/auth/student-login`,
        method: `POST`,
        body,
        responseHandler: async (res) => res.json(),
      }),
      transformErrorResponse: ({ originalStatus, status, data }) => ({
        status: originalStatus ?? status,
        data,
      }),
      invalidatesTags: ["Auth"],
    }),
    getSchoolInfoService: builder.query({
      query: () => {
        return `/auth/school-info`;
      },
      transformResponse: (res) => {
        return res;
      },
      transformErrorResponse: ({ originalStatus, status, data }) => ({
        status: originalStatus ?? status,
        data,
      }),
      providesTags: ["Auth"],
    }),
  }),
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSchoolData: (state, action) => {
      state.schoolData = action.payload;
    },
    clearSchoolData: (state) => {
      state.schoolData = null;
    },
  },
});

export const { useAuthServiceMutation, useLazyGetSchoolInfoServiceQuery } =
  authApiSlice;
export const { setSchoolData, clearSchoolData } = authSlice.actions;
export default authSlice.reducer;
