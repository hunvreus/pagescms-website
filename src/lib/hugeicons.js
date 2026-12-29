import Book from '@hugeicons/core-free-icons/BookOpen01Icon';
import CheckmarkCircle02 from '@hugeicons/core-free-icons/CheckmarkCircle02Icon';
import AppDeleteIcon from '@hugeicons/core-free-icons/Delete02Icon';
import AppCircleCheckIcon from '@hugeicons/core-free-icons/CircleCheckIcon';
import AppChevronRightIcon from '@hugeicons/core-free-icons/ChevronRightIcon';
import AppLoaderIcon from '@hugeicons/core-free-icons/LoaderIcon';
import AppAsteriskIcon from '@hugeicons/core-free-icons/Asterisk02Icon';
import DemoArrowDown02Icon from '@hugeicons/core-free-icons/ArrowDown02Icon';
import DemoPlusIcon from '@hugeicons/core-free-icons/PlusIcon';
import DemoEllipsisVerticalIcon from '@hugeicons/core-free-icons/EllipsisVerticalIcon';
import DemoFolderPlusIcon from '@hugeicons/core-free-icons/FolderPlusIcon';
import DemoCreditCardIcon from '@hugeicons/core-free-icons/CreditCardIcon';
import DemoCodeIcon from '@hugeicons/core-free-icons/CodeIcon';
import DemoCloudIcon from '@hugeicons/core-free-icons/CloudIcon';
import DemoShieldUserIcon from '@hugeicons/core-free-icons/ShieldUserIcon';
import DemoImage01Icon from '@hugeicons/core-free-icons/Image01Icon';
import DemoUnfoldMoreIcon from '@hugeicons/core-free-icons/UnfoldMoreIcon';
import DemoHistoryIcon from '@hugeicons/core-free-icons/HistoryIcon';
import DemoCalendar01Icon from '@hugeicons/core-free-icons/Calendar01Icon';
import DemoFileStackIcon from '@hugeicons/core-free-icons/FileStackIcon';
import DemoSettings02Icon from '@hugeicons/core-free-icons/Settings02Icon';
import DemoUsersIcon from '@hugeicons/core-free-icons/UsersIcon';
import DemoFileTextIcon from '@hugeicons/core-free-icons/FileTextIcon';
import DemoFolder02Icon from '@hugeicons/core-free-icons/Folder02Icon';
import DemoLayoutDashboardIcon from '@hugeicons/core-free-icons/LayoutDashboardIcon';
import Play from '@hugeicons/core-free-icons/PlayIcon';
import Search from '@hugeicons/core-free-icons/Search01Icon';
import ArrowUpRight from '@hugeicons/core-free-icons/ArrowUpRight01Icon';
import Globe from '@hugeicons/core-free-icons/Globe02Icon';
import Moon from '@hugeicons/core-free-icons/Moon02Icon';
import Sun from '@hugeicons/core-free-icons/Sun03Icon';
import ArrowLeft from '@hugeicons/core-free-icons/ArrowLeft02Icon';
import ArrowRight from '@hugeicons/core-free-icons/ArrowRight02Icon';
import Check from '@hugeicons/core-free-icons/Tick02Icon';
import Copy from '@hugeicons/core-free-icons/Copy01Icon';
import PanelLeft from '@hugeicons/core-free-icons/PanelLeftIcon';
import ChevronDown from '@hugeicons/core-free-icons/ArrowDown01Icon';
import Loader from '@hugeicons/core-free-icons/Loading03Icon';
import Info from '@hugeicons/core-free-icons/InformationCircleIcon';
import Star from '@hugeicons/core-free-icons/StarIcon';
import Menu from '@hugeicons/core-free-icons/Menu01Icon';
import Close from '@hugeicons/core-free-icons/Cancel01Icon';
import AppWindowMacIcon from '@hugeicons/core-free-icons/AppWindowMacIcon';

const icons = {
  website: AppWindowMacIcon,
  book: Book,
  'checkmark-circle-02': CheckmarkCircle02,
  'delete': AppDeleteIcon,
  'success': AppCircleCheckIcon,
  'breadcrumb-chevron': AppChevronRightIcon,
  'demo-spinner': AppLoaderIcon,
  'required': AppAsteriskIcon,
  'sort-down': DemoArrowDown02Icon,
  'plus': DemoPlusIcon,
  'ellipsis-vertical': DemoEllipsisVerticalIcon,
  'folder-plus': DemoFolderPlusIcon,
  'dashboard': DemoLayoutDashboardIcon,
  'folder': DemoFolder02Icon,
  'file': DemoFileTextIcon,
  'users': DemoUsersIcon,
  'settings': DemoSettings02Icon,
  'articles': DemoFileStackIcon,
  'calendar': DemoCalendar01Icon,
  'history': DemoHistoryIcon,
  'sort': DemoUnfoldMoreIcon,
  'image': DemoImage01Icon,
  'user': DemoShieldUserIcon,
  'cloud': DemoCloudIcon,
  'code': DemoCodeIcon,
  'billing': DemoCreditCardIcon,

  play: Play, search: Search, 'arrow-up-right': ArrowUpRight, moon: Moon, sun: Sun, globe: Globe,
  'arrow-left': ArrowLeft, 'arrow-right': ArrowRight, check: Check, copy: Copy,
  'panel-left': PanelLeft, 'chevron-down': ChevronDown, 'loader-circle': Loader,
  info: Info, star: Star, menu: Menu, close: Close,
};
const escapeAttribute = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

// Render only the selected package icons at build time; no icon runtime is shipped.
export function hugeicon(name, className = '') {
  const definition = icons[name];
  if (!definition) throw new Error(`Unknown Hugeicons mapping: ${name}`);
  const children = definition.map(([tag, properties]) => {
    const attributes = Object.entries(properties)
      .filter(([key]) => key !== 'key')
      .map(([key, value]) => `${key.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)}="${escapeAttribute(value)}"`)
      .join(' ');
    return `<${tag} ${attributes}/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" data-icon="hugeicons-${name}"${className ? ` class="${escapeAttribute(className)}"` : ''}>${children}</svg>`;
}

// Basecoat also uses CSS images for submenu chevrons and selected-item checks.
export function hugeiconStyles() {
  const image = (name, color) => `url("data:image/svg+xml,${encodeURIComponent(hugeicon(name).replaceAll('currentColor', color))}")`;
  const variables = color => `--chevron-down-icon:${image('chevron-down', color)};--chevron-down-icon-50:${image('chevron-down', color.replace(')', ' / 0.5)'))};--check-icon:${image('check', color)};`;
  return `:root{${variables('oklch(0.556 0 0)')}}:root.dark{${variables('oklch(0.708 0 0)')}}`;
}

// RDS imports raw Lucide SVGs without an icon slot. Replace those modules through
// Vite so its controls and dynamically inserted copy/search icons stay consistent.
export function hugeiconsPlugin() {
  const prefix = '\0pagescms-hugeicon:';
  return {
    name: 'pagescms-hugeicons',
    enforce: 'pre',
    resolveId(source) {
      const match = /^lucide-static\/icons\/([^/]+)\.svg\?raw$/.exec(source);
      if (!match) return;
      hugeicon(match[1]); // Fail visibly if an RDS upgrade adds an unmapped icon.
      return prefix + match[1];
    },
    load(id) {
      if (id.startsWith(prefix)) return `export default ${JSON.stringify(hugeicon(id.slice(prefix.length)))};`;
    },
  };
}
