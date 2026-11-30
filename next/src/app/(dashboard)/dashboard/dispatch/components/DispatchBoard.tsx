import DispatchTopbar from "./DispatchTopbar";
import DispatchStageInfo from "./DispatchStageInfo";
import UnassignedOrders from "./UnassignedOrders";
import AvailableDrivers from "./AvailableDrivers";
import DispatchDeploymentBar from "./DispatchDeploymentBar";
import styles from "../dispatch.module.css";

export default function DispatchBoard() {
  return <div className={styles.board}>
    <DispatchTopbar />
    <main className={styles.main}>
      <DispatchStageInfo />
      <div className={styles.columns}>
        <UnassignedOrders />
        <AvailableDrivers />
      </div>
      <DispatchDeploymentBar />
    </main>
  </div>;
}
