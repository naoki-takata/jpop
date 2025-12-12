"use client"

import * as React from "react"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface YearSelectorProps {
    className?: string
    onYearChange?: (year: number) => void
}

export function YearSelector({ className, onYearChange }: YearSelectorProps) {
    const [year, setYear] = React.useState([2000])

    const handleValueChange = (value: number[]) => {
        setYear(value)
        if (onYearChange) {
            onYearChange(value[0])
        }
    }

    return (
        <div className={cn("grid gap-4 p-4 bg-secondary/20 rounded-lg backdrop-blur-sm", className)}>
            <div className="flex items-center justify-between">
                <Label htmlFor="year-slider" className="text-lg font-medium">
                    あなたの生まれ年
                </Label>
                <span className="text-xl font-bold text-primary">{year[0]}年</span>
            </div>
            <Slider
                id="year-slider"
                min={1990}
                max={2010}
                step={1}
                value={year}
                onValueChange={handleValueChange}
                className="w-full"
            />
            <p className="text-xs text-muted-foreground text-center">
                スライダーを動かして、あなたの位置を確認してください
            </p>
        </div>
    )
}
