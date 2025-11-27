import Image from "next/image";
import { UserAuthForm } from "@/components/auth/user-auth-form";
import { placeholderImages } from "@/lib/placeholder-images";

export default function AuthenticationPage() {
  const authImage = placeholderImages.find((image) => image.id === "auth-image");

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="hidden bg-muted lg:block relative">
        {authImage && (
          <Image
            src={authImage.imageUrl}
            alt={authImage.description}
            data-ai-hint={authImage.imageHint}
            fill
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-background/30" />
      </div>
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold">Welcome to MarketSage AI</h1>
            <p className="text-balance text-muted-foreground">
              Enter your credentials to access your dashboard
            </p>
          </div>
          <UserAuthForm />
        </div>
      </div>
    </div>
  );
}
