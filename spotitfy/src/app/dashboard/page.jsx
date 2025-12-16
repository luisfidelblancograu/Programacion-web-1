import Header from "@/app/components/dashboard/Header";
import Main from "@/app/components/dashboard/Main";

function DashBoardPage() {

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
      <Header className="flex justify-between items-center border-b border-zinc-700 p-6"></Header>
      <Main className="flex-1 min-h-0"></Main>
    </div>
  );
}
export default DashBoardPage;
