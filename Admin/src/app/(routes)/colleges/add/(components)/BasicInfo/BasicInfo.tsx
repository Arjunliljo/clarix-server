import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { Select } from "@/src/components/ui/Selector";
import {
  ImageIcon,
  UploadCloud,
  FileText,
  X,
} from "lucide-react";
import { UploadProgress } from "@/src/components/ui/FileUpload";
import { useRef } from "react";


interface BasicInfoProps {
  formData: any;
  onUpdate: (field: string, value: any) => void;
}

export default function BasicInfo({ formData, onUpdate }: BasicInfoProps) {
  const logoInputRef = useRef<HTMLInputElement | null>(null);

  function handleLogoClick() {
    logoInputRef.current?.click();
  }

  function handleLogoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    onUpdate("logo", file);
  }

  function handleRemoveLogo() {
    onUpdate("logo", null);
    if (logoInputRef.current) {
      logoInputRef.current.value = "";
    }
  }

  const brochureInputRef = useRef<HTMLInputElement | null>(null);

  function handleBrochureClick() {
    brochureInputRef.current?.click();
  }

  function handleBrochureChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    onUpdate("brochure", file);
  }

  function handleRemoveBrochure() {
    onUpdate("brochure", null);
    if (brochureInputRef.current) {
      brochureInputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-4 w-full overflow-y-auto">
      <div className="flex w-full gap-4">
        <div className="w-1/2">
          <FormField label="College Name" name="College Name">
            <Input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              placeholder="Eg: Indian Institute of Technology, Bombay"
              onChange={(e) => onUpdate("name", e.target.value)}
              required={true}
              disabled={false}
            />
          </FormField>
        </div>

        <div className="w-1/2">
          <FormField label="College Type" name="collegeType">
            <Select
              value={formData.type}
              onValueChange={(value) => onUpdate("type", value)}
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
              value={formData.state}
              onValueChange={(value) => onUpdate("state", value)}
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
              value={formData.city}
              onValueChange={(value) => onUpdate("city", value)}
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
              value={formData.establishedYear}
              placeholder="Eg: 2000"
              onChange={(e) => onUpdate("establishedYear", e.target.value)}
              required={true}
              disabled={false}
            />
          </FormField>
        </div>
        <div className="w-1/2">
          <FormField label="Rating" name="Rating">
            <Input
              id="rating"
              name="rating"
              type="number"
              value={formData.rating}
              placeholder="Eg: 4.8"
              onChange={(e) => onUpdate("rating", e.target.value)}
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
              value={formData.accreditation}
              onValueChange={(value) => onUpdate("accreditation", value)}
              placeholder="Select Accreditation"
              options={[
                { label: "NIRF", value: "NIRF" },
                { label: "AACSB", value: "AACSB" },
                { label: "EQUIS", value: "EQUIS" },
                { label: "AMBA", value: "AMBA" },
                { label: "Other", value: "Other" },
              ]}
            />
          </FormField>
        </div>

        <FormField label="Add Logo" name="logo" className="w-1/2">
          {formData.logo ? (
            <div className="h-10 rounded-lg border border-emerald-300/60 bg-emerald-50/40 px-3 flex items-center justify-between w-full">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-emerald-100 flex items-center justify-center">
                  <ImageIcon className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-700 font-medium truncate max-w-[200px]">
                    {formData.logo?.name || "Logo uploaded"}
                  </span>
                  {formData.logo?.size && (
                    <span className="text-[10px] text-gray-500">
                      {(formData.logo.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveLogo();
                }}
                className="p-1 hover:bg-red-100 rounded transition-colors"
              >
                <X className="w-3 h-3 text-red-600" />
              </button>
            </div>
          ) : (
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
          )}

          <input
            ref={logoInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleLogoChange}
          />
        </FormField>
      </div>


      {formData.brochure ? (
        <div className="rounded-lg border border-emerald-300/60 bg-emerald-50/30 py-6 px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
              <FileText className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-gray-700 font-medium">
                {formData.brochure?.name || "Brochure uploaded"}
              </p>
              <p className="text-xs text-gray-500">
                {formData.brochure?.size
                  ? `${(formData.brochure.size / 1024 / 1024).toFixed(2)} MB`
                  : ""}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleRemoveBrochure();
            }}
            className="p-2 hover:bg-emerald-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      ) : (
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
      )}

      <input
        ref={brochureInputRef}
        type="file"
        accept=".pdf,.doc,.docx,image/*"
        className="hidden"
        onChange={handleBrochureChange}
      />

  
    </div>
  );
}
