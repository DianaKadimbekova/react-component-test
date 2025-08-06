import React, { useState } from "react";

export interface MenuItemType {
  id: number | string;
  label: string;
  children?: MenuItemType[];
}

export interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItemType[];
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  isOpen,
  onClose,
  items,
}) => {
  const [openSubmenuId, setOpenSubmenuId] = useState<string | number | null>(
    null
  );

  const toggleSubmenu = (id: string | number) => {
    setOpenSubmenuId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.4)",
            zIndex: 999,
          }}
          data-testid="backdrop"
        />
      )}

      <aside
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100vh",
          width: "280px",
          background: "#fff",
          boxShadow: "-3px 0 8px rgba(0,0,0,0.2)",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s ease",
          zIndex: 1000,
          overflowY: "auto",
        }}
        data-testid="sidebar"
      >
        <nav>
          <ul style={{ listStyle: "none", padding: "1rem" }}>
            {items.map((item) => (
              <MenuItem
                key={item.id}
                item={item}
                isOpen={openSubmenuId === item.id}
                toggleSubmenu={toggleSubmenu}
              />
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

interface MenuItemProps {
  item: MenuItemType;
  isOpen: boolean;
  toggleSubmenu: (id: string | number) => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ item, isOpen, toggleSubmenu }) => {
  const hasChildren = item.children && item.children.length > 0;

  return (
    <li>
      <button
        onClick={() => hasChildren && toggleSubmenu(item.id)}
        style={{
          width: "100%",
          textAlign: "left",
          background: "none",
          border: "none",
          padding: "0.5rem 0",
          cursor: hasChildren ? "pointer" : "default",
          fontWeight: hasChildren ? "600" : "normal",
        }}
        aria-expanded={hasChildren ? isOpen : undefined}
      >
        {item.label}
        {hasChildren && (
          <span style={{ float: "right" }}>{isOpen ? "▾" : "▸"}</span>
        )}
      </button>
      {hasChildren && isOpen && (
        <ul
          style={{
            listStyle: "none",
            paddingLeft: "1rem",
            transition: "max-height 0.3s ease",
          }}
        >
          {item.children!.map((subitem) => (
            <li key={subitem.id} style={{ padding: "0.3rem 0" }}>
              {subitem.label}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};
