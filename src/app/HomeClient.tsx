"use client"

import { useState } from "react";
import { AgeGroupData } from "@/lib/population";
import { formatPercent } from "@/lib/format";
import { GenerationBar } from "@/components/charts/GenerationBar";
import { FutureDependencyChart } from "@/components/charts/FutureDependencyChart";
import { YearSelector } from "@/components/YearSelector";
import { ProjectionData } from "@/lib/projections";
import { Button } from "@/components/ui/button";

export function HomeClient({ ageGroups, totalPopulation, projectionData }: { ageGroups: AgeGroupData[], totalPopulation: number, projectionData: ProjectionData }) {
    const [selectedYear, setSelectedYear] = useState(2000);

    // Calculate stats for the headline
    const childPopulation = ageGroups.filter(g => g.ageClass === "child").reduce((acc, curr) => acc + curr.total, 0);
    const childPercentage = (childPopulation / totalPopulation) * 100;

    // Determine user's group
    const currentYear = 2025;
    const age = currentYear - selectedYear;
    let userGroupLabel: string | undefined;

    // Find the group based on age
    // Groups are "0-4", "5-9", "10-14", ... "100+"
    // Need to parse groups logic from label
    for (const group of ageGroups) {
        if (group.label === '100+') {
            if (age >= 100) userGroupLabel = '100+';
            break;
        }
        const [startStr, endStr] = group.label.split('-');
        const start = parseInt(startStr);
        const end = parseInt(endStr);
        if (age >= start && age <= end) {
            userGroupLabel = group.label;
            break;
        }
    }

    return (
        <main className="flex min-h-screen flex-col items-center justify-start p-4 md:p-24 font-sans max-w-2xl mx-auto relative">
            <div className="fixed bottom-8 left-0 right-0 z-50 flex justify-center px-4">
                <YearSelector
                    onYearChange={setSelectedYear}
                    className="w-full max-w-md shadow-lg border border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
                />
            </div>

            {/* Scroll 1: Reality */}
            <section className="h-screen flex flex-col justify-center items-center w-full snap-start pt-20">
                <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center leading-tight">
                    少子化議論の前に、<br />
                    <span className="text-primary">現実</span>を見てください。
                </h1>
                <div className="w-full h-[300px] mb-4">
                    <GenerationBar data={ageGroups} highlightedLabel={userGroupLabel} />
                </div>
                <p className="mt-4 text-muted-foreground text-sm text-center">
                    2025年、15歳未満の人口は全体のわずか {formatPercent(childPercentage)} です。<br />
                    あなたが生まれた {selectedYear} 年生まれは、現在 {age} 歳。<br />
                    {userGroupLabel ? `「${userGroupLabel}」のグループにいます。` : ''}
                </p>
            </section>

            {/* Scroll 2: The Structure */}
            <section className="h-screen flex flex-col justify-center items-center w-full snap-start">
                <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
                    支える側と、支えられる側。
                </h2>
                <div className="w-full h-[300px] mb-4">
                    <FutureDependencyChart data={projectionData.projections} />
                </div>
            </section>

            {/* Scroll 3: Conclusion */}
            <section className="h-screen flex flex-col justify-center items-center w-full snap-start pb-32">
                <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
                    あなたのせいではありません。
                </h2>
                <p className="text-center text-muted-foreground">
                    この構造は、個人の努力で覆せるものではありません。<br />
                    まずは知ることから。
                </p>
            </section>
            <section className="h-screen flex flex-col justify-center items-center w-full snap-start pb-32">
                <Button className="w-1/2 h-12"><a href="https://www.jpopx.com/">旅</a></Button>
            </section>
        </main >
    );
}
