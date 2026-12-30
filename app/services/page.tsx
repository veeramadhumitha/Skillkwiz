"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";

function ServicesPageContent() {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode");

  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSignUpMode, setIsSignUpMode] = useState(false);
  const [userType, setUserType] = useState<"employer" | "employee" | null>(
    null
  );

  // Registration success states
  const [employeeRegistrationSuccess, setEmployeeRegistrationSuccess] =
    useState(false);
  const [employerRegistrationSuccess, setEmployerRegistrationSuccess] =
    useState(false);

  // Screen states
  const [employeeScreen, setEmployeeScreen] = useState<
    "registration" | "assessment"
  >("registration");
  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("registration");

  useEffect(() => {
    if (mode === "signup") {
      setIsSignUpMode(true);
      setIsLoggedIn(false);
      setUserType((prev) => prev ?? "employee");
      setEmployeeScreen("registration");
      setEmployerScreen("registration");
    }
  }, [mode]);

  // Handle login
  const handleLogin = (type: "employer" | "employee") => {
    setIsSignUpMode(false);
    setIsLoggedIn(true);
    setUserType(type);

    if (type === "employer") {
      setEmployerScreen("registration");
    } else {
      setEmployeeScreen("registration");
    }
  };

  // Handle opening signup from LoginForm
  const handleOpenSignUp = (type: "employer" | "employee") => {
    setUserType(type);
    setIsSignUpMode(true);
    setIsLoggedIn(false);
    setEmployeeScreen("registration");
    setEmployerScreen("registration");
  };

  // Handle employee registration completion
  const handleEmployeeRegistrationComplete = () => {
    setEmployeeRegistrationSuccess(true);
  };

  // Handle employer registration completion
  const handleEmployerRegistrationComplete = () => {
    setEmployerRegistrationSuccess(true);
  };

  // Continue after employee registration success
  const continueToEmployeeAssessment = () => {
    setEmployeeRegistrationSuccess(false);
    setIsSignUpMode(false);
    setIsLoggedIn(true);
    setUserType("employee");
    setEmployeeScreen("assessment");
  };

  // Continue after employer registration success
  const continueToEmployerProfile = () => {
    setEmployerRegistrationSuccess(false);
    setIsSignUpMode(false);
    setIsLoggedIn(true);
    setUserType("employer");
    setEmployerScreen("profile");
  };

  return (
    <div className="min-h-screen bg-[#050e2d] relative overflow-x-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/servicespage/services-bg.png"
          alt="Background"
          fill
          priority
          className="object-cover opacity-100"
        />
      </div>

      <div className="relative z-10 pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-5xl">
          {!isLoggedIn && !isSignUpMode ? (
            // Login Form
            <div className="bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-lg p-8 backdrop-blur-sm max-w-md mx-auto">
              <LoginForm
                onLogin={handleLogin}
                onSignUpClick={handleOpenSignUp}
              />
            </div>
          ) : isSignUpMode && !isLoggedIn ? (
            // Registration flow reusing existing components
            <div className="bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-lg p-8 backdrop-blur-sm max-w-3xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => setIsSignUpMode(false)}
                  className="inline-flex items-center text-white hover:text-gray-200 text-sm"
                >
                  <ChevronLeft className="w-5 h-5 mr-1" />
                  Back to Login
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setUserType("employee")}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      userType === "employee"
                        ? "bg-[#f73e5d] text-white"
                        : "bg-white/15 text-white hover:bg-white/25"
                    }`}
                  >
                    Employee
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserType("employer")}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      userType === "employer"
                        ? "bg-[#f73e5d] text-white"
                        : "bg-white/15 text-white hover:bg-white/25"
                    }`}
                  >
                    Employer
                  </button>
                </div>
              </div>

              {userType === "employer" ? (
                <EmployerRegistration
                  onSubmit={handleEmployerRegistrationComplete}
                />
              ) : (
                <EmployeeRegistration
                  onNext={handleEmployeeRegistrationComplete}
                />
              )}

              {employeeRegistrationSuccess && (
                <SuccessMessage
                  title="Thank You!"
                  message="Your employee account has been created successfully. You can now proceed to schedule your assessment."
                  buttonText="Continue to Assessment"
                  onContinue={continueToEmployeeAssessment}
                  onClose={() => setEmployeeRegistrationSuccess(false)}
                />
              )}

              {employerRegistrationSuccess && (
                <SuccessMessage
                  title="Thank You!"
                  message="Your employer account has been created successfully. You can now access all employer features."
                  buttonText="Continue to Profile"
                  onContinue={continueToEmployerProfile}
                  onClose={() => setEmployerRegistrationSuccess(false)}
                />
              )}
            </div>
          ) : (
            // Logged in content
            <>
              {/* Back button - only shown on assessment screen */}
              {userType === "employee" && employeeScreen === "assessment" && (
                <button
                  onClick={() => setEmployeeScreen("registration")}
                  className="text-white mb-4"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
              )}

              {/* Content Panel */}
              {userType === "employee" ? (
                <div className="bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-lg p-8 backdrop-blur-sm">
                  {employeeScreen === "registration" ? (
                    <EmployeeRegistration
                      onNext={handleEmployeeRegistrationComplete}
                    />
                  ) : (
                    <ScheduleAssessment />
                  )}

                  {employeeRegistrationSuccess && (
                    <SuccessMessage
                      title="Thank You!"
                      message="Your employee account has been created successfully. You can now proceed to schedule your assessment."
                      buttonText="Continue to Assessment"
                      onContinue={continueToEmployeeAssessment}
                      onClose={() => setEmployeeRegistrationSuccess(false)}
                    />
                  )}
                </div>
              ) : (
                <>
                  {/* Employer Screens */}
                  {employerScreen === "registration" ? (
                    <div className="bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-lg p-8 backdrop-blur-sm">
                      <EmployerRegistration
                        onSubmit={handleEmployerRegistrationComplete}
                      />
                    </div>
                  ) : (
                    <>
                      {/* Employer Navigation Tabs */}
                      <div className="bg-[#b8bdc7] rounded-lg mb-4">
                        <div className="grid grid-cols-3 gap-1">
                          <button
                            onClick={() => setEmployerScreen("profile")}
                            className={`py-3 px-4 text-center text-white font-medium ${
                              employerScreen === "profile"
                                ? "bg-[#2d5184] rounded-lg"
                                : ""
                            }`}
                          >
                            Profile
                          </button>
                          <button
                            onClick={() => setEmployerScreen("assessment")}
                            className={`py-3 px-4 text-center text-white font-medium ${
                              employerScreen === "assessment"
                                ? "bg-[#2d5184] rounded-lg"
                                : ""
                            }`}
                          >
                            Assessment Request
                          </button>
                          <button
                            onClick={() => setEmployerScreen("candidates")}
                            className={`py-3 px-4 text-center text-white font-medium ${
                              employerScreen === "candidates"
                                ? "bg-[#2d5184] rounded-lg"
                                : ""
                            }`}
                          >
                            Candidate List
                          </button>
                        </div>
                      </div>

                      {/* Employer Content */}
                      <div className="bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-lg p-8 backdrop-blur-sm">
                        {employerScreen === "profile" && <EmployerProfile />}
                        {employerScreen === "assessment" && (
                          <EmployerAssessmentRequest />
                        )}
                        {employerScreen === "candidates" && (
                          <EmployerCandidateList />
                        )}
                      </div>
                    </>
                  )}

                  {employerRegistrationSuccess && (
                    <SuccessMessage
                      title="Thank You!"
                      message="Your employer account has been created successfully. You can now access all employer features."
                      buttonText="Continue to Profile"
                      onContinue={continueToEmployerProfile}
                      onClose={() => setEmployerRegistrationSuccess(false)}
                    />
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050e2d] pt-24 flex items-center justify-center text-white">
          Loading...
        </div>
      }
    >
      <ServicesPageContent />
    </Suspense>
  );
}
