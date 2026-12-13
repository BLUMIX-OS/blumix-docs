"use client";
import { useState } from "react";
import { Sidebar, SidebarContent, SidebarGroup, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub } from "./ui/sidebar";
import type { FileList } from "@/lib/utils";
import { useDocs } from "./docs-context";
interface SidebarUIProps {
  initialFiles: FileList[];
}

export function SidebarUI({ initialFiles }: SidebarUIProps){
    const [itens] = useState<FileList[]>(initialFiles);
    return (
        <Sidebar
            className="
                !left-3
                sm:!left-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]
                !top-16
                !bottom-0
                !h-auto
            "
            >
            <SidebarContent>
                <SidebarGroup>
                    <SidebarMenu>
                        {itens.map((item)=>(
                            <FileTreeItem item={item}/>
                        ))}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    )
}
function FileTreeItem({item}: {item: FileList}){
    const {setSelectedFile} = useDocs();
    if(!item.isDirectory){
        return (
            <SidebarMenuItem>
                <SidebarMenuButton onClick={() =>{setSelectedFile(item)}}>
                    {item.name}
                </SidebarMenuButton>
            </SidebarMenuItem>
        );
    }
    return (
        <SidebarMenuItem>
            <SidebarMenu className="font-medium">{item.name}</SidebarMenu>
            {item.files.length > 0 &&(
                <SidebarMenuSub>
                    {item.files.map((subitem)=>(
                        <FileTreeItem item={subitem} key={subitem.name}/>
                    ))}
                </SidebarMenuSub>
            )}
        </SidebarMenuItem>
    )
}