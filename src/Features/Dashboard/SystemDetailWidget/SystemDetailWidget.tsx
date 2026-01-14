import styles from "./SystemDetailWidget.module.scss";
import Report from "@assets/SystemDetailWidget/Report.svg?react";
// import { systemDetailMockData } from "./helpers/systemDetailMockData";
// import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/App/Redux/store";

interface SystemDetailWidgetProps {
	category: string;
}

import { useTranslation } from "react-i18next";

export const SystemDetailWidget: React.FC<SystemDetailWidgetProps> = ({
	category,
}) => {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const selectedCategory = useSelector(
		(state: RootState) => state.category.selectedCategory,
	);

	const title =
		category !== "total" ? t("dashboard.systemDetail.cardiovascular.title") : "";
	const description =
		category !== "total"
			? t("dashboard.systemDetail.cardiovascular.description")
			: t("dashboard.systemDetail.noDetails");

	const ViewReport = () => {
		navigate(`/dashboard/${selectedCategory}`);
	};
	return (
		<div
			className={`${styles["SystemDetailWidget-container"]} ${category === "total" && styles["SystemDetailWidget-container-hidden"]}`}
			// onAnimationStart={handleAnimationStart}
		>
			<div className={styles["SystemDetailWidget-head"]}>
				<h3 className={styles["SystemDetailWidget-title"]}>{title}</h3>
				<div className={styles["SystemDetailWidget-report"]}>
					<button
						className={styles["SystemDetailWidget-report-text"]}
						onClick={ViewReport}
					>
						{t("dashboard.systemDetail.viewReport")}
						<Report />
					</button>
				</div>
			</div>
			<p className={styles["SystemDetailWidget-body"]}>{description}</p>
		</div>
	);
};
