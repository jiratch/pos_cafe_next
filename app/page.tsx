import MenuBar from "@/components/menu-bar";
import Orders from "@/components/orders";
import Menu from "@/components/menu";
export default function Main() {
  return (
    <>
      <div className="flex flex-col h-screen">
        <MenuBar />
        <main className="flex flex-row w-screen min-h-0 flex-1">
          <div className="flex-1 overflow-y-auto pb-10">
              <Menu />
          </div>
          <aside className="w-96 bg-white">
            <Orders />
          </aside>
        </main>
      </div>
    </>
  );
}
