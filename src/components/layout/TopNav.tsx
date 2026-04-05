import { useState, FormEvent, ChangeEvent } from "react";
import { Search, ChevronDown, User } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useApp, Role } from "@/context/AppContext";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function TopNav() {
  const { role, setRole, searchQuery, setSearchQuery, profile, setProfile } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [bio, setBio] = useState(profile.bio);
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl);

  const onSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setProfile({ name, email, bio, avatarUrl });
    setModalOpen(false);
  };

  const onAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setAvatarUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const initials = profile.name
    .split(" ")
    .map(part => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 w-64 rounded-xl bg-secondary border-none text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <select
            value={role}
            onChange={e => setRole(e.target.value as Role)}
            className="appearance-none bg-secondary text-foreground text-sm px-4 py-2 pr-8 rounded-xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        </div>

        <Dialog open={modalOpen} onOpenChange={open => {
          setModalOpen(open);
          if (open) {
            setName(profile.name);
            setEmail(profile.email);
            setBio(profile.bio);
            setAvatarUrl(profile.avatarUrl);
          }
        }}>
          <DialogTrigger asChild>
            <button className="h-9 w-9 rounded-xl overflow-hidden border border-border bg-secondary flex items-center justify-center">
              <Avatar className="h-9 w-9">
                {avatarUrl ? (
                  <AvatarImage src={avatarUrl} alt="profile picture" />
                ) : (
                  <AvatarFallback>{initials || <User className="h-4 w-4 text-primary-foreground" />}</AvatarFallback>
                )}
              </Avatar>
            </button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Profile Settings</DialogTitle>
              <DialogDescription>Update your profile and avatar, saved in localStorage.</DialogDescription>
            </DialogHeader>
            <form onSubmit={onSave} className="space-y-3">
              <div className="flex items-center gap-3">
                <Avatar className="h-14 w-14">
                  {avatarUrl ? <AvatarImage src={avatarUrl} alt="profile" /> : <AvatarFallback>{initials}</AvatarFallback>}
                </Avatar>
                <Input type="file" accept="image/*" onChange={onAvatarChange} />
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Full Name</label>
                <Input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" required />
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Email</label>
                <Input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Bio</label>
                <Textarea value={bio} onChange={e => setBio(e.target.value)} placeholder="About you" />
              </div>

              <DialogFooter className="mt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Save Profile</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}

