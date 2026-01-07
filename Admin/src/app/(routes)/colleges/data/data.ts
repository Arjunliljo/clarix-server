import { BarChart3, Building, Clock, Target } from "lucide-react";
import { Activity } from "react";

export const MatrixItems = [
  {
    value: 1245,
    label: "Total Colleges",
    change: 12,
    color: "#0dba85",
    icon: BarChart3,
  },
  {
    value: 3580,
    label: "Total Courses",
    change: 8,
    color: "#1e56a0",
    icon: Building,
  },
  {
    value: 1115,
    label: "Live",
    change: 8,
    color: "#a01e68",
    icon: Target,
  },
  {
    value: 213,
    label: "Under Review",
    change: 8,
    color: "#ffc107",
    icon: Activity,
  },
  {
    value: 23,
    label: "Pending verification",
    change: -8,
    color: "#a01e1e",
    icon: Clock,
  },
];