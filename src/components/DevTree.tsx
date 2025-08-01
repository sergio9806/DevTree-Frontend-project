import { Link, Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import type { DragEndEvent } from "@dnd-kit/core";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, arrayMove,} from "@dnd-kit/sortable";
import NavigationTabs from "./NavigationTabs";
import type { socialNewwork, User } from "../types";
import { useEffect, useState } from "react";
import DevTreeLink from "./DevTreeLink";
import { useQueryClient } from "@tanstack/react-query";
import Header from "./Header";

type DevTreeProps = {
  data: User;
};

export default function DevTree({ data }: DevTreeProps) {
  const queryClient = useQueryClient();

  // const [enabledLinks, setEneabledLinks] = useState<socialNewwork[]>(
  //   JSON.parse(data.links).filter((item : socialNewwork) => item.enabled)
  // );
  const getLinksWithId = (rawLinks: string): socialNewwork[] => {
    return JSON.parse(rawLinks)
      .map((item: any, index: number) => ({
        ...item,
        id: item.id ?? item.name ?? index.toString(),
      }))
      .filter((item: socialNewwork) => item.enabled);
  };

  const [enabledLinks, setEnabledLinks] = useState<socialNewwork[]>(
    getLinksWithId(data.links) 
  );

  useEffect(() => {
    // setEneabledLinks(JSON.parse(data.links).filter((item : socialNewwork) => item.enabled))
    setEnabledLinks(getLinksWithId(data.links));
  }, [data]);

  const handleDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;

    const prevIndex = enabledLinks.findIndex((link) => link.id === active.id);
    const newIndex = enabledLinks.findIndex((link) => link.id === over.id);

    const newOrder = arrayMove(enabledLinks, prevIndex, newIndex);
    setEnabledLinks(newOrder);

    // const disableLinks: socialNewwork[] = JSON.parse(data.links).filter((item) => !item.enabled);
    const allLinks: socialNewwork[] = JSON.parse(data.links).map(
      (item: any, index: number) => ({
        ...item,
        id: item.id ?? item.name ?? index.toString(),
      })
    );

    const disabledLinks = allLinks.filter((item) => !item.enabled);
    const updatedLinks = newOrder.concat(disabledLinks);
    queryClient.setQueryData(["user"], (prevData: User) => ({
      ...prevData,
      links: JSON.stringify(updatedLinks),
    }));
  };

  return (
    <>
     
      <Header/>
      <div className="bg-gray-100 min-h-screen py-10">
        <main className="mx-auto max-w-5xl p-10 md:p-0">
          <NavigationTabs />

          <div className="flex justify-end">
            <Link
              className="font-bold text-right text-slate-800 text-2xl"
              to={`/${data.handle}`}
              target="_blank"
              rel="noreferrer noopener"
            >
              Visitar Mi Perfil : {data.handle}
            </Link>
          </div>

          <div className="flex flex-col md:flex-row gap-10 mt-10">
            <div className="flex-1">
              <Outlet />
            </div>

            <div className="w-full md:w-96 bg-slate-800 px-5 py-10 space-y-6">
              <p className="text-4xl text-center text-white">{data.handle}</p>
              {data.image && (
                <img
                  src={data.image}
                  alt="imagen perfil"
                  className="mx-auto max-w-[250px]"
                />
              )}
              <p className="text-center text-lg font-black text-white">
                {data.description}
              </p>

              <DndContext
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={enabledLinks.map((link) => link.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <ul className="mt-20 flex flex-col gap-5">
                    {enabledLinks.map((link) => (
                      <DevTreeLink key={link.id} link={link} />
                    ))}
                  </ul>
                </SortableContext>
              </DndContext>
            </div>
          </div>
        </main>
      </div>

      <Toaster position="top-right" />
    </>
  );
}
