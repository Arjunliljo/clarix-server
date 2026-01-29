import { Button } from "@/components/common/Button";

type NavigationTab = {
  label: string;
  variant: "primary" | "outline";
};

const NAV_TABS: NavigationTab[] = [
  { label: "Overview", variant: "primary" },
  { label: "Courses", variant: "outline" },
  { label: "Admission", variant: "outline" },
  { label: "Fees", variant: "outline" },
  { label: "Placements", variant: "outline" },
  { label: "Campus life", variant: "outline" },
  { label: "Gallery", variant: "outline" },
  { label: "Reviews", variant: "outline" },
  { label: "FAQ", variant: "outline" },
];

export default function NavigationTabs({ college }: any) {
  return (
    <div className="hidden lg:block w-full mt-[8rem] p-4 rounded-lg bg-white shadow-[0_1px_4px_0_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-center gap-3">
        {NAV_TABS.map((tab) => (
          <Button key={tab.label} variant={tab.variant}>
            {tab.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
