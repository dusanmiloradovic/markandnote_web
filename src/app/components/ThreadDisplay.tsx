import {useGetAllAccessibleThreadsQuery} from "../apis/threads";

export default () => {
  const {
    data: threads,
    isLoading,
    isSuccess,
    isError,
    error
  } = useGetAllAccessibleThreadsQuery();
  if (isLoading) {
    return <div>Loading</div>;
  }
  if (isError) {
    return <div>Error:{error.toString()}</div>
  }
  if (!threads) {
    return null;
  }

  return <div>{
    threads.map(t => {
      return <div>
        <div>{t.siteurl}</div>
        <div>{t.threadName}</div>
        <div>{t.description}</div>
      </div>;
    })
  }
  </div>;
}
