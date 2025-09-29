import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import {
  Home,
  FileText,
  Palette,
  CreditCard,
  HelpCircle,
  Info,
} from 'lucide-react';
import { routes } from '@/utils/routes';
import HelpModal from '@/components/help-modal'

const sidebarItems = [
  { icon: Home, label: 'Home', route: routes.dashboard },
  { icon: FileText, label: 'Templates', route: '#' },
  // { icon: Palette, label: 'Styles', route: '#' },
  // { icon: CreditCard, label: 'Invoices', route: routes.invoices },
  // { icon: CreditCard, label: 'Subscriptions', route: routes.subscriptions },
  { icon: HelpCircle, label: 'Help', route: '#' },
];

export function LeftSideBar() {
  const location = useLocation();
  const [isHelpOpen, setIsHelpOpen] = useState(false)

  const helpVideos = [
    { id: 'v1', title: 'Create a new project', youtubeId: 'dQw4w9WgXcQ', duration: '2:14' },
    { id: 'v2', title: 'Edit content in Playground', youtubeId: 'ysz5S6PUM-U', duration: '3:45' },
    { id: 'v3', title: 'Add pages and sections', youtubeId: 'ktlTxC4QG8g', duration: '4:01' },
  ]

  return (
   <div className="fixed left-0 top-0 h-full w-20 bg-gradient-to-b from-[#f4e4ec] to-[#e8d8f8] border-r border-[#e0d3ec] z-30 pt-16 flex flex-col justify-center">

      <div className="flex flex-col items-center space-y-6">
        {sidebarItems.map(({ icon: Icon, label, route }, index) => {
          const isActive = location.pathname === route;
          const isHelp = label === 'Help'

          return (
            <button
              key={index}
              onClick={() => {
                if (isHelp) {
                  setIsHelpOpen(true)
                }
              }}
              className={`group relative flex flex-col items-center p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                isActive
                  ? 'bg-purple-50 text-purple-600'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-[11px] font-medium">{label}</span>

              {/* Active indicator */}
              {isActive && (
                <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-purple-600 rounded-full"></div>
              )}
            </button>
          );
        })}
      </div>

      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} videos={helpVideos} />
    </div>
  );
}
