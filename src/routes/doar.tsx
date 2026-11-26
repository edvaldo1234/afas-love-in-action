import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, ShieldCheck, Smartphone, ArrowLeft } from "lucide-react";
import pixQr from "@/assets/pix-afas.png.asset.json";

export const Route = createFileRoute("/doar")({
  head: () => ({
    meta: [
      { title: "Faça sua doação via PIX | Instituto AFAS" },
      { name: "description", content: "Apoie as crianças e famílias atendidas pelo Instituto AFAS. Acesse diretamente o QR Code PIX e doe com segurança." },
      { property: "og:title", content: "Doe agora para o Instituto AFAS" },
      { property: "og:description", content: "Sua ajuda transforma vidas. Faça uma doação por PIX ao Instituto AFAS." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://afas-love-in-action.vercel.app/doar" }],
  }),
  component: DonationPage,
});

function DonationPage() {
  return (
    <section className="min-h-[calc(100dvh-8rem)] bg-gradient-to-b from-primary/10 via-background to-background px-4 py-7 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-2xl">
        <Link to="/" className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft size={17} aria-hidden /> Conhecer o Instituto
        </Link>

        <div className="overflow-hidden rounded-3xl border border-border bg-background shadow-xl">
          <div className="bg-primary px-5 py-7 text-center text-primary-foreground sm:px-10 sm:py-9">
            <Heart className="mx-auto mb-3" size={29} fill="currentColor" aria-hidden />
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Sua ajuda transforma vidas.</h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed opacity-95 sm:text-base">
              Contribua com o Instituto AFAS e faça parte dessa corrente de amor e solidariedade.
            </p>
          </div>

          <div className="px-5 py-7 text-center sm:px-10 sm:py-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-wide text-primary">
              <ShieldCheck size={16} aria-hidden /> Doação direta via PIX
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight">Faça sua doação agora</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              Sem cadastro e sem preencher formulários. Abra o aplicativo do seu banco e utilize o QR Code abaixo.
            </p>

            <div className="mx-auto mt-6 max-w-[310px] rounded-2xl border border-border bg-white p-3 shadow-sm">
              <img src={pixQr.url} alt="Imagem com o QR Code PIX oficial do Instituto AFAS" width={519} height={648} className="mx-auto h-auto w-full object-contain" />
            </div>

            <div className="mx-auto mt-6 max-w-md rounded-2xl bg-card px-5 py-5 text-left">
              <p className="flex items-center gap-2 font-bold"><Smartphone size={19} className="text-primary" aria-hidden /> Como doar pelo celular</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Salve a imagem do PIX ou tire uma captura de tela. No aplicativo do seu banco, selecione PIX, escolha pagar com QR Code e, se disponível, importe a imagem da galeria.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Confira o nome do destinatário exibido pelo banco antes de confirmar. O valor da doação é escolhido no aplicativo bancário, quando essa opção estiver disponível para o QR Code.
              </p>
            </div>
            <p className="mx-auto mt-5 max-w-sm text-sm text-muted-foreground">
              Após o pagamento, guarde o comprovante. Obrigado por apoiar o Instituto AFAS!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
