"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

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
    ChartLegend,
    ChartLegendContent,
} from "@/components/ui/chart"
import { ProjectionYearData } from "@/lib/projections"

export const description = "A stacked area chart showing future dependency ratio"

const chartConfig = {
    working_age: {
        label: "支える側 (15-64歳)",
        color: "var(--chart-2)",
    },
    elderly: {
        label: "高齢者 (65歳以上)",
        color: "var(--chart-5)",
    },
    child: {
        label: "子ども (15歳未満)",
        color: "var(--chart-1)",
    },
} satisfies ChartConfig

export function FutureDependencyChart({ data }: { data: ProjectionYearData[] }) {
    // Process data keys match chartConfig
    const chartData = data.map(item => ({
        year: item.year.toString(),
        working_age: item.working_age * 1000,
        elderly: item.elderly * 1000,
        child: item.child * 1000,
    }));

    return (
        <Card className="border-none shadow-none bg-transparent">
            <CardHeader>
                <CardTitle className="text-center text-lg font-medium text-muted-foreground hidden">将来の人口構造変化</CardTitle>
                <CardDescription className="text-center">
                    支える人と、支えられる人のバランスの変化
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                    <BarChart
                        accessibilityLayer
                        data={chartData}
                        margin={{
                            left: 0,
                            right: 0,
                            top: 20,
                            bottom: 20,
                        }}
                    >
                        <CartesianGrid vertical={false} strokeDasharray="3 3" />
                        <XAxis
                            dataKey="year"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                        />
                        <YAxis
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `${(value / 10000).toFixed(0)}万`}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="dashed" />}
                        />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Bar
                            dataKey="working_age"
                            fill="var(--color-working_age)"
                            radius={[0, 0, 4, 4]}
                            stackId="a"
                        />
                        <Bar
                            dataKey="child"
                            fill="var(--color-child)"
                            stackId="a"
                        />
                        <Bar
                            dataKey="elderly"
                            fill="var(--color-elderly)"
                            radius={[4, 4, 0, 0]}
                            stackId="a"
                        />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
