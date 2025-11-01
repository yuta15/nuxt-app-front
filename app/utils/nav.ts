import {NAV_ITEMS} from '~/constants/nav';
import type { NavItem } from '~/constants/nav';


export function toTitle(title:string) {
    return NAV_ITEMS.find(i => i.label === title)
}