import { MapPin, MoreVertical } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { CollegeStats } from "./CollegeStats";

export interface College {
  id: string;
  name: string;
  location: string;
  type: string;
  status: string;
  courses: number;
  students: number;
  rating: number;
  image: string;
}

interface CollegeListItemProps {
  college: College;
  isSelected: boolean;
  onToggleSelection: (id: string) => void;
  showDivider: boolean;
}

export function CollegeListItem({
  college,
  isSelected,
  onToggleSelection,
  showDivider,
}: CollegeListItemProps) {
  return (
    <div>
      <div className="flex items-center justify-between w-full py-2">
        {/* Left Section: Checkbox, Image, Info */}
        <div className="flex gap-3 items-center flex-1">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onToggleSelection(college.id)}
            className="w-3.5 h-3.5 border-[0.5px] border-[#a6c3b9] border-solid rounded-[3px] cursor-pointer"
          />
          <div className="flex gap-3 items-center">
            {/* College Image */}
            <div className="h-12 w-12 rounded-xl overflow-hidden bg-gray-200 flex-shrink-0">
              <img
                src={college.image}
                alt={college.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* College Info */}
            <div className="flex flex-col gap-0.5">
              <div className="flex gap-2 items-center">
                <h3 className="font-medium text-base leading-5 text-[#364440] whitespace-nowrap">
                  {college.name}
                </h3>
                <StatusBadge status={college.status} />
              </div>
              <div className="flex gap-2 items-center">
                <div className="flex gap-0.5 items-center h-4">
                  <MapPin className="w-4 h-4 text-[rgba(54,68,62,0.6)]" />
                  <span className="text-xs font-normal leading-4 text-[rgba(54,68,62,0.6)] tracking-[-0.28px] whitespace-nowrap">
                    {college.location}
                  </span>
                </div>
                <div className="w-1 h-1 rounded-full bg-[#868f8b]" />
                <span className="text-xs font-normal leading-4 text-[#868f8b] whitespace-nowrap">
                  {college.type}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section: Stats and Options */}
        <div className="flex gap-6 items-center px-0">
          <CollegeStats
            courses={college.courses}
            students={college.students}
            rating={college.rating}
          />

          {/* Options Menu */}
          <button className="w-5 h-5 flex items-center justify-center cursor-pointer">
            <MoreVertical className="w-5 h-5 text-[#364440]" />
          </button>
        </div>
      </div>

      {/* Divider */}
      {showDivider && <div className="h-px bg-[#aac4bc] w-full mt-2" />}
    </div>
  );
}

