import TripTopbar from "./TripTopbar";
import TripDraftSummary from "./TripDraftSummary";
import WaypointItinerary from "./WaypointItinerary";
import RouteAnalysis from "./RouteAnalysis";
import styles from "../trip-planning.module.css";

export default function TripPlanningBoard() {
  return <div className={styles.planner}>
    <TripTopbar />
    <main className={styles.main}>
      <TripDraftSummary />
      <div className={styles.planningGrid}>
        <WaypointItinerary />
        <RouteAnalysis />
      </div>
    </main>
  </div>;
}
