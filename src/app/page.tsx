// app/page.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import BrandingPanel from "@/components/auth/BrandingPanel";
import LoginForm from "@/components/auth/LoginForm";
import SignUpForm from "@/components/auth/SignUpForm";
import ThemeToggle from "@/components/ThemeToggle";
import AnimatedParticleBackground from "@/components/effects/AnimatedParticleBackground";

type FormType = "login" | "signup";

export default function AuthPage() {
  const [formType, setFormType] = useState<FormType>("login");
  const [containerHeight, setContainerHeight] = useState<number | string>(
    "auto"
  );

  const loginFormRef = useRef<HTMLDivElement>(null);
  const signupFormRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (formType === "login" && loginFormRef.current) {
      setContainerHeight(loginFormRef.current.clientHeight);
    } else if (signupFormRef.current) {
      setContainerHeight(signupFormRef.current.clientHeight);
    }
  }, [formType]);

  const toggleForm = () => {
    setFormType((prev) => (prev === "login" ? "signup" : "login"));
  };

  return (
    <>
      <AnimatedParticleBackground />
      <main className="flex min-h-screen">
        <BrandingPanel />

        <div className="flex-1 relative flex items-center justify-center p-6 lg:p-12">
          <div className="absolute top-6 right-6 z-10">
            <ThemeToggle />
          </div>
          <div
            className="w-full max-w-md relative overflow-hidden transition-all duration-500 ease-in-out"
            style={{ height: containerHeight }}
          >
            <div
              ref={loginFormRef}
              className={`transition-transform duration-500 ease-in-out absolute w-full ${
                formType === "login" ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <LoginForm onSwitch={toggleForm} />
            </div>
            <div
              ref={signupFormRef}
              className={`transition-transform duration-500 ease-in-out absolute w-full ${
                formType === "signup" ? "translate-x-0" : "translate-x-full"
              }`}
            >
              <SignUpForm onSwitch={toggleForm} />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
