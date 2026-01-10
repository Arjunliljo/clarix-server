interface StatusBadgeProps {
    status: string;
}

const getStatusColor = (status: string) => {
    switch (status) {
        case "Active":
            return {
                bg: "bg-[rgba(11,255,84,0.2)]",
                text: "text-[#0B9F3F]",
            };
        case "Closed":
            return {
                bg: "bg-[#FFCECE]",
                text: "text-[#AB0808]",
            };
        default:
            return {
                bg: "bg-[rgba(11,255,84,0.2)]",
                text: "text-[#0B9F3F]",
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

