import type { Snippet } from 'svelte';

export type TabPosition = 'top' | 'middle' | 'bottom';

export interface SidebarProps<T> {
    items?: T[];
    item: Snippet<[T]>;
    defaultOpen?: boolean;
    tabPosition?: TabPosition;
    tabOptions?: boolean;
}