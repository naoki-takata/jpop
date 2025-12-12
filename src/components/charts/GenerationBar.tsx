"use client"

import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from "recharts"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"
import { AgeGroupData } from "@/lib/population"

export const description = "A bar chart showing population by generation"

const chartConfig = {
    total: {
        label: "人口 (人)",
    },
    child: {
        label: "15歳未満",
        color: "hsl(var(--chart-1))",
    },
    youth: {
        label: "15-34歳",
        color: "hsl(var(--primary))", // Highlight for target audience
    },
    middle: {
        label: "35-64歳",
        color: "hsl(var(--chart-2))",
    },
    elderly: {
        label: "65歳以上",
        color: "hsl(var(--chart-5))",
    },
} satisfies ChartConfig

export function GenerationBar({ data, highlightedLabel }: { data: AgeGroupData[], highlightedLabel?: string }) {
    // Pre-process data to assign fill color based on ageClass
    const chartData = data.map((item) => {
        let fill = item.ageClass === "child" ? "var(--color-chart-2)" :
            item.ageClass === "youth" ? "var(--color-primary)" :
                item.ageClass === "middle" ? "var(--color-chart-1)" :
                    "var(--color-chart-5)"; // Elderly

        // Override if highlighted
        if (highlightedLabel && item.label === highlightedLabel) {
            fill = "var(--color-foreground)"; // Strong contrast for user position
        } else if (highlightedLabel) {
            fill = "var(--color-muted)"; // Dim others if highlighting
        }

        return { ...item, fill };
    })

    return (
        <Card className="border-none shadow-none bg-transparent">
            <CardHeader>
                <CardTitle className="text-center text-lg font-medium text-muted-foreground hidden">世代別人口分布</CardTitle>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                    <BarChart
                        accessibilityLayer
                        data={chartData}
                        margin={{
                            top: 20,
                        }}
                    >
                        <CartesianGrid vertical={false} strokeDasharray="3 3" />
                        <XAxis
                            dataKey="label"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                            tickFormatter={(value) => value}
                        />
                        <YAxis
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `${(value / 10000).toLocaleString()}万`}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideLabel />}
                        />
                        <Bar dataKey="total" radius={4}>
                            <LabelList
                                dataKey="total"
                                position="top"
                                formatter={(value: number | string) => {
                                    const val = typeof value === 'number' ? value : parseFloat(value as string);
                                    return `${(val / 10000).toFixed(0)}`;
                                }}
                                className="fill-foreground text-[10px]"
                                offset={10}
                            />
                        </Bar>
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
