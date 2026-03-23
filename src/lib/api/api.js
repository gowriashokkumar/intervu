import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

var AuthToken = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJhYTdlZTFkZS04NmQ3LTRiMGMtYTQ0NC03MDA5Njc3MGYyYWUiLCJzY2hvb2xJZCI6IjEwMmUyZTc4LWU2NzQtNDRlMS1iOTIyLThhYWY5MjYwMDVlMiIsImFkbWlzc2lvbk5vIjoiQU1EMDAwMDAwMiIsImFkbWlzc2lvbmRhdGUiOiIyMDI1LTExLTEzIiwicm9sbG5vIjoiMDUiLCJjbGFzc0lkIjoiY2U2ZDI0YWUtNzMyYS00OGIwLTliMDYtMDQ5ZmJmNGRhYWY2IiwiY2xhc3NOYW1lIjoiQ2xhc3MgMTIiLCJzZWN0aW9uSWQiOiIyNGE1YjQyOC05MjQ3LTRiYmYtYWE2OS05ZDdjNWNiZWQwY2MiLCJzZWN0aW9uTmFtZSI6IkIiLCJ0ZWFjaGVySWQiOiI0YWU3MmYwOS01MWE5LTRhZDQtOTg4ZS04M2I4NGZiYmQ2MWEiLCJuYW1lIjoiSGVtYW5hdGhhbiBBIFMiLCJkb2IiOiIxMy0wOS0yMDAxIiwiZW1haWwiOiJoZW1zLjJrMDFAZ21haWwuY29tIiwicm9sZSI6IlN0dWRlbnQiLCJpYXQiOjE3NzM3MzI4OTYsImV4cCI6MTc3MzgxOTI5Nn0.8ON-r169_XfZnLJxeC-JUpLKVReOd9X6h5pWBmoNK6E`

const prepareBaseQuery = (baseUrl) =>
  fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers) => {
      const token = AuthToken
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  });

export const createCustomApi = (reducerPath, baseUrl, tagTypes) =>
  createApi({
    reducerPath,
    baseQuery: prepareBaseQuery(baseUrl),
    tagTypes,
    // eslint-disable-next-line no-unused-vars
    endpoints: (builder) => ({}),
  });

export const authApi = createCustomApi(
  "authApi",
  "https://sos.director.sasthra.in",
  ["Auth"],
);
