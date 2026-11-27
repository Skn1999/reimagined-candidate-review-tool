import PropTypes from "prop-types";
import { Provider as ReduxProvider } from "react-redux";
import { store } from "./store";
import { TooltipProvider } from "@/components/ui/Tooltip";
import { SnackbarProvider } from "@/components/feedback/Snackbar";

export function Providers({ children }) {
  return (
    <ReduxProvider store={store}>
      <TooltipProvider delayDuration={200}>
        <SnackbarProvider>{children}</SnackbarProvider>
      </TooltipProvider>
    </ReduxProvider>
  );
}

Providers.propTypes = {
  children: PropTypes.node,
};

export default Providers;
