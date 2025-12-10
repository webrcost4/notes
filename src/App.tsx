import {
  FolderOpenIcon,
  PencilIcon,
  PlusCircleIcon,
  TrashIcon,
} from "@phosphor-icons/react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./components/ui/table";
import { Button } from "./components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./components/ui/sheet";
import { Label } from "./components/ui/label";
import { Input } from "./components/ui/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./components/ui/dialog";
import Layout from "./app/Layout";

function App() {
  return (
    <Layout
      children={
        <section className="md:w-xl max-w-[95%] m-auto">
          {/* <article className="bg-amber-50 p-6 rounded shadow">
        <h1>Nenhuma tarefa na lista</h1>
      </article> */}
          <article>
            {/* Botoes */}
            <div className="m-auto justify-center text-center mb-10 flex gap-2">
              {/* Criar novo projeto (mesa) */}
              <Dialog>
                <form>
                  <DialogTrigger asChild>
                    <Button>
                      <FolderOpenIcon size={20} /> Criar projeto
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Edit profile</DialogTitle>
                      <DialogDescription>
                        Make changes to your profile here. Click save when
                        you&apos;re done.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4">
                      <div className="grid gap-3">
                        <Label htmlFor="name-1">Name</Label>
                        <Input
                          id="name-1"
                          name="name"
                          defaultValue="Pedro Duarte"
                        />
                      </div>
                      <div className="grid gap-3">
                        <Label htmlFor="username-1">Username</Label>
                        <Input
                          id="username-1"
                          name="username"
                          defaultValue="@peduarte"
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button type="submit">Save changes</Button>
                    </DialogFooter>
                  </DialogContent>
                </form>
              </Dialog>

              {/* Adicionar nova tarefa a ao projeto (mesa) */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button>
                    <PlusCircleIcon size={20} /> Adicionar
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Edit profile</SheetTitle>
                    <SheetDescription>
                      Make changes to your profile here. Click save when
                      you&apos;re done.
                    </SheetDescription>
                  </SheetHeader>
                  <div className="grid flex-1 auto-rows-min gap-6 px-4">
                    <div className="grid gap-3">
                      <Label htmlFor="sheet-demo-name">Name</Label>
                      <Input id="sheet-demo-name" defaultValue="Pedro Duarte" />
                    </div>
                    <div className="grid gap-3">
                      <Label htmlFor="sheet-demo-username">Username</Label>
                      <Input
                        id="sheet-demo-username"
                        defaultValue="@peduarte"
                      />
                    </div>
                  </div>
                  <SheetFooter>
                    <Button type="submit">Save changes</Button>
                    <SheetClose asChild>
                      <Button variant="outline">Close</Button>
                    </SheetClose>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
            </div>

            {/* Tabela */}
            <div className="overflow-hidden mx-auto rounded-2xl border border-black">
              <Table>
                <TableHeader>
                  <TableRow className="border-black">
                    <TableHead className="font-bold">Mesa</TableHead>
                    <TableHead className="font-bold">Data</TableHead>
                    <TableHead className="font-bold">Descrição</TableHead>
                    <TableHead className="font-bold text-center">
                      Editar
                    </TableHead>
                    <TableHead className="font-bold text-center">
                      Remover
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="border-black">
                    <TableCell>Trabalho</TableCell>
                    <TableCell>22/10/2025</TableCell>
                    <TableCell>ola zizazl</TableCell>
                    <TableCell>
                      <PencilIcon size={20} color="blue" className="m-auto" />
                    </TableCell>
                    <TableCell>
                      <TrashIcon size={20} color="red" className="m-auto" />
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </article>
        </section>
      }
    />
  );
}

export default App;
