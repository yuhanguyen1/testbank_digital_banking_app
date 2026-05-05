import BottomNav from "./BottomNav";
import TopAppBar from "./TopAppBar";

type AppShellProps = {
  children: React.ReactNode;
  mobileTitle?: string;
  showMobileBack?: boolean;
  hideBottomNav?: boolean;
};

export default function AppShell({
  children,
  mobileTitle,
  showMobileBack,
  hideBottomNav,
}: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background relative overflow-hidden">
      <TopAppBar mobileTitle={mobileTitle} showMobileBack={showMobileBack} />
      <main className="flex-1 pb-[100px]">{children}</main>
      {!hideBottomNav && <BottomNav />}
    </div>
  );
}
