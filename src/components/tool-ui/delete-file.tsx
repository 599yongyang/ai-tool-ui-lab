import { makeAssistantToolUI } from "@assistant-ui/react";
import { ErrorAlert, LoadingAlert, SuccessAlert } from "../alert";

export const DeleteFileToolUI = makeAssistantToolUI<{ fileName: string }, {}>({
	toolName: "deleteFileTool",
	render: ({ args, status, result }) => {
		if (status.type === "running") {
			return <LoadingAlert title="删除中..." />;
		}

		return (
			<>
				{result ? (
					<SuccessAlert title="删除成功" />
				) : (
					<ErrorAlert title="删除失败" />
				)}
			</>
		);
	},
});
