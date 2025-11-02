"use client";

import { useState } from "react";

import { toast } from "sonner";
import { strings } from "../utils/strings";

import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { submitRSVP } from "../actions/submitRSVP";

const RSVPForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [accompany, setAccompany] = useState<string | null>(null);
  const [attendance, setAttendance] = useState("yes");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      setErrors({ name: "Name is required" });
      return;
    }
    if (!email) {
      setErrors({ email: "Email is required" });
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("accompany", accompany || "0");
    formData.append("attendance", attendance);

    console.log(formData, "FormData");
    setIsLoading(true);
    const res = await submitRSVP(formData);

    if (res.success) {
      toast("Success", {
        description: strings.thankYouMessage,
      });
      //Reset form
      setName("");
      setEmail("");
      setAccompany(null);
      setAttendance("yes");
      setErrors({});
    } else {
      toast("Error", {
        description: res.message,
      });

      if (res.error) {
        if (res.error.code === "23505") {
          setErrors({ email: "Email already exists (You already responded)" });
        }
      }
    }

    setIsLoading(false);
  };

  const openGoogleMaps = () => {
    const encodedLocation = encodeURIComponent(strings.eventLocation);
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodedLocation}`
    );
  };

  return (
    <div className="max-w-md mx-auto my-10">
      <h1 className="text-2xl font-bold mb-4">{strings.title}</h1>
      <p className="mb-6">{strings.description}</p>

      <div className="mb-6">
        <Label className="mb-1">{strings.eventDateLabel}</Label>
        {/* <p>{new Date().toLocaleDateString()}</p> */}
        <Calendar
          mode="single"
          selected={new Date()}
          fromDate={new Date()}
          toDate={new Date()}
          defaultMonth={new Date()}
          ISOWeek
          className="rounded-md border w-full flex flex-col items-center"
        />

        <div className="mt-4">
          <Button
            type="button"
            variant={"outline"}
            onClick={openGoogleMaps}
            className="w-full"
          >
            <MapPin />
            {strings.viewOnMapButton}
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label className="mb-1" htmlFor="name">
            {strings.nameLabel}
          </Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>
        <div>
          <Label className="mb-1" htmlFor="email">
            {strings.emailLabel}
          </Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>
        <div>
          <Label className="mb-1" htmlFor="accompany">
            {strings.accompanyLabel}
          </Label>
          <Input
            id="accompany"
            type="number"
            min="0"
            value={accompany || ""}
            onChange={(e) => setAccompany(e.target.value)}
          />
        </div>
        <div>
          <Label className="mb-3">{strings.rsvpLabel}</Label>
          <RadioGroup value={attendance} onValueChange={setAttendance}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="yes" id="yes" />
              <Label className="mb-1" htmlFor="yes">
                {strings.yesOption}
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="no" id="no" />
              <Label htmlFor="no">{strings.noOption}</Label>
            </div>
          </RadioGroup>
        </div>
        <Button disabled={isLoading} type="submit">
          {isLoading ? "Sending" : strings.submitButton}
        </Button>
      </form>
    </div>
  );
};

export default RSVPForm;
