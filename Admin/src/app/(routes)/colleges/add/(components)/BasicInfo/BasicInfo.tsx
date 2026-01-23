import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { Select } from "@/src/components/ui/Selector";
import {
  ImageIcon,
  UploadCloud,
} from "lucide-react";
import { UploadProgress } from "@/src/components/ui/FileUpload";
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

  }

  const brochureInputRef = useRef<HTMLInputElement | null>(null);

  function handleBrochureClick() {
    brochureInputRef.current?.click();
  }

  function handleBrochureChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    console.log("Brochure selected:", file);
  }

  return (
    <div className="space-y-4 w-full overflow-y-auto">
      <div className="flex w-full gap-4">
        <div className="w-1/2">
          <FormField label="College Name" name="College Name">
            <Input
              id="College Name"
              name="College Name"
              type="text"
              value={""}
              placeholder="Eg: Indian Institute of Technology, Bombay"
              onChange={() => { }}
              required={true}
              disabled={false}
            />
          </FormField>
        </div>

        <div className="w-1/2">
          <FormField label="College Type" name="collegeType">
            <Select
              value=""
              onValueChange={() => { }}
              placeholder="Select College Type"
              options={[
                { label: "Public", value: "public" },
                { label: "Private", value: "private" },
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
              onValueChange={() => { }}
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
          <FormField label="City" name="city">
            <Select
              value=""
              onValueChange={() => { }}
              placeholder="Select City"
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
          <FormField label="Established Year" name="establishedYear">
            <Input
              id="establishedYear"
              name="establishedYear"
              type="number"
              value={""}
              placeholder="Eg: 2000"
              onChange={() => { }}
              required={true}
              disabled={false}
            />
          </FormField>
        </div>
        <div className="w-1/2">
          <FormField label="Rating" name="Rating">
            <Input
              id="Rating"
              name="Rating"
              type="number"
              value={""}
              placeholder="Eg: 4.8"
              onChange={() => { }}
              required={true}
              disabled={false}
            />
          </FormField>

        </div>
      </div>
      <div className="flex w-full gap-4">
        <div className="w-1/2">
          <FormField label="Accreditations & Rankings" name="accreditations">
            <Select
              value=""
              onValueChange={() => { }}
              placeholder="Select Accreditation"
              options={[
                { label: "Nirf", value: "nirf" },
                { label: "UGC", value: "ugc" },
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

      <UploadProgress progress={48} />
    </div>
  );
}
