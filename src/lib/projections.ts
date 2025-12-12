import fs from 'fs';
import path from 'path';

export type ProjectionYearData = {
    year: number;
    total: number;
    working_age: number;
    elderly: number;
    child: number;
};

export type ProjectionData = {
    metadata: {
        title: string;
        source: string;
        unit: string;
    };
    projections: ProjectionYearData[];
};

export async function getProjectionData(): Promise<ProjectionData> {
    const filePath = path.join(process.cwd(), 'src/data/projection.json');
    const fileContent = await fs.promises.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent);
}
