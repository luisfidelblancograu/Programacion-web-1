import Header from "@/app/components/dashboard/Header";
import Main from "@/app/components/dashboard/Main";
import Footer from "@/app/components/Footer";

function DashBoardPage() {

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
      <Header></Header>
      <Main className="flex-1 min-h-0"></Main>
    </div>
  );
}
export default DashBoardPage;
