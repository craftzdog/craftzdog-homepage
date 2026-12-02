export default async function HomePage() {
  const data = await getData();

  return <title>{data.title}</title>;
}

const getData = async () => {
  const data = {
    title: "Takuya Matsuyama",
  };

  return data;
};

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
