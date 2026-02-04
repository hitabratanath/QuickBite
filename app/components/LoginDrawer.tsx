"use client";

import { useState, useEffect } from "react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface LoginDrawerProps {
  children: React.ReactNode;
}

export default function LoginDrawer({ children }: LoginDrawerProps) {
  const [isDesktop, setIsDesktop] = useState(true);
  const [phoneNumber, setPhoneNumber] = useState("");

  // Detect screen size for responsive drawer direction
  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Placeholder for login logic
    alert(`Login with phone: ${phoneNumber}`);
  };

  return (
    <Drawer direction={isDesktop ? "right" : "bottom"}>
      <DrawerTrigger asChild>{children}</DrawerTrigger>
      <DrawerContent className={isDesktop ? "h-full w-[400px] sm:max-w-[400px]" : "!h-[80vh]"}>
        <DrawerTitle className="sr-only">Login</DrawerTitle>
        <DrawerDescription className="sr-only">Enter your phone number to login or create an account</DrawerDescription>
        <div className="flex flex-col h-full p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Login</h2>
              <p className="text-sm text-gray-500 mt-1">
                or{" "}
                <button className="text-green-500 hover:text-green-600 font-medium">
                  create an account
                </button>
              </p>
            </div>
            {/* Food illustration */}
            <div className="text-5xl">🍔</div>
          </div>

          {/* Divider */}
          <div className="w-12 h-0.5 bg-gray-900 mb-8" />

          {/* Login Form */}
          <form onSubmit={handleLogin}>
            <div className="space-y-2 mb-6">
              <label className="text-sm text-gray-500">Phone number</label>
              <Input
                type="tel"
                placeholder="Enter your phone number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="h-12 text-lg border-gray-200 focus:border-green-500 focus:ring-green-500"
                autoFocus
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-green-500 hover:bg-green-600 text-white font-semibold text-base"
            >
              LOGIN
            </Button>
          </form>

          {/* Terms */}
          <p className="text-xs text-gray-500 mt-4">
            By clicking on Login, I accept the{" "}
            <button className="text-gray-900 underline">Terms & Conditions</button> &{" "}
            <button className="text-gray-900 underline">Privacy Policy</button>
          </p>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
