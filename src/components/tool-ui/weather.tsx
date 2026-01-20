import { makeAssistantToolUI } from "@assistant-ui/react";
import { MapPin, Sun } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export const WeatherToolUI = makeAssistantToolUI<
	{ location: string },
	{ temperature: number; weather: string; location: string }
>({
	toolName: "displayWeather",
	render: ({ args, result, status }) => {
		if (status.type === "running") {
			return <div>查询 {args.location} 天气...</div>;
		}
		return (
			<Card className="w-full max-w-[300px] bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
				<CardHeader className="pb-2">
					<CardTitle className="flex items-center gap-2 font-medium text-base">
						<MapPin className="h-4 w-4 text-muted-foreground" />
						{result?.location}
					</CardTitle>
				</CardHeader>
				<CardContent className="flex items-center justify-between gap-4">
					<div>
						<span className="text-muted-foreground text-sm">当前气温</span>
						<div className="mt-1 flex items-baseline gap-1">
							<span className="font-bold text-4xl">{result?.temperature}</span>
							<span className="text-muted-foreground text-xl">°C</span>
						</div>
					</div>
					<div className="flex flex-col items-end">
						<Sun className="h-10 w-10 text-orange-500" />
						{result?.weather}
					</div>
				</CardContent>
			</Card>
		);
	},
});
