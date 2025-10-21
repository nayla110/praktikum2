import MyCard from "./components/Card";
import Navbar from "../components/Navbar"; 
export default function AboutPage() {
  return (
    <>
      <Navbar /> {}
      <div className="flex justify-center items-center min-h-[80vh] bg-gray-50">
        <MyCard
          title="Tentang Kami"
          description="Aplikasi ini dibuat untuk memperkuat komunikasi lintas wilayah di Indonesia melalui diskusi budaya dan pendidikan."
        />
      </div>
    </>
  );
}
