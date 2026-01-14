import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import styles from "./LanguageSwitcher.module.scss";

export const LanguageSwitcher = () => {
	const { i18n } = useTranslation();
	const [isOpen, setIsOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);

	const changeLanguage = (lng: string) => {
		i18n.changeLanguage(lng);
		setIsOpen(false);
	};

	// Close on click outside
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

	const currentLang = i18n.language.split("-")[0].toUpperCase();

	return (
		<div className={styles.container} ref={dropdownRef}>
			<button
				className={`${styles.trigger} ${isOpen ? styles.active : ""}`}
				onClick={() => setIsOpen(!isOpen)}
			>
				{currentLang}
				<span className={styles.arrow}>▼</span>
			</button>

			{isOpen && (
				<div className={styles.dropdown}>
					<button
						className={`${styles.option} ${currentLang === "EN" ? styles.selected : ""}`}
						onClick={() => changeLanguage("en")}
					>
						English (EN)
					</button>
					<button
						className={`${styles.option} ${currentLang === "ES" ? styles.selected : ""}`}
						onClick={() => changeLanguage("es")}
					>
						Español (ES)
					</button>
				</div>
			)}
		</div>
	);
};
