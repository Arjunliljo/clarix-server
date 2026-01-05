"use client";

import React from "react";

interface TableRow {
  college: string;
  course: string;
  category: string;
  categoryColor: string;
  categoryBgColor: string;
}

interface BlogTableProps {
  title?: string;
  rows: TableRow[];
}

export default function BlogTable({ title, rows }: BlogTableProps) {
  return (
    <div className="bg-white rounded-[20px] shadow-[1px_4px_31px_0px_rgba(0,0,0,0.04)] overflow-hidden max-w-[930px] w-full overflow-x-auto">
      {/* Table Header */}
      <div className="flex items-center border-b border-[#eaeaea] min-w-[930px]">
        <div className="bg-[#f6f7ff] border-r border-white h-[60px] flex items-center justify-center rounded-tl-[14px] w-[320px] px-4">
          <p className="font-helvetica font-medium leading-[28px] text-[#162447] text-[18px] sm:text-[20px] tracking-[-0.4px] text-center">
            Name of the College
          </p>
        </div>
        <div className="bg-[#f6f7ff] border-r border-white h-[60px] flex items-center justify-center w-[319px] px-4">
          <p className="font-helvetica font-medium leading-[28px] text-[#162447] text-[18px] sm:text-[20px] tracking-[-0.4px] text-center">
            Expected Course
          </p>
        </div>
        <div className="bg-[#f6f7ff] h-[60px] flex items-center justify-center rounded-tr-[14px] w-[291px] px-4">
          <p className="font-helvetica font-medium leading-[28px] text-[#162447] text-[18px] sm:text-[20px] tracking-[-0.4px] text-center">
            Category
          </p>
        </div>
      </div>

      {/* Table Rows */}
      <div className="flex flex-col min-w-[930px]">
        {rows.map((row, index) => (
          <div
            key={index}
            className="flex items-center border-b border-[#eaeaea] min-h-[60px] bg-white"
          >
            <div className="pl-[30px] pr-4 w-[320px] py-4">
              <p className="font-poppins text-[14px] sm:text-[16px] leading-[20px] text-[#162447]">
                {row.college}
              </p>
            </div>
            <div className="w-[319px] flex items-center justify-center px-4 py-4">
              <p className="font-poppins text-[14px] sm:text-[16px] leading-[20px] text-[#162447] text-center">
                {row.course}
              </p>
            </div>
            <div className="w-[291px] flex items-center justify-center pr-[30px] pl-4 py-4">
              <div
                className="px-[16px] py-[10px] rounded-[30px]"
                style={{
                  backgroundColor: row.categoryBgColor,
                }}
              >
                <p
                  className="font-poppins text-[14px] sm:text-[16px] leading-[20px] whitespace-nowrap"
                  style={{ color: row.categoryColor }}
                >
                  {row.category}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
