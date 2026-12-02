import { Link } from "waku";

export default async function NotFoundPage() {
  return (
    <>
      <title>Not found - Takuya Matsuyama</title>
      <article>
        <h1 className="text-3xl font-bold tracking-tight">Not found</h1>
        <p className="mt-4 text-stone-300">There is nothing at this address.</p>
        <Link to="/" className="mt-6 inline-block text-amber-300 underline underline-offset-4">
          Back to the campsite
        </Link>
      </article>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
