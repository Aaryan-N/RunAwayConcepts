import { Drawer, DrawerBody, DrawerHeader, DrawerTrigger } from '@/components/base/drawer/drawer'
import { Button } from 'react-aria-components'

export default function MobileMenu({ links }: { links: { label: string; href: string }[] }) {
  return (
    <DrawerTrigger>
      <Button className="menu-button t-press">Menu</Button>
      <Drawer placement="top">
        {({ close }) => (
          <>
            <DrawerHeader title="Menu" />
            <DrawerBody>
              <nav className="menu-links" aria-label="Main">
                {links.map((link) => <a key={link.href} href={link.href} onClick={close}>{link.label}</a>)}
              </nav>
            </DrawerBody>
          </>
        )}
      </Drawer>
    </DrawerTrigger>
  )
}
