import { ToolUIPart } from "ai";
import {
    AlertCircleIcon,
    CircleSlash,
    FileText,
    GlobeIcon,
    Lightbulb,
    SearchIcon,
} from "lucide-react";

export const getToolStatus = (
    toolName: string,
    state: ToolUIPart["state"],
    output?: any,
) => {
    const notes = Array.isArray(output?.notes) ? output.motes : [];
    const length = notes?.length;

    if (state === "input-streaming") {
        return { text: "Preparing Request...", icon: Lightbulb };
    }

    if (state === "input-available") {
        return toolName === "createNote"
            ? { text: "Creating Note..", icon: FileText }
            : toolName === "searchNote"
              ? { text: "Searching Note..", icon: SearchIcon }
              : toolName === "webSearch"
                ? { text: "Searching Web..", icon: GlobeIcon }
                : toolName === "extractWebUrl"
                  ? { text: "Extracting Content..", icon: GlobeIcon }
                  : { text: "Working...", icon: Lightbulb };
    }

    if (state === "output-available") {
        return toolName === "createNote"
            ? { text: `Result From ${toolName}`, icon: Lightbulb }
            : toolName === "searchNote"
              ? {
                    text:
                        length > 0
                            ? `${length} Notes Found`
                            : "Searched Note Results",
                    icon: SearchIcon,
                }
              : toolName === "webSearch"
                ? { text: "Web Search Results", icon: GlobeIcon }
                : toolName === "extractWebUrl"
                  ? { text: "Extracted Content", icon: GlobeIcon }
                  : { text: "Done", icon: Lightbulb };
    }

    if (state === "output-error") {
        return { text: "Error Occured", icon: AlertCircleIcon };
    }

    return { text: "Unknown", icon: CircleSlash };
};
