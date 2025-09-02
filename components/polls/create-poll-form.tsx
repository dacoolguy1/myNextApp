"use client";

import * as React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Plus,
  Minus,
  Calendar as CalendarIcon,
  Clock,
  Globe,
  Lock,
  Users,
  CheckSquare,
  Square,
  Loader2,
} from "@/components/ui/icons";
import { format } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { CreatePollForm } from "@/types";

interface CreatePollFormProps {
  onSubmit: (data: CreatePollForm) => Promise<void>;
  isLoading?: boolean;
  error?: string;
  initialData?: Partial<CreatePollForm>;
}

const POLL_CATEGORIES = [
  "General",
  "Technology",
  "Sports",
  "Entertainment",
  "Politics",
  "Education",
  "Health",
  "Business",
  "Science",
  "Other",
];

export function CreatePollForm({
  onSubmit,
  isLoading = false,
  error,
  initialData,
}: CreatePollFormProps) {
  const [formData, setFormData] = useState<CreatePollForm>({
    title: initialData?.title || "",
    description: initialData?.description || "",
    options: initialData?.options || ["", ""],
    expiresAt: initialData?.expiresAt || undefined,
    allowMultipleVotes: initialData?.allowMultipleVotes || false,
    isPublic: initialData?.isPublic ?? true,
    category: initialData?.category || "",
  });

  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});
  const [showExpiration, setShowExpiration] = useState(
    !!initialData?.expiresAt,
  );

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    // Title validation
    if (!formData.title.trim()) {
      errors.title = "Poll title is required";
    } else if (formData.title.length < 5) {
      errors.title = "Poll title must be at least 5 characters long";
    } else if (formData.title.length > 200) {
      errors.title = "Poll title must be less than 200 characters";
    }

    // Description validation (optional)
    if (formData.description && formData.description.length > 1000) {
      errors.description = "Description must be less than 1000 characters";
    }

    // Options validation
    const validOptions = formData.options.filter(
      (option) => option.trim().length > 0,
    );
    if (validOptions.length < 2) {
      errors.options = "Poll must have at least 2 options";
    } else if (validOptions.length > 10) {
      errors.options = "Poll can have maximum 10 options";
    }

    // Check for duplicate options
    const optionTexts = validOptions.map((opt) => opt.toLowerCase().trim());
    const duplicates = optionTexts.filter(
      (item, index) => optionTexts.indexOf(item) !== index,
    );
    if (duplicates.length > 0) {
      errors.options = "Poll options must be unique";
    }

    // Individual option validation
    validOptions.forEach((option, index) => {
      if (option.length > 100) {
        errors[`option_${index}`] = "Option must be less than 100 characters";
      }
    });

    // Expiration validation
    if (formData.expiresAt && formData.expiresAt <= new Date()) {
      errors.expiresAt = "Expiration date must be in the future";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Clean up options - remove empty ones
    const cleanedData: CreatePollForm = {
      ...formData,
      title: formData.title.trim(),
      description: formData.description?.trim() || undefined,
      options: formData.options
        .filter((option) => option.trim().length > 0)
        .map((option) => option.trim()),
      expiresAt: showExpiration ? formData.expiresAt : undefined,
      category: formData.category || undefined,
    };

    try {
      await onSubmit(cleanedData);
    } catch (error) {
      console.error("Create poll error:", error);
    }
  };

  const handleChange = (field: keyof CreatePollForm, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear validation error when user starts typing
    if (validationErrors[field]) {
      setValidationErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    handleChange("options", newOptions);

    // Clear specific option error
    if (validationErrors[`option_${index}`]) {
      setValidationErrors((prev) => ({ ...prev, [`option_${index}`]: "" }));
    }
  };

  const addOption = () => {
    if (formData.options.length < 10) {
      handleChange("options", [...formData.options, ""]);
    }
  };

  const removeOption = (index: number) => {
    if (formData.options.length > 2) {
      const newOptions = formData.options.filter((_, i) => i !== index);
      handleChange("options", newOptions);
    }
  };

  const handleExpirationToggle = (enabled: boolean) => {
    setShowExpiration(enabled);
    if (!enabled) {
      handleChange("expiresAt", undefined);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">Create New Poll</CardTitle>
        <CardDescription>
          Create an engaging poll to gather opinions and insights from the
          community
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
              {error}
            </div>
          )}

          {/* Poll Title */}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-base font-medium">
              Poll Title *
            </Label>
            <Input
              id="title"
              placeholder="What would you like to ask?"
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              disabled={isLoading}
              className={validationErrors.title ? "border-red-500" : ""}
              maxLength={200}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              {validationErrors.title && (
                <span className="text-red-600">{validationErrors.title}</span>
              )}
              <span className="ml-auto">{formData.title.length}/200</span>
            </div>
          </div>

          {/* Poll Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-base font-medium">
              Description (Optional)
            </Label>
            <Textarea
              id="description"
              placeholder="Add more context to your poll..."
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              disabled={isLoading}
              className={
                validationErrors.description
                  ? "border-red-500 min-h-[80px]"
                  : "min-h-[80px]"
              }
              maxLength={1000}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              {validationErrors.description && (
                <span className="text-red-600">
                  {validationErrors.description}
                </span>
              )}
              <span className="ml-auto">
                {formData.description?.length || 0}/1000
              </span>
            </div>
          </div>

          {/* Poll Options */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Poll Options *</Label>
            {validationErrors.options && (
              <p className="text-sm text-red-600">{validationErrors.options}</p>
            )}

            <div className="space-y-3">
              {formData.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="flex-1">
                    <Input
                      placeholder={`Option ${index + 1}`}
                      value={option}
                      onChange={(e) =>
                        handleOptionChange(index, e.target.value)
                      }
                      disabled={isLoading}
                      className={
                        validationErrors[`option_${index}`]
                          ? "border-red-500"
                          : ""
                      }
                      maxLength={100}
                    />
                    {validationErrors[`option_${index}`] && (
                      <p className="text-xs text-red-600 mt-1">
                        {validationErrors[`option_${index}`]}
                      </p>
                    )}
                  </div>

                  {formData.options.length > 2 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeOption(index)}
                      disabled={isLoading}
                      className="h-10 w-10 p-0"
                    >
                      <Minus size={16} />
                    </Button>
                  )}
                </div>
              ))}
            </div>

            {formData.options.length < 10 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addOption}
                disabled={isLoading}
                className="w-full"
              >
                <Plus size={16} className="mr-2" />
                Add Option
              </Button>
            )}
          </div>

          {/* Category Selection */}
          <div className="space-y-2">
            <Label className="text-base font-medium">Category (Optional)</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => handleChange("category", value)}
              disabled={isLoading}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {POLL_CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Poll Settings */}
          <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
            <h3 className="font-medium text-base">Poll Settings</h3>

            {/* Multiple Votes */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm font-medium flex items-center">
                  <CheckSquare size={16} className="mr-2" />
                  Allow Multiple Votes
                </Label>
                <p className="text-xs text-muted-foreground">
                  Allow users to select multiple options
                </p>
              </div>
              <Switch
                checked={formData.allowMultipleVotes}
                onCheckedChange={(checked) =>
                  handleChange("allowMultipleVotes", checked)
                }
                disabled={isLoading}
              />
            </div>

            {/* Public Poll */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm font-medium flex items-center">
                  {formData.isPublic ? (
                    <Globe size={16} className="mr-2" />
                  ) : (
                    <Lock size={16} className="mr-2" />
                  )}
                  {formData.isPublic ? "Public Poll" : "Private Poll"}
                </Label>
                <p className="text-xs text-muted-foreground">
                  {formData.isPublic
                    ? "Anyone can view and vote on this poll"
                    : "Only people with the link can access this poll"}
                </p>
              </div>
              <Switch
                checked={formData.isPublic}
                onCheckedChange={(checked) => handleChange("isPublic", checked)}
                disabled={isLoading}
              />
            </div>

            {/* Expiration Date */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm font-medium flex items-center">
                  <Clock size={16} className="mr-2" />
                  Set Expiration Date
                </Label>
                <p className="text-xs text-muted-foreground">
                  Automatically close the poll after a specific date
                </p>
              </div>
              <Switch
                checked={showExpiration}
                onCheckedChange={handleExpirationToggle}
                disabled={isLoading}
              />
            </div>

            {showExpiration && (
              <div className="space-y-2">
                <Label>Expiration Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !formData.expiresAt && "text-muted-foreground",
                      )}
                      disabled={isLoading}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.expiresAt
                        ? format(formData.expiresAt, "PPP")
                        : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={formData.expiresAt}
                      onSelect={(date) => handleChange("expiresAt", date)}
                      disabled={(date) => date < new Date()}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                {validationErrors.expiresAt && (
                  <p className="text-sm text-red-600">
                    {validationErrors.expiresAt}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              disabled={isLoading}
            >
              Save as Draft
            </Button>
            <Button type="submit" className="flex-1" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Poll...
                </>
              ) : (
                <>
                  <Users className="mr-2 h-4 w-4" />
                  Create Poll
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
