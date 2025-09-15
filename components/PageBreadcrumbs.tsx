import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './ui/breadcrumb';
import { Fragment } from 'react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate?: (page: string) => void;
}

export function PageBreadcrumbs({ items, onNavigate }: PageBreadcrumbsProps) {
  const handleClick = (href: string) => {
    if (onNavigate) {
      // Convert href to page name for custom router
      let page: string;
      if (href === '/') {
        page = 'home';
      } else if (href === '/portfolio') {
        page = 'portfolio';
      } else if (href === '/catering') {
        page = 'catering';
      } else {
        page = href.slice(1);
      }
      onNavigate(page);
    }
  };

  return (
    <div className="mb-8">
      <Breadcrumb>
        <BreadcrumbList className="gap-2">
          {items.map((item, index) => (
            <Fragment key={`breadcrumb-${index}`}>
              <BreadcrumbItem>
                {item.href ? (
                  <BreadcrumbLink asChild>
                    <button 
                      onClick={() => handleClick(item.href!)}
                      className="text-[#C6A767] hover:text-[#D6AD60] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage className="text-[#033A58] font-medium">
                    {item.label}
                  </BreadcrumbPage>
                )}
              </BreadcrumbItem>
              {index < items.length - 1 && (
                <BreadcrumbSeparator className="text-[#6b5b52] mx-1">
                  /
                </BreadcrumbSeparator>
              )}
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}