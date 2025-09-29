import { useState } from "react";
import { ChevronDown, User, Settings, LogOut, Bell, Monitor, Tablet, Smartphone } from "lucide-react";
import { Logo } from '@/assets/images'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { setEditMode, setPreviewDevice } from '@/redux/slices/builder.slice'
import { useSavePageComponentsMutation } from '@/redux/api/builder.api.slice'


interface HeaderProps {
  showBackButton?: boolean;
  onBackClick?: () => void;
  title?: string;
}


export function HeaderCommon({ showBackButton = false, onBackClick, title }: HeaderProps) {
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const location = useLocation()
  const navigate = useNavigate()
  const { id: projectId } = useParams()
  const isBuilder = location.pathname.startsWith('/app/website-maker/builder')
  const isDashboard = location.pathname.startsWith('/app/dashboard')
  const centerLabel = isBuilder ? 'Playground' : (isDashboard ? 'Dashboard' : 'Dashboard')
  const dispatch = useAppDispatch()
  const editMode = useAppSelector((s) => s.builder.editMode)
  const previewDevice = useAppSelector((s) => s.builder.previewDevice)
  const pages = useAppSelector((s) => s.builder.pages)
  const project = useAppSelector((s) => s.builder.project)
  const [savePageComponents] = useSavePageComponentsMutation()

  const toggleUserDropdown = () => {
    setIsUserDropdownOpen(!isUserDropdownOpen);
  };

  // Close dropdown when clicking outside
  const closeDropdown = () => {
    setIsUserDropdownOpen(false);
  };

  // Handle Done button click - save changes and exit edit mode
  const handleDoneClick = async () => {
    if (!editMode || !projectId || !pages || pages.length === 0) {
      dispatch(setEditMode(false));
      return;
    }

    setIsSaving(true);
    try {
      // TODO: Temporarily commented out save functionality
      // Save the current pages data to the database
      // await savePageComponents({
      //   projectId,
      //   pages
      // }).unwrap();
      
      console.log('Project changes saved successfully (save temporarily disabled)');
      
      // Exit edit mode after successful save
      dispatch(setEditMode(false));
    } catch (error) {
      console.error('Failed to save project changes:', error);
      // Still exit edit mode even if save fails to prevent UI lock
      dispatch(setEditMode(false));
      // You could add a toast notification here to inform the user
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <header className="bg-[#000000] border-b  sticky top-0 z-100">
      <div className="flex items-center justify-between px-6 py-2">


        {/* Left Side - Brand or Back */}
        <div className="flex items-center space-x-3">
          {isBuilder ? (
            <button
              onClick={() => navigate('/app/dashboard')}
              className="px-3 py-1.5 rounded-md text-sm font-medium transition-colors border border-slate-600 text-slate-300 bg-slate-800 hover:bg-slate-700"
            >
              Go back
            </button>
          ) : (
            <>
              <img src={Logo} alt="Logo" className="h-8 w-8 object-contain" />
              <h1 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: '#fff',
                textTransform: 'uppercase',
              }} className="text-white font-semibold">DigitalQCubes</h1>
            </>
          )}
        </div>

        {/* Center - Navigation or Device Icons */}
        <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex items-center">
          {isBuilder ? (
            /* Device preview buttons in center when in playground */
            !editMode && (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => dispatch(setPreviewDevice('desktop'))}
                  className={`px-3 py-2 rounded-md text-xs font-medium transition-colors ${previewDevice === 'desktop' ? 'bg-white text-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                  title="Desktop preview"
                >
                  <Monitor size={18}/>
                </button>
                <button
                  onClick={() => dispatch(setPreviewDevice('tablet'))}
                  className={`px-3 py-2 rounded-md text-xs font-medium transition-colors ${previewDevice === 'tablet' ? 'bg-white text-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                  title="Tablet preview"
                >
                  <Tablet size={18}/>
                </button>
                <button
                  onClick={() => dispatch(setPreviewDevice('mobile'))}
                  className={`px-3 py-2 rounded-md text-xs font-medium transition-colors ${previewDevice === 'mobile' ? 'bg-white text-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                  title="Mobile preview"
                >
                  <Smartphone size={18} style={{ transform: 'scaleX(0.7)' }} />
                </button>
              </div>
            )
          ) : (
            <a
              href="#"
              className="text-[#e87ca2] hover:text-white transition-colors font-medium"
            >
              {centerLabel}
            </a>
          )}
        </div>

        {/* Right Side - Edit toggle + User Dropdown */}
        <div className="flex items-center space-x-4">
          {isBuilder && (
            <button
              onClick={editMode ? handleDoneClick : () => dispatch(setEditMode(true))}
              disabled={isSaving}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${editMode ? 'bg-white text-black' : 'bg-[#8b5cf6] text-white'} ${isSaving ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isSaving ? 'Saving...' : (editMode ? 'Done' : 'Edit')}
            </button>
          )}

          {showBackButton && onBackClick && (
            <button
              onClick={onBackClick}
              className="px-4 py-2 border border-slate-600 text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors font-medium text-sm"
            >
              Back to Dashboard
            </button>
          )}

          {/* Notifications */}
          <button className="relative p-2 text-slate-300 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
            <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></div>
          </button>

          {/* User Dropdown */}
          <div className="relative">
            <button
              onClick={toggleUserDropdown}
              className="flex items-center space-x-2 p-2 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-w font-medium text-sm">JD</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-slate-300 transition-transform duration-200 ${isUserDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {isUserDropdownOpen && (
              <>
                {/* Backdrop */}
                <div
                  className="fixed inset-0 z-10"
                  onClick={closeDropdown}
                ></div>

                {/* Dropdown Content */}
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-lg border border-slate-200 z-20">
                  {/* User Info Section */}
                  <div className="p-4 border-b border-slate-200">
                    <div className="flex items-center space-x-3">
                      <div>
                        <div className="font-semibold text-slate-900">John Doe</div>
                        <div className="text-sm text-slate-500">john.doe@digitalqcubes.com</div>
                        <div className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full mt-1 inline-block">
                          Pro Member
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Account Details */}
                  <div className="p-4 border-b border-slate-200">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Plan:</span>
                        <span className="font-medium text-slate-900">Pro Plan</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Websites:</span>
                        <span className="font-medium text-slate-900">4 / 10</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Storage:</span>
                        <span className="font-medium text-slate-900">2.4 GB / 50 GB</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Member since:</span>
                        <span className="font-medium text-slate-900">Jan 2024</span>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="p-2">
                    <button className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors text-left">
                      <Settings className="w-4 h-4 text-slate-500" />
                      <span className="text-slate-700">Account Settings</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors text-left">
                      <Bell className="w-4 h-4 text-slate-500" />
                      <span className="text-slate-700">Notifications</span>
                    </button>
                  </div>

                  {/* Logout */}
                  <div className="p-2 border-t border-slate-200">
                    <button className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors text_left">
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden px-6">
        <nav className="flex items-center space-x-6">
          <a
            href="#"
            className="hidden lg:block text-[#b48cd1] hover:text_white transition-colors font-medium text-sm"
          >
            Dashboard
          </a>
        </nav>
      </div>
    </header>
  );
}