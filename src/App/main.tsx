import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./Styles/Global.scss";
import "../i18n";
import App from "./App";
import { Provider } from "react-redux";
import store from "./Redux/store";
import { ToastContainer } from "react-toastify";

import { ThemeProvider } from "../Context/ThemeContext";

createRoot(document.getElementById("root")!).render(
	<Provider store={store}>
		<StrictMode>
			<ThemeProvider>
				<App />
				<ToastContainer />
			</ThemeProvider>
		</StrictMode>
	</Provider>,
);
