import fs from 'fs';
import path from 'path';

export type PopulationData = {
    label: string;
    total: number; // in persons
    male: number;
    female: number;
};

export type AgeGroupData = PopulationData & {
    ageClass: 'child' | 'youth' | 'middle' | 'elderly';
    percentage: number;
};

// Raw JSON structure types based on pop_est_202511.json
type RawPopulationData = {
    population_by_age_5yr_groups: {
        rows: Array<{
            age_group: string;
            final_2025_06_01_total_thousand: {
                both: number;
                male: number;
                female: number;
            };
        }>;
    };
};

export async function getPopulationData() {
    const filePath = path.join(process.cwd(), 'src/data/population.json');
    const fileContent = await fs.promises.readFile(filePath, 'utf-8');
    const data: RawPopulationData = JSON.parse(fileContent);

    const rows = data.population_by_age_5yr_groups.rows;

    // Filter out "Total" and regroup/format
    const ageGroups = rows
        .filter(row => row.age_group !== 'Total' && row.age_group !== '100+') // Handle 100+ separately if needed or it's included in groups? 100+ is usually a separate row.
        .map(row => {
            // Convert thousand to persons
            const total = row.final_2025_06_01_total_thousand.both * 1000;
            const male = row.final_2025_06_01_total_thousand.male * 1000;
            const female = row.final_2025_06_01_total_thousand.female * 1000;

            let ageClass: 'child' | 'youth' | 'middle' | 'elderly' = 'middle';
            // Simple heuristic for classification logic
            const ageStart = parseInt(row.age_group.split('-')[0]);

            if (ageStart < 15) ageClass = 'child';
            else if (ageStart >= 15 && ageStart < 35) ageClass = 'youth';
            else if (ageStart >= 65) ageClass = 'elderly';

            return {
                label: row.age_group,
                total,
                male,
                female,
                ageClass,
            };
        });

    // Handle 100+ row specifically if it exists and wasn't handled by split
    const over100 = rows.find(r => r.age_group === '100+');
    if (over100) {
        const total = over100.final_2025_06_01_total_thousand.both * 1000;
        const male = over100.final_2025_06_01_total_thousand.male * 1000;
        const female = over100.final_2025_06_01_total_thousand.female * 1000;
        ageGroups.push({
            label: '100+',
            total,
            male,
            female,
            ageClass: 'elderly'
        });
    }

    // Calculate percentages
    const totalPop = ageGroups.reduce((acc, curr) => acc + curr.total, 0);
    const result: AgeGroupData[] = ageGroups.map(g => ({
        ...g,
        percentage: (g.total / totalPop) * 100
    }));

    return {
        totalPopulation: totalPop,
        ageGroups: result
    };
}
