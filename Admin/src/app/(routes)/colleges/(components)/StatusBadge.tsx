interface StatusBadgeProps {
  status: string;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "Live":
      return {
        bg: "bg-[rgba(11,255,84,0.2)]",
        text: "text-[#08ab41]",
      };
    case "Under Review":
      return {
        bg: "bg-[rgba(255,145,11,0.2)]",
        text: "text-[#da710f]",
      };
    case "Draft":
      return {
        bg: "bg-[rgba(134,143,139,0.2)]",
        text: "text-[#7d8682]",
      };
    default:
      return {
        bg: "bg-[rgba(134,143,139,0.2)]",
        text: "text-[#7d8682]",
      };
  }
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusColors = getStatusColor(status);

  return (
    <span
      className={`${statusColors.bg} ${statusColors.text} px-3 py-1 rounded-[40px] text-xs font-normal leading-5 tracking-[-0.28px] whitespace-nowrap`}
    >
      {status}
    </span>
  );
}

