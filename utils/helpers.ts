export const getStatusColor = (status: string): string => {
    switch (status) {
        case 'pending': return '#F59E0B';
        case 'confirmed': return '#3B82F6';
        case 'shipped': return '#8B5CF6';
        case 'delivered': return '#22C55E';
        case 'cancelled': return '#EF4444';
        default: return '#6B6B7B';
    }
};

export const getStatusLabel = (status: string): string => {
    return status.charAt(0).toUpperCase() + status.slice(1);
};

export const getDiscountPercent = (original: number, current: number): number => {
    return Math.round(((original - current) / original) * 100);
};
