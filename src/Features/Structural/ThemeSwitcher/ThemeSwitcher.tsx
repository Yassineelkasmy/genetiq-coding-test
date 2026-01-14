import { useState, useRef, useEffect } from "react";
import { useTheme } from "../../../Context/ThemeContext";
import styles from "./ThemeSwitcher.module.scss";

export const ThemeSwitcher = () => {
	const { theme, toggleTheme } = useTheme();
	const [isOpen, setIsOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);

	// Instead of a simple toggle, let's explicitly set the theme if we want
	// But our context currently only supports toggle. We'll adapt slightly.
	const handleSelect = (selectedTheme: "light" | "dark") => {
		if (theme !== selectedTheme) {
			toggleTheme();
		}
		setIsOpen(false);
	};

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setIsOpen(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	return (
		<div className={styles.container} ref={dropdownRef}>
			<button
				className={`${styles.trigger} ${isOpen ? styles.active : ""}`}
				onClick={() => setIsOpen(!isOpen)}
			>
				{theme === "light" ? "Light" : "Dark"}
				<span className={styles.arrow}>▼</span>
			</button>

			{isOpen && (
				<div className={styles.dropdown}>
					<button
						className={`${styles.option} ${theme === "light" ? styles.selected : ""}`}
						onClick={() => handleSelect("light")}
					>
						Light
					</button>
					<button
						className={`${styles.option} ${theme === "dark" ? styles.selected : ""}`}
						onClick={() => handleSelect("dark")}
					>
						Dark
					</button>
				</div>
			)}
		</div>
	);
};
