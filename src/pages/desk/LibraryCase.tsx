import { Link, useParams } from "react-router-dom";
import { LIBRARY_BATCH } from "../../desk/libraryBatch";
import { libraryProof } from "../../desk/libraryProofs";
import { hasDrivingAgeFormat } from "../../desk/builtFormat";
import { ActonWork } from "../case/ActonWork";
import { CodebreakerWork } from "../case/CodebreakerWork";
import { ColdChainWork } from "../case/ColdChainWork";
import { NavigationWork } from "../case/NavigationWork";
import { RoboticsEngineerWork } from "../case/RoboticsEngineerWork";
import { AirplaneManufacturerWork } from "../case/AirplaneManufacturerWork";
import { ElectoralCollegeWork } from "../case/ElectoralCollegeWork";
import { GerrymanderingWork } from "../case/GerrymanderingWork";
import { FamilyTripWork } from "../case/FamilyTripWork";
import { WildfireWork } from "../case/WildfireWork";
import { Payroll20Work } from "../case/Payroll20Work";
import { NuclearWasteWork } from "../case/NuclearWasteWork";
import { HousePlansWork } from "../case/HousePlansWork";
import { TravelPlannerWork } from "../case/TravelPlannerWork";
import { CinemaWork } from "../case/CinemaWork";
import { AtcWork } from "../case/AtcWork";
import { CoachWork } from "../case/CoachWork";
import { FormatAndChapters } from "./FormatAndChapters";
import { PublishedCase } from "./PublishedCase";
import { ReviewColumn } from "./ReviewColumn";
import styles from "./CaseDesk.module.css";

export function LibraryCase() {
  const { id = "" } = useParams();
  const proof = libraryProof(id);
  const row = LIBRARY_BATCH.find((item) => item.id === id);
  const title = proof?.draft.title || row?.title || "Case";

  if (!proof && !row) {
    return (
      <section className={styles.page}>
        <p className={styles.kicker}>Math Builder 2.0</p>
        <Link to="/desk">Back to the queue</Link>
        <h1>Not in this batch</h1>
        <p className={styles.lede}>This snapshot has 10 cases. {id || "That id"} is not one of them.</p>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <p className={styles.kicker}>Math Builder 2.0</p>
      <h1>{title}</h1>
      <p>
        <Link to="/desk">Back to the queue</Link>
      </p>
      <p className={styles.lede}>
        The case is on the left. The review is on the right. This does not publish the library.
        {hasDrivingAgeFormat(id)
          ? " This case uses the Driving Age path: story, video, warm-up, dilemma, data, notebook, twist, and submit."
          : " Story, video, and warm-up are still missing. The published page is not the format."}
      </p>
      <div className={styles.split}>
        <div className={styles.casePane}>
          {id === "a-coachs-dilemma" ? (
            <CoachWork review />
          ) : id === "air-traffic-controller" ? (
            <AtcWork review />
          ) : id === "acton-survey" ? (
            <ActonWork review />
          ) : id === "codebreaker" ? (
            <CodebreakerWork review />
          ) : id === "cold-chain" ? (
            <ColdChainWork review />
          ) : id === "navigation" ? (
            <NavigationWork review />
          ) : id === "robotics-engineer" ? (
            <RoboticsEngineerWork review />
          ) : id === "airplane-manufacturer" ? (
            <AirplaneManufacturerWork review />
          ) : id === "electoral-college" ? (
            <ElectoralCollegeWork review />
          ) : id === "gerrymandering" ? (
            <GerrymanderingWork review />
          ) : id === "family-trip" ? (
            <FamilyTripWork review />
          ) : id === "wildfire" ? (
            <WildfireWork review />
          ) : id === "payroll-2-0" ? (
            <Payroll20Work review />
          ) : id === "nuclear-waste" ? (
            <NuclearWasteWork review />
          ) : id === "house-plans" ? (
            <HousePlansWork review />
          ) : id === "travel-planner" ? (
            <TravelPlannerWork review />
          ) : id === "cinema" ? (
            <CinemaWork review />
          ) : (
            <PublishedCase id={id} title={title} />
          )}
        </div>
        <aside className={styles.assessPane}>
          {proof ? (
            <ReviewColumn draft={proof.draft} />
          ) : (
            <>
              <h2>Counts only</h2>
              <p className={styles.lede}>
                Named gaps are not in this snapshot, so this page cannot say what they are. The case
                was not copied into a new student page.
              </p>
              <FormatAndChapters caseId={id} />
              <ul className={styles.queue}>
                <li>
                  <strong>Blockers</strong>
                  <span>{row?.blockers}. A blocker would stop the case.</span>
                </li>
                <li>
                  <strong>Gaps</strong>
                  <span>{row?.gaps} on file. A gap is recorded and is not a pass.</span>
                </li>
                <li>
                  <strong>Verified</strong>
                  <span>No. A classroom run is not filed.</span>
                </li>
              </ul>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}
