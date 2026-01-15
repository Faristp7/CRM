"use client";

import { FormInput, FormGroup } from "@/components/forms/form-elements";
import { Store, Receipt, Bell, Shield } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
        <p className="text-muted-foreground mt-1">
          Configure your IonByte CRM preferences.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 space-y-2">
          <SettingsNav icon={Store} label="Store Information" active />
          <SettingsNav icon={Receipt} label="Tax & GST" />
          <SettingsNav icon={Shield} label="Invoice Branding" />
          <SettingsNav icon={Bell} label="Notifications" />
        </div>

        <div className="flex-1">
          <div className="glass-card p-8 rounded-[2.5rem]">
            <div className="max-w-2xl">
              <FormGroup label="Business Details">
                <FormInput
                  label="Store Name"
                  defaultValue="IonByte Mobile Hub"
                />
                <FormInput label="Owner Name" defaultValue="Shibin Joseph" />
                <FormInput
                  label="Official Email"
                  defaultValue="contact@ionbyte.in"
                />
                <FormInput
                  label="Contact Number"
                  defaultValue="+91 99999 88888"
                />
              </FormGroup>

              <div className="mt-12">
                <FormGroup label="Location & Address">
                  <div className="md:col-span-2">
                    <FormInput
                      label="Full Address"
                      defaultValue="123, Tech Plaza, MG Road, Kochi, Kerala"
                    />
                  </div>
                  <FormInput label="City" defaultValue="Kochi" />
                  <FormInput label="Pincode" defaultValue="682001" />
                </FormGroup>
              </div>

              <div className="mt-12 pt-8 border-t border-white/5 flex justify-end gap-4">
                <button className="px-8 py-3 bg-white/5 border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-colors">
                  Discard Changes
                </button>
                <button className="px-8 py-3 bg-primary text-primary-foreground rounded-2xl font-black shadow-lg shadow-primary/20">
                  Save Configuration
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsNav({ icon: Icon, label, active }: any) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer ${
        active
          ? "bg-primary/20 text-primary font-bold border border-primary/20"
          : "text-muted-foreground hover:bg-white/5"
      }`}
    >
      <Icon size={18} />
      <span className="text-sm">{label}</span>
    </div>
  );
}
