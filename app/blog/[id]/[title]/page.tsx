import BlogCard from "./components/BlogCard";

interface BlogProp {
  params: {
    id: string;
    title: string;
  };
}

export default function BlogDetail({ params }: BlogProp) {
  return (
    <div>
      <h1>Detail Blog dengan ID: {params.id}</h1>
      <h2>Judul Blog: {params.title}</h2>
      <BlogCard
        title={`Blog ${params.title}`}
        description={`Ini adalah deskripsi dari blog dengan ID ${params.id}.`}
      />
    </div>
  );
}
