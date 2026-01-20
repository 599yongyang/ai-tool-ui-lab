import { makeAssistantToolUI } from "@assistant-ui/react";
import { ConfirmAlert, ErrorAlert, LoadingAlert, SuccessAlert } from "../alert";

export const ConfirmDeleteFileToolUI = makeAssistantToolUI<
	{ fileName: string },
	{}
>({
	toolName: "confirmDeleteFileTool",
	render: ({ args, status, result, addResult }) => {
		if (status.type === "running") {
			return <LoadingAlert title="加载中..." />;
		}

		const handle = (approve: boolean) => {
			addResult(approve);
		};

		return (
			<>
				{status.type === "complete" ? (
					<>
						{result ? (
							<SuccessAlert title="已同意" />
						) : (
							<ErrorAlert title="已拒绝" />
						)}
					</>
				) : (
					<ConfirmAlert
						onCancel={() => handle(false)}
						onConfirm={() => handle(true)}
						title={`确定要删除文件“${args.fileName}”吗？`}
					/>
				)}
			</>
		);
	},
});
