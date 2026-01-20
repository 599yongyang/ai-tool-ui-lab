import {
	CircleAlertIcon,
	CircleCheckIcon,
	InfoIcon,
	Loader2,
} from "lucide-react";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "./ui/alert";
import { Button } from "./ui/button";

export function ErrorAlert({ title = "添加失败" }: { title?: string }) {
	return (
		<Alert className="m-2 flex items-center gap-2 py-2" variant="error">
			<CircleAlertIcon className="h-2.5 w-2.5 shrink-0 text-rose-600" />
			<span className="flex-1 font-medium text-rose-600 text-sm">{title}</span>
		</Alert>
	);
}

export function SuccessAlert({
	title = "添加成功",
	onClick,
}: {
	title?: string;
	onClick?: () => void;
}) {
	return (
		<Alert className="m-2 flex items-center gap-2 py-2" variant="success">
			<CircleCheckIcon className="h-2.5 w-2.5 shrink-0 text-emerald-600" />
			<span className="flex-1 font-medium text-emerald-600 text-sm">
				{title}
			</span>
			{onClick && (
				<Button
					className="h-auto cursor-pointer p-0 text-xs text-zinc-700 hover:text-zinc-900"
					onClick={onClick}
					size="sm"
					variant="link"
				>
					前往查看
				</Button>
			)}
		</Alert>
	);
}

export function LoadingAlert({ title = "操作中..." }: { title?: string }) {
	return (
		<Alert className="flex items-center gap-2 py-2" variant="default">
			<Loader2 className="h-2.5 w-2.5 shrink-0 animate-spin text-zinc-600" />
			<span className="flex-1 font-medium text-sm text-zinc-600">{title}</span>
		</Alert>
	);
}

export function ConfirmAlert({
	title,
	description,
	onConfirm,
	onCancel,
}: {
	title: string;
	description?: string;
	onConfirm: () => void;
	onCancel: () => void;
}) {
	return (
		<Alert>
			<InfoIcon />
			<AlertTitle>{title}</AlertTitle>
			<AlertDescription>{description}</AlertDescription>
			<AlertAction>
				<Button onClick={onCancel} size="sm" variant="ghost">
					取消
				</Button>
				<Button onClick={onConfirm} size="sm">
					确认
				</Button>
			</AlertAction>
		</Alert>
	);
}
