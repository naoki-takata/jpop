export function formatNumber(num: number): string {
    return new Intl.NumberFormat('ja-JP').format(num);
}

export function formatTenThousand(num: number): string {
    if (num >= 10000) {
        const man = Math.floor(num / 10000);
        const remainder = num % 10000;
        if (remainder > 0) {
            return `${man.toLocaleString()}万${remainder.toLocaleString()}`;
        }
        return `${man.toLocaleString()}万`;
    }
    return num.toLocaleString();
}

export function formatPercent(num: number): string {
    return `${num.toFixed(1)}%`;
}
