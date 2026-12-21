"use client";

import { User, Mail, Phone, Camera, CheckCircle2 } from "lucide-react";

import SettingsSection from "@/components/admin/settings/SettingsSection";
import { InputField } from "@/components/admin/settings/SettingsFields";

import type {
  SettingsData,
  UpdateSetting,
  SettingsText,
} from "../types/settings";

interface Props {
  settings: SettingsData;
  updateSetting: UpdateSetting;
  isPersian: boolean;
  direction: "rtl" | "ltr";
  text: SettingsText;
}

export default function ProfileSettings({
  settings,
  updateSetting,
  isPersian,
  direction,
  text,
}: Props) {
  return (
    <SettingsSection
      title={text.profileTitle}
      description={text.profileDescription}
      icon={User}
    >
      <div className="mb-6 flex flex-col items-center gap-4 rounded-2xl border border-white/[0.05] bg-white/[0.02] p-5 sm:flex-row">
        <div className="relative">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 text-3xl font-black text-white shadow-xl shadow-indigo-500/20">
            {settings.profileName.charAt(0).toUpperCase()}
          </div>

          <div
            className={`absolute -bottom-2 rounded-xl border-4 border-[#111827] bg-indigo-500 p-2 text-white ${
              isPersian ? "-left-2" : "-right-2"
            }`}
          >
            <Camera size={14} />
          </div>
        </div>

        <div className="text-center sm:text-start">
          <h3 className="font-bold text-white">{settings.profileName}</h3>

          <p className="mt-1 text-xs text-gray-500">{text.administrator}</p>

          <span className="mt-3 inline-flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2 py-1 text-[10px] text-emerald-400">
            <CheckCircle2 size={12} />
            {text.activeAccount}
          </span>
        </div>
      </div>

      <InputField
        label={text.fullName}
        icon={User}
        value={settings.profileName}
        onChange={(v) => updateSetting("profileName", v)}
      />

      <InputField
        label={text.email}
        icon={Mail}
        type="email"
        value={settings.profileEmail}
        onChange={(v) => updateSetting("profileEmail", v)}
        ltr
      />

      <InputField
        label={text.phone}
        icon={Phone}
        value={settings.profilePhone}
        onChange={(v) => updateSetting("profilePhone", v)}
        ltr
      />

      <div className="space-y-2">
        <label className="theme-text text-sm font-medium">{text.aboutMe}</label>

        <textarea
          dir={direction}
          value={settings.profileBio}
          onChange={(e) => updateSetting("profileBio", e.target.value)}
          rows={4}
          className="theme-input theme-text theme-border w-full resize-none rounded-xl border p-4 text-sm outline-none transition placeholder:text-[var(--text-muted)] focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
        />
      </div>
    </SettingsSection>
  );
}
