import { Navigate, Route, Routes, useParams } from "react-router-dom";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Shell } from "./components/Shell";
import { StudentProvider } from "./lib/StudentContext";
import { Catalog } from "./pages/Catalog";
import { CaseDesk } from "./pages/desk/CaseDesk";
import { DeskHome } from "./pages/desk/DeskHome";
import { LibraryCase } from "./pages/desk/LibraryCase";
import { AtcWork } from "./pages/case/AtcWork";
import { ActonWork } from "./pages/case/ActonWork";
import { CodebreakerWork } from "./pages/case/CodebreakerWork";
import { ColdChainWork } from "./pages/case/ColdChainWork";
import { NavigationWork } from "./pages/case/NavigationWork";
import { RoboticsEngineerWork } from "./pages/case/RoboticsEngineerWork";
import { AirplaneManufacturerWork } from "./pages/case/AirplaneManufacturerWork";
import { ElectoralCollegeWork } from "./pages/case/ElectoralCollegeWork";
import { GerrymanderingWork } from "./pages/case/GerrymanderingWork";
import { FamilyTripWork } from "./pages/case/FamilyTripWork";
import { WildfireWork } from "./pages/case/WildfireWork";
import { Payroll20Work } from "./pages/case/Payroll20Work";
import { NuclearWasteWork } from "./pages/case/NuclearWasteWork";
import { HousePlansWork } from "./pages/case/HousePlansWork";
import { TravelPlannerWork } from "./pages/case/TravelPlannerWork";
import { CinemaWork } from "./pages/case/CinemaWork";
import { CoachWork } from "./pages/case/CoachWork";
import { DrivingAgeWork } from "./pages/case/DrivingAgeWork";
import { GuideCurriculum } from "./pages/guide/GuideCurriculum";
import { GuideHome } from "./pages/guide/GuideHome";
import { GuideLearner } from "./pages/guide/GuideLearner";
import { GuideLibraryCase } from "./pages/guide/GuideLibraryCase";
import { GuideRoute } from "./components/GuideRoute";
import { isPortInProgressCaseId, isShippedCaseId, portInProgressRoute } from "./lib/shippedCases";
import { Landing } from "./pages/Landing";
import { Profile } from "./pages/Profile";
import { SignInPage } from "./pages/SignInPage";
import { SignUpPage } from "./pages/SignUpPage";
import { StudentHome } from "./pages/StudentHome";
import { Warmup } from "./pages/Warmup";

function CaseIdRedirect() {
  const { caseId = "" } = useParams();
  if (isShippedCaseId(caseId)) {
    return <Navigate to={`/case/${caseId}`} replace />;
  }
  if (isPortInProgressCaseId(caseId)) {
    const route = portInProgressRoute(caseId);
    if (route) return <Navigate to={route} replace />;
  }
  return <Navigate to="/catalog" replace />;
}

function DeskLibraryRedirect() {
  const { id = "" } = useParams();
  return <Navigate to={`/desk/library/${id}`} replace />;
}

export default function App() {
  return (
    <StudentProvider>
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<Landing />} />
          <Route path="sign-in/*" element={<SignInPage />} />
          <Route path="sign-up/*" element={<SignUpPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="home" element={<StudentHome />} />
            <Route path="desk" element={<DeskHome />} />
            <Route path="desk/driving-age" element={<CaseDesk mode="proof" />} />
            <Route path="desk/draft/:id" element={<CaseDesk mode="draft" />} />
            <Route path="desk/library/:id" element={<LibraryCase />} />
            <Route path="desk/case/:id" element={<DeskLibraryRedirect />} />
            <Route path="catalog" element={<Catalog />} />
            <Route path="profile" element={<Profile />} />
            <Route path="warmup/:caseId" element={<Warmup />} />
            <Route path="case/driving-age" element={<DrivingAgeWork />} />
            <Route path="case/air-traffic-controller" element={<AtcWork />} />
            <Route path="case/a-coachs-dilemma" element={<CoachWork />} />
            <Route path="case/acton-survey" element={<ActonWork />} />
            <Route path="case/codebreaker" element={<CodebreakerWork />} />
            <Route path="case/cold-chain" element={<ColdChainWork />} />
            <Route path="case/navigation" element={<NavigationWork />} />
            <Route path="case/robotics-engineer" element={<RoboticsEngineerWork />} />
            <Route path="case/airplane-manufacturer" element={<AirplaneManufacturerWork />} />
            <Route path="case/electoral-college" element={<ElectoralCollegeWork />} />
            <Route path="case/gerrymandering" element={<GerrymanderingWork />} />
            <Route path="case/family-trip" element={<FamilyTripWork />} />
            <Route path="case/wildfire" element={<WildfireWork />} />
            <Route path="case/payroll-2-0" element={<Payroll20Work />} />
            <Route path="case/nuclear-waste" element={<NuclearWasteWork />} />
            <Route path="case/house-plans" element={<HousePlansWork />} />
            <Route path="case/travel-planner" element={<TravelPlannerWork />} />
            <Route path="case/cinema" element={<CinemaWork />} />
            <Route element={<GuideRoute />}>
              <Route path="guide" element={<GuideHome />} />
              <Route path="guide/learner/:learnerId" element={<GuideLearner />} />
              <Route path="guide/curriculum" element={<GuideCurriculum />} />
              <Route path="guide/library/:id" element={<GuideLibraryCase />} />
            </Route>
            <Route
              path="case/:caseId"
              element={
                <CaseIdRedirect />
              }
            />
          </Route>
          <Route path="enter" element={<Navigate to="/sign-in" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </StudentProvider>
  );
}
