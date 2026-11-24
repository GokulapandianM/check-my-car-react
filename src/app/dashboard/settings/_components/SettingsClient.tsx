"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PersonalInfoTab } from "./PersonalInfoTab";
import { PasswordTab } from "./PasswordTab";

const TABS = [
  { value: "personal", label: "Personal Info" },
  { value: "password", label: "Password" },
];

export function SettingsClient() {
  return (
    <div className="max-w-[680px] animate-fadeUp">
      <h1 className="mb-6 font-heading text-[clamp(24px,4vw,32px)] font-bold text-foreground">Settings</h1>

      <Tabs defaultValue="personal">
        <TabsList className="mb-6 h-auto flex-wrap justify-start gap-1 bg-gray-50 p-1.5">
          {TABS.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="rounded-[8px] px-3.5 py-2 text-[13px]">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="personal">
          <PersonalInfoTab />
        </TabsContent>
        <TabsContent value="password">
          <PasswordTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
