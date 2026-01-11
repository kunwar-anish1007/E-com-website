import { HouseIcon, Lock, LogOut, Menu, ShoppingCart, UserCog } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet'
import { useDispatch, useSelector } from 'react-redux'
import { shoppingViewHeaderItems } from '@/config'
import { Button } from '../ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '../ui/dropdown-menu'
// import { DropdownMenuTrigger } from '@radix-ui/react-dropdown-menu'
import { Avatar, AvatarFallback } from '../ui/avatar'
import { DropdownMenuSeparator } from '@radix-ui/react-dropdown-menu'
import { logoutUser } from '@/store/auth-slice/authSlice'
import CartWrapper from './CartWrapper'
import { fetchCartItems } from '@/store/shop/cart-slice'
import { Label } from '../ui/label'


function MenuItem() {
  const [searchParams, setSeacrchParam] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (getCurr) => {
    sessionStorage.removeItem('Filters');
    const currentFilter =
      getCurr.id !== 'home' &&
      getCurr.id !== 'product' &&
      getCurr.id !== 'search'
        ? { category: [getCurr.id] }
        : null;

    sessionStorage.setItem('Filters', JSON.stringify(currentFilter));

    location.pathname.includes("listing") && currentFilter !== null
      ? setSeacrchParam(new URLSearchParams(`?category=${getCurr.id}`))
      : navigate(getCurr.path);
  };

  return (
    <div className="bg-gray-30 border-b border-gray-200 px-4 py-3">
      <nav className="flex overflow-x-auto scrollbar-hide space-x-1">
        {shoppingViewHeaderItems.map((menuItem) => (
          <button
            key={menuItem.id}
            onClick={() => handleNavigate(menuItem)}
            className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium text-gray-700 bg-white border border-gray-300 shadow-sm hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all duration-200 whitespace-nowrap"
          >
            {menuItem.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

function HeaderRightContent() {
  const { user } = useSelector(state => state.auth)
  // console.log(user);
  const { cartItems } = useSelector(state => state.shopCart)
  const [openCartSheet, setOpenCartSheet] = useState(false)

  const navigate = useNavigate()
  const dispatch = useDispatch()
  const handleLogout = () => {
    dispatch(logoutUser())
  }
// console.log(user);


  useEffect(() => {
  if (user?.userId) {
    dispatch(fetchCartItems(user.userId));
  }
}, [dispatch, user?.userId]);
  // console.log(cartItems);
  return (
    <div className='flex items-center gap-4'>
      {/* Cart Button */}
      <Sheet open={openCartSheet} onOpenChange={() => setOpenCartSheet(false)} >
        <Button
          onClick={() => setOpenCartSheet(true)}
          variant="outline" size="icon" className="relative">
          <ShoppingCart className='h-5 w-5' />
          <span className='sr-only'>User cart</span>
        </Button>
        <CartWrapper
        setOpenCartSheet={setOpenCartSheet}
         cartItems={
          cartItems && cartItems.length > 0
            ? cartItems
            : []
        } />
      </Sheet>

      {/* User Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className='focus:outline-none rounded-full overflow-hidden ring-2 ring-transparent hover:ring-primary transition-all'>
            <Avatar className='h-9 w-9 bg-black hover:cursor-pointer'>
              {/* <AvatarImage src={user.avatarUrl} alt={user.username} /> */}
              <AvatarFallback className='bg-primary text-white font-bold'>
                {user?.username[0]?.toUpperCase() || "?"}
              </AvatarFallback>
            </Avatar>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side='bottom' className='w-56 mt-[10px] bg-white'>
          <DropdownMenuLabel className={'text-center'}>
            <span >Logged in as</span> <span className="font-medium">{user?.username}</span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="cursor-pointer "
            onClick={() => navigate('/shop/account')}
          >
            <UserCog className='w-4 h-4 mr-2 ' />
            <span className='font-bold'>Account</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer"
            onClick={handleLogout}
          >
            <LogOut className='w-4 h-4 mr-2' />
            <span className='font-bold'>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
const Header = () => {
  const { isAuthenticated, user } = useSelector(state => state.auth)
  // console.log(user);

  return (
    <>
      <header className='sticky top-0 z-40 w-full border-b bg-background'>
        <div className='flex h-16 items-center justify-between px-4 md:px-6'>
          <Link className='flex items-center gap-2' to='/shop/home'>
            <Lock className='h-6 w-6' />
            <span className='font-bold'>Jutta Pasal</span>
          </Link>
          <Sheet>
            <SheetTrigger asChild>
              <Button varient="outline" size="icon" className="lg:hidden">
                <Menu className='h-6 w-6' />
                <span className='sr-only'>Toggle</span>
              </Button>
            </SheetTrigger>
            <SheetContent side='left' className='w-full max-w-xs'>
              <MenuItem />
              <HeaderRightContent />
            </SheetContent>
          </Sheet>
          <div className='hidden lg:block'>
            <MenuItem />
          </div>
          <div className='hidden lg:block'>
            <HeaderRightContent />
          </div>
        </div>

      </header>
    </>
  )
}

export default Header
