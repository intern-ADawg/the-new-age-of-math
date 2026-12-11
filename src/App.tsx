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
import { CoachWork } from "./pages/case/CoachWork";
import { DrivingAgeWork } from "./pages/case/DrivingAgeWork";
import { GuideCurriculum } from "./pages/guide/GuideCurriculum";
import { GuideHome } from "./pages/guide/GuideHome";
import { GuideRoute } from "./components/GuideRoute";
import { isShippedCaseId } from "./lib/shippedCases";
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
            <Route element={<GuideRoute />}>
              <Route path="guide" element={<GuideHome />} />
              <Route path="guide/curriculum" element={<GuideCurriculum />} />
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
