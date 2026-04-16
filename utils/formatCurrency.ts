export const formatCurrency = (amount: number): string => {
    return '₦' + amount.toLocaleString('en-NG');
};

export const formatCompactNumber = (num: number): string => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
};
