import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { Select } from "@/src/components/ui/Selector";

export default function BasicInfo() {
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
    </div>
  );
}
