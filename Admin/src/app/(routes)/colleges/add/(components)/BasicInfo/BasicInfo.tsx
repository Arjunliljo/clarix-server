import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { Select } from "@/src/components/ui/Selector";
import {
  ImageIcon,
  UploadCloud,
  ArrowLeft,
  Save,
  ArrowRight,
} from "lucide-react";
import { UploadProgress } from "./(components)/UploadSection";
import { useRef } from "react";

export default function BasicInfo() {
  const logoInputRef = useRef<HTMLInputElement | null>(null);

  function handleLogoClick() {
    logoInputRef.current?.click();
  }

  function handleLogoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    console.log("Logo selected:", file);
    // TODO: upload or preview
  }

  const brochureInputRef = useRef<HTMLInputElement | null>(null);

  function handleBrochureClick() {
    brochureInputRef.current?.click();
  }

  function handleBrochureChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    console.log("Brochure selected:", file);
    // TODO: upload or preview
  }

  return (
    <div className="space-y-4 w-full">
      <FormField label="College Name" name="College Name">
        <Input
          id="College Name"
          name="College Name"
          type="text"
          value={""}
          placeholder="Eg: Indian Institute of Technology, Bombay"
          onChange={() => {}}
          required={true}
          disabled={false}
          className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
      </FormField>

      <div className="flex w-full gap-4">
        <div className="w-1/2">
          <FormField label="State" name="state">
            <Select
              value=""
              onValueChange={() => {}}
              placeholder="Select State"
              options={[
                { label: "Kerala", value: "kerala" },
                { label: "Karnataka", value: "karnataka" },
                { label: "Tamil Nadu", value: "tamil-nadu" },
                { label: "Telangana", value: "telangana" },
              ]}
            />
          </FormField>
        </div>
        <div className="w-1/2">
          <FormField label="State" name="state">
            <Select
              value=""
              onValueChange={() => {}}
              placeholder="Select State"
              options={[
                { label: "Kerala", value: "kerala" },
                { label: "Karnataka", value: "karnataka" },
                { label: "Tamil Nadu", value: "tamil-nadu" },
                { label: "Telangana", value: "telangana" },
              ]}
            />
          </FormField>
        </div>
      </div>
      <div className="flex w-full gap-4">
        <div className="w-1/2">
          <FormField label="State" name="state">
            <Select
              value=""
              onValueChange={() => {}}
              placeholder="Select State"
              options={[
                { label: "Kerala", value: "kerala" },
                { label: "Karnataka", value: "karnataka" },
                { label: "Tamil Nadu", value: "tamil-nadu" },
                { label: "Telangana", value: "telangana" },
              ]}
            />
          </FormField>
        </div>
        <div className="w-1/2">
          <FormField label="State" name="state">
            <Select
              value=""
              onValueChange={() => {}}
              placeholder="Select State"
              options={[
                { label: "Kerala", value: "kerala" },
                { label: "Karnataka", value: "karnataka" },
                { label: "Tamil Nadu", value: "tamil-nadu" },
                { label: "Telangana", value: "telangana" },
              ]}
            />
          </FormField>
        </div>
      </div>
      <div className="flex w-full gap-4">
        <div className="w-1/2">
          <FormField label="State" name="state">
            <Select
              value=""
              onValueChange={() => {}}
              placeholder="Select State"
              options={[
                { label: "Kerala", value: "kerala" },
                { label: "Karnataka", value: "karnataka" },
                { label: "Tamil Nadu", value: "tamil-nadu" },
                { label: "Telangana", value: "telangana" },
              ]}
            />
          </FormField>
        </div>
        <div className="w-1/2">
          <FormField label="State" name="state">
            <Select
              value=""
              onValueChange={() => {}}
              placeholder="Select State"
              options={[
                { label: "Kerala", value: "kerala" },
                { label: "Karnataka", value: "karnataka" },
                { label: "Tamil Nadu", value: "tamil-nadu" },
                { label: "Telangana", value: "telangana" },
              ]}
            />
          </FormField>
        </div>
      </div>

      <div className="flex w-full gap-4">
        {/* Left Column */}
        <div className="w-1/2">
          <FormField label="Accreditations & Rankings" name="accreditations">
            <Select
              value=""
              onValueChange={() => {}}
              placeholder="Select State"
              options={[
                { label: "A", value: "a" },
                { label: "B", value: "b" },
                { label: "C", value: "c" },
                { label: "D", value: "d" },
                { label: "E", value: "e" },
              ]}
            />
          </FormField>
        </div>

        <FormField label="Add Logo" name="logo" className="w-1/2">
          <div
            onClick={handleLogoClick}
            className="h-10 rounded-lg border border-dashed border-emerald-300/60 bg-emerald-50/40 px-3 flex items-center justify-between w-full cursor-pointer hover:bg-emerald-50"
          >
            <div className="flex items-center gap-2 text-sm text-emerald-700">
              <ImageIcon className="w-4 h-4" />
              <span className="font-medium">
                Drag & drop your Company Logo here
              </span>
            </div>
            <span className="text-xs text-gray-500">Max size: 3 MB</span>
          </div>

          <input
            ref={logoInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleLogoChange}
          />
        </FormField>
      </div>

      {/* Brochure Upload Box */}
      <div
        onClick={handleBrochureClick}
        className="rounded-lg border border-dashed border-emerald-300/60 bg-emerald-50/30 py-6 flex flex-col items-center justify-center cursor-pointer hover:bg-emerald-50"
      >
        <UploadCloud className="w-8 h-8 text-emerald-600 mb-2" />
        <p className="text-sm text-gray-700 font-medium">
          Drag & drop your brochure here
        </p>
        <p className="text-xs text-gray-500">Max size: 10 MB</p>
      </div>

      <input
        ref={brochureInputRef}
        type="file"
        accept=".pdf,.doc,.docx,image/*"
        className="hidden"
        onChange={handleBrochureChange}
      />

      <UploadProgress />

      {/* Form Action Footer */}
      <div className="flex items-center justify-between pt-6 sticky bottom-[0px] bg-white">
        {/* Back Button */}
        <button className="flex items-center gap-2 text-gray-700 hover:text-black">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back</span>
        </button>

        <div className="flex items-center gap-4">
          {/* Save Draft */}
          <button className="flex items-center gap-2 text-gray-700 hover:text-black">
            <Save className="w-4 h-4" />
            <span className="text-sm font-medium">Save Draft</span>
          </button>

          {/* Next Button */}
          <button className="flex items-center gap-2 bg-emerald-500 text-white px-4 h-9 rounded-lg hover:bg-emerald-600">
            <span className="text-sm font-medium">Next</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
