import { useGetAllThreadsInfiniteQuery } from "../apis/threads";
import ThreadDisplay from "../components/ThreadDisplay";
import { ThreadInfoDisplay } from "../types";
import { TextField, Button } from "@mui/material";
import React, { useRef, useState } from "react";

export default function Home() {
  const [search, setSearch] = useState<string | undefined>();

  const {
    data,
    isLoading,
    isSuccess,
    isError,
    error,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useGetAllThreadsInfiniteQuery(search ?? "");

  const threadData: ThreadInfoDisplay[] =
    data?.pages.map((page) => page.threads).flat() ?? [];

  function onFormSubmit(ev: React.FormEvent<HTMLFormElement>) {
    const formData = new FormData(ev.currentTarget);
    setSearch(formData.get("search") as string);
    ev.preventDefault();
  }

  return (
    <div>
      <form onSubmit={onFormSubmit}>
        <div
          style={{
            display: "flex",
            marginBottom: "1rem",
            marginTop: "1rem",
          }}
        >
          <TextField name="search" sx={{ flex: 1, marginRight: "0.5rem" }} />
          <Button type="submit" variant="contained">
            Search
          </Button>
        </div>
      </form>
      <ThreadDisplay
        threads={threadData}
        error={error}
        isLoading={isLoading}
        isSuccess={isSuccess}
        isError={isError}
        showAccept={false}
        emptyText={"You have no discussions yet"}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        fetchNextPage={fetchNextPage}
      />
    </div>
  );
}
